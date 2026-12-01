@echo off
title Thera - Local Server
cd /d "%~dp0"
echo Starting Thera ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
npm run dev -- --open
pause

