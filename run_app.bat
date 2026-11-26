@echo off
title SILKMITRA AI - Service Orchestrator
cd /d "%~dp0"
echo ========================================================
echo  SILKMITRA AI - Starting Frontend and Backend Services
echo ========================================================
echo Starting FastAPI Backend on port 8001 in a dedicated window...
start "SILKMITRA AI - FastAPI Backend" cmd /k call "%~dp0start_backend.bat"

echo Waiting 2 seconds for backend initialization...
timeout /t 2 /nobreak >nul

echo Starting Next.js Frontend on port 3000 in a dedicated window...
start "SILKMITRA AI - Next.js Frontend" cmd /k call "%~dp0start_frontend.bat"

echo ========================================================
echo  Both servers have been launched in separate terminals!
echo  Backend:  http://127.0.0.1:8001/health
echo  Frontend: http://localhost:3000
echo  Closing this orchestrator window will NOT terminate the servers.
echo ========================================================
