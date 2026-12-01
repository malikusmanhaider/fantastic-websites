@echo off
title Cell Studio - Local Server
cd /d "%~dp0"
echo Starting Cell Studio at http://127.0.0.1:4173 ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:4173"
node serve.mjs
pause

