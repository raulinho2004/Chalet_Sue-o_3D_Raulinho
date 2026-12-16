@echo off
setlocal
cd /d "%~dp0"
title Villa Sitges Voladizo
if exist "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" (
  "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" -I -B "villa.py"
) else (
  python -I -B "villa.py"
)
if errorlevel 1 pause
