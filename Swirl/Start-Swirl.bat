@echo off
title Swirl - Local Server
cd /d "%~dp0"
echo Starting Swirl ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
node serve.mjs
pause
