@echo off
title Nova Underground - Local Server
cd /d "%~dp0"
echo Starting Nova Underground ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
npm run dev -- --open
pause

