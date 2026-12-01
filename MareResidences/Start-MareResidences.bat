@echo off
title Mare Residences - Local Server
cd /d "%~dp0"
echo Starting Mare Residences ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
node serve.mjs
pause
