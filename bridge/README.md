# Cầu nối NotebookLM cho Nắm Lá Trong Tay

Thư mục này chứa endpoint HTTP (`POST /api/notebook/ask`) kết nối trực tiếp tới NotebookLM của Chủ App:
- Notebook ID mặc định: `f1aa0418-6798-4057-8847-3cdd46cc004a`

## 1. Cài đặt & Đăng nhập (chỉ làm 1 lần trên máy chủ cầu nối)

```bash
cd bridge
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Đăng nhập tài khoản Google có quyền truy cập Notebook
notebooklm login
```

## 2. Chạy endpoint cầu nối

```bash
python notebook_bridge.py
```

Endpoint mặc định chạy tại: `http://localhost:8787/api/notebook/ask`

## 3. Đưa ra Internet để người dùng PWA truy cập 24/7

Bạn có thể chạy `cloudflared tunnel --url http://localhost:8787` hoặc deploy lên VPS/Railway/Render (kèm biến môi trường `NOTEBOOK_ID=f1aa0418-6798-4057-8847-3cdd46cc004a` và storage đã `notebooklm login`).

Sau đó:
- Dán URL dạng `https://<domain-cua-ban>/api/notebook/ask` vào **Tu Học → Cài Đặt → Endpoint cầu nối NotebookLM**, hoặc
- Đặt biến `VITE_NOTEBOOK_BRIDGE_URL` khi build trên GitHub Actions / Vercel để toàn bộ người dùng tự động kết nối.
