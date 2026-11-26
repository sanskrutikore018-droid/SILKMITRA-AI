@echo off
title SILKMITRA AI — FastAPI Backend (Port 8001)
cd /d "%~dp0"
echo ========================================================
echo  SILKMITRA AI — FastAPI Backend Server
echo  Listening on: http://127.0.0.1:8001
echo  Health:       http://127.0.0.1:8001/health
echo  Swagger Docs: http://127.0.0.1:8001/docs
echo ========================================================
python -m uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Backend server exited with error code %ERRORLEVEL%.
    pause
)
