from contextlib import asynccontextmanager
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
CACHE_TTL_SECONDS = int(os.environ.get("CACHE_TTL_SECONDS", "900"))

# Persistent client & in-memory TTL cache
_client_ctx: Any = None
_client: Any = None
_response_cache: dict[tuple[str, str], tuple[float, dict[str, Any]]] = {}


async def get_notebook_client():
    global _client_ctx, _client
    if _client is not None:
        return _client
    from notebooklm import NotebookLMClient  # type: ignore

    _client_ctx = await NotebookLMClient.from_storage()
    _client = await _client_ctx.__aenter__()
    return _client


async def reset_notebook_client():
    global _client_ctx, _client
    if _client_ctx is not None:
        try:
            await _client_ctx.__aexit__(None, None, None)
        except Exception:
            pass
    _client_ctx = None
    _client = None


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # Warm up persistent NotebookLM client on startup to eliminate cold-start latency
    try:
        await get_notebook_client()
    except Exception:
        pass
    yield
    await reset_notebook_client()


app = FastAPI(
    title="Nam La Trong Tay - NotebookLM Bridge",
    version="1.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class AskRequest(BaseModel):
    question: str
    notebookUrl: Optional[str] = None
    notebookName: Optional[str] = None
    conversationId: Optional[str] = None
    responseLength: Optional[str] = "vua"
    instruction: Optional[str] = None


LENGTH_DIRECTIVES = {
    "ngan": "Trả lời ngắn gọn, cô đọng trong 3-5 câu hoặc 3 gạch đầu dòng dễ nhớ.",
    "vua": "Trả lời vừa phải (2-3 đoạn ngắn), rõ ràng, có ví dụ ứng dụng đời sống.",
    "chi-tiet": "Trả lời chi tiết, phân tích sâu gốc rễ tâm lý, dẫn chứng kinh điển và các bước thực hành cụ thể.",
}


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
        "clientReady": _client is not None,
        "cacheSize": len(_response_cache),
        "service": "nam-la-trong-tay-notebook-bridge",
    }


@app.post("/api/notebook/ask")
async def ask_notebook(req: AskRequest) -> dict[str, Any]:
    question = req.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Câu hỏi không được để trống.")

    notebook_id = extract_notebook_id(req.notebookUrl)
    length_key = (req.responseLength or "vua").strip().lower()
    instruction_text = (req.instruction or "").strip()
    cache_key = (notebook_id, f"{length_key}|{instruction_text}|{question.lower()}")

    if not req.conversationId and cache_key in _response_cache:
        ts, cached = _response_cache[cache_key]
        if time.time() - ts < CACHE_TTL_SECONDS:
            return {**cached, "cached": True}

    guidance_parts = []
    if instruction_text:
        guidance_parts.append(f"Hướng dẫn: {instruction_text}")
    if length_key in LENGTH_DIRECTIVES:
        guidance_parts.append(f"Độ dài: {LENGTH_DIRECTIVES[length_key]}")

    effective_question = (
        f"[{' | '.join(guidance_parts)}]\n\nCâu hỏi của người học: {question}"
        if guidance_parts
        else question
    )

    try:
        client = await get_notebook_client()
        try:
            result = await client.chat.ask(
                notebook_id,
                effective_question,
                conversation_id=req.conversationId,
            )
        except Exception:
            # Reconnect once if persistent session expired
            await reset_notebook_client()
            client = await get_notebook_client()
            result = await client.chat.ask(
                notebook_id,
                effective_question,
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
