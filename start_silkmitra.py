import subprocess
import sys
import os
import time
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DETACHED = 0x00000008

def is_running(url):
    try:
        with urllib.request.urlopen(url, timeout=1.5) as r:
            return r.status in [200, 404]
    except Exception:
        return False

# 1. Start FastAPI Backend if not running
if not is_running("http://127.0.0.1:8001/health"):
    print("Starting FastAPI backend on port 8001...")
    subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "--app-dir", "backend", "app.main:app", "--host", "127.0.0.1", "--port", "8001"],
        cwd=BASE_DIR,
        creationflags=DETACHED,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )
else:
    print("FastAPI backend is already running on port 8001.")

# 2. Start Next.js Frontend if not running
if not is_running("http://localhost:3000/"):
    print("Starting Next.js production server on port 3000...")
    next_bin = os.path.join(BASE_DIR, "node_modules", ".bin", "next.cmd")
    if not os.path.exists(next_bin):
        next_bin = "npx.cmd"
        args = [next_bin, "next", "start", "-p", "3000"]
    else:
        args = [next_bin, "start", "-p", "3000"]
        
    subprocess.Popen(
        args,
        cwd=BASE_DIR,
        creationflags=DETACHED,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )
else:
    print("Next.js frontend is already running on port 3000.")

# Wait for both to be online
for i in range(12):
    time.sleep(1)
    backend_ok = is_running("http://127.0.0.1:8001/health")
    frontend_ok = is_running("http://localhost:3000/")
    print(f"[{i+1}s] Backend (8001): {backend_ok} | Frontend (3000): {frontend_ok}")
    if backend_ok and frontend_ok:
        print("All SILKMITRA AI services are active and healthy!")
        break
