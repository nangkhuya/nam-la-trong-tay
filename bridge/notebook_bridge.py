import os
import re
import time
from typing import Any, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

DEFAULT_NOTEBOOK_ID = os.environ.get(
    "NOTEBOOK_ID", "f1aa0418-6798-4057-8847-3cdd46cc004a"
)
CACHE_TTL_SECONDS = int(os.environ.get("CACHE_TTL_SECONDS", "300"))

app = FastAPI(title="Nam La Trong Tay - NotebookLM Bridge", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# Simple in-memory TTL cache: (notebook_id, normalized_question) -> (timestamp, payload)
_response_cache: dict[tuple[str, str], tuple[float, dict[str, Any]]] = {}


class AskRequest(BaseModel):
    question: str
    notebookUrl: Optional[str] = None
    notebookName: Optional[str] = None
    conversationId: Optional[str] = None


def extract_notebook_id(notebook_url: Optional[str]) -> str:
    if not notebook_url:
        return DEFAULT_NOTEBOOK_ID
    match = re.search(r"/notebook/([a-zA-Z0-9_-]+)", notebook_url)
    return match.group(1) if match else DEFAULT_NOTEBOOK_ID


@app.get("/health")
async def health() -> dict[str, Any]:
    return {
        "ok": True,
        "notebookId": DEFAULT_NOTEBOOK_ID,
        "service": "nam-la-trong-tay-notebook-bridge",
    }


@app.post("/api/notebook/ask")
async def ask_notebook(req: AskRequest) -> dict[str, Any]:
    question = req.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Câu hỏi không được để trống.")

    notebook_id = extract_notebook_id(req.notebookUrl)
    cache_key = (notebook_id, question.lower())

    # Return cached response for stateless identical queries
    if not req.conversationId and cache_key in _response_cache:
        ts, cached = _response_cache[cache_key]
        if time.time() - ts < CACHE_TTL_SECONDS:
            return {**cached, "cached": True}

    try:
        from notebooklm import NotebookLMClient  # type: ignore
    except ImportError as exc:
        raise HTTPException(
            status_code=500,
            detail="Chưa cài đặt notebooklm-py. Hãy chạy: pip install -r requirements.txt",
        ) from exc

    try:
        async with await NotebookLMClient.from_storage() as client:
            result = await client.chat.ask(
                notebook_id,
                question,
                conversation_id=req.conversationId,
            )

        answer_text = getattr(result, "answer", None) or str(result)
        conv_id = getattr(result, "conversation_id", None) or req.conversationId
        raw_refs = getattr(result, "references", None) or []

        citations = []
        for ref in raw_refs[:5]:
            title = getattr(ref, "title", None) or getattr(ref, "source_id", None)
            if title:
                citations.append(str(title))

        payload = {
            "answer": answer_text,
            "conversationId": conv_id,
            "citations": citations,
            "notebookId": notebook_id,
            "source": "notebooklm",
        }

        if not req.conversationId:
            _response_cache[cache_key] = (time.time(), payload)

        return payload
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=(
                f"Không thể truy vấn NotebookLM ({notebook_id}). "
                f"Hãy chắc chắn đã chạy 'notebooklm login' trên máy chủ cầu nối. Chi tiết: {exc}"
            ),
        ) from exc


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("PORT", "8787"))
    uvicorn.run(app, host="0.0.0.0", port=port)
