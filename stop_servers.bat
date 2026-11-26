@echo off
title SILKMITRA AI — Stop Services
cd /d "%~dp0"
echo ========================================================
echo  SILKMITRA AI — Stopping Services on Ports 8001 and 3000
echo ========================================================
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8001 ^| findstr LISTENING') do (
    echo Stopping backend process (PID %%a)...
    taskkill /F /PID %%a >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo Stopping frontend process (PID %%a)...
    taskkill /F /PID %%a >nul 2>&1
)
echo All SILKMITRA AI server processes on ports 8001 and 3000 have been stopped.
