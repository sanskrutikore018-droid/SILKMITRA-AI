import subprocess
import sys
import os
import time

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

print("Starting SILKMITRA AI Dual-Service Daemon...")

# 1. Start FastAPI Backend (Port 8001)
backend_proc = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "--app-dir", "backend", "app.main:app", "--host", "127.0.0.1", "--port", "8001"],
    cwd=BASE_DIR
)
print(f"FastAPI backend started with PID: {backend_proc.pid}")

# 2. Start Next.js Production Server (Port 3000)
next_cmd = os.path.join(BASE_DIR, "node_modules", ".bin", "next.cmd")
if os.path.exists(next_cmd):
    frontend_args = [next_cmd, "start", "-p", "3000"]
else:
    frontend_args = ["npm.cmd", "run", "start"]

frontend_proc = subprocess.Popen(
    frontend_args,
    cwd=BASE_DIR
)
print(f"Next.js frontend started with PID: {frontend_proc.pid}")

try:
    while True:
        time.sleep(1)
        if backend_proc.poll() is not None:
            print("FastAPI backend exited unexpectedly. Restarting...")
            backend_proc = subprocess.Popen(
                [sys.executable, "-m", "uvicorn", "--app-dir", "backend", "app.main:app", "--host", "127.0.0.1", "--port", "8001"],
                cwd=BASE_DIR
            )
        if frontend_proc.poll() is not None:
            print("Next.js frontend exited unexpectedly. Restarting...")
            frontend_proc = subprocess.Popen(
                frontend_args,
                cwd=BASE_DIR
            )
except KeyboardInterrupt:
    print("Shutting down services...")
    backend_proc.terminate()
    frontend_proc.terminate()

