@echo off
title SILKMITRA AI - Next.js Frontend (Port 3000)
cd /d "%~dp0"
echo ========================================================
echo  SILKMITRA AI - Next.js Frontend Server
echo  Listening on: http://localhost:3000
echo ========================================================
npm.cmd run dev
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Frontend server exited with error code %ERRORLEVEL%.
    pause
)
