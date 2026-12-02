@echo off
title ATX AppForge Launcher
cd /d "%~dp0"
echo ====================================================
echo           ATX AppForge - Local Launcher
echo ====================================================
echo Starting server and launching your browser...
start http://localhost:3000
npm run dev
pause
