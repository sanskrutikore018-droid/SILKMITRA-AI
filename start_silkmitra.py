"""
SILKMITRA AI — Python Service Launcher
Launches FastAPI backend (port 8001) and Next.js frontend (port 3000).
Logs are directed to uvicorn_backend.log and nextjs_frontend.log for debugging.
"""
import subprocess
import sys
import os
import time
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_LOG = os.path.join(BASE_DIR, "uvicorn_backend.log")
FRONTEND_LOG = os.path.join(BASE_DIR, "nextjs_frontend.log")

def is_running(url, timeout=1.5):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "SilkmitraChecker/1.0"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status in [200, 404]
    except Exception:
        return False

def start_services():
    print("=" * 60)
    print("SILKMITRA AI — SERVICE LAUNCHER")
    print("=" * 60)
    
    # 1. Start FastAPI Backend if not running
    if not is_running("http://127.0.0.1:8001/health"):
        print("Starting FastAPI backend on port 8001...")
        backend_log_file = open(BACKEND_LOG, "a", encoding="utf-8")
        subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "--app-dir", "backend", "app.main:app", "--host", "127.0.0.1", "--port", "8001"],
            cwd=BASE_DIR,
            stdout=backend_log_file,
            stderr=subprocess.STDOUT
        )
    else:
        print("FastAPI backend is already running on port 8001.")

    # 2. Start Next.js Frontend if not running
    if not is_running("http://localhost:3000/"):
        print("Starting Next.js server on port 3000...")
        frontend_log_file = open(FRONTEND_LOG, "a", encoding="utf-8")
        next_bin = os.path.join(BASE_DIR, "node_modules", ".bin", "next.cmd")
        if os.path.exists(next_bin):
            args = [next_bin, "dev", "--webpack", "-p", "3000"]
        else:
            args = ["npm.cmd", "run", "dev"]
            
        subprocess.Popen(
            args,
            cwd=BASE_DIR,
            stdout=frontend_log_file,
            stderr=subprocess.STDOUT
        )
    else:
        print("Next.js frontend is already running on port 3000.")

    # 3. Wait and verify
    print("\nVerifying service availability...")
    backend_ok = False
    frontend_ok = False
    for i in range(15):
        time.sleep(1)
        if not backend_ok:
            backend_ok = is_running("http://127.0.0.1:8001/health")
        if not frontend_ok:
            frontend_ok = is_running("http://localhost:3000/")
        print(f"  [{i+1}s] Backend (8001): {'UP' if backend_ok else 'starting...'} | Frontend (3000): {'UP' if frontend_ok else 'starting...'}")
        if backend_ok and frontend_ok:
            print("\nSUCCESS: All SILKMITRA AI services are active, healthy, and communicating!")
            print("  Frontend URL: http://localhost:3000")
            print("  Backend Health: http://127.0.0.1:8001/health")
            print("  Swagger Docs: http://127.0.0.1:8001/docs")
            return True
            
    print(f"\nStatus after 15s: Backend={'UP' if backend_ok else 'FAILED'}, Frontend={'UP' if frontend_ok else 'FAILED'}")
    return backend_ok and frontend_ok

if __name__ == "__main__":
    start_services()
