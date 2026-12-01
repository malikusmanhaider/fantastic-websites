@echo off
title HabitFlow - Local Server
cd /d "%~dp0"
echo Starting HabitFlow at http://127.0.0.1:5173 ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:5173"
node serve.mjs
pause

