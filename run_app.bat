@echo off
start "" /b python -m uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001
start "" /b cmd /c npm.cmd run start
echo SERVERS_LAUNCHED

