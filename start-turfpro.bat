@echo off
setlocal EnableExtensions
title Turf Cricket Pro

if /I not "%~1"==":run" (
  start "Turf Cricket Pro" cmd /k "\"%~f0\" :run"
  exit /b
)

cd /d "%~dp0"
set "LOGFILE=%~dp0turfpro-startup.log"
echo ===== TurfPro Startup %date% %time% ===== > "%LOGFILE%"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Install Node.js 20 or newer from https://nodejs.org and run this file again.
  echo [ERROR] Node.js not found >> "%LOGFILE%"
  goto finish
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm is missing. Reinstall Node.js from https://nodejs.org
  echo [ERROR] npm not found >> "%LOGFILE%"
  goto finish
)

echo Installing dependencies... this can take a few minutes on first run.
call npm install >> "%LOGFILE%" 2>&1
if errorlevel 1 (
  echo npm install failed.
  goto showlog
)

echo.
echo Starting Turf Cricket Pro...
echo Open http://localhost:3000 in your browser.
call npm run dev >> "%LOGFILE%" 2>&1
echo.
echo App process ended.

:showlog
echo.
echo Recent startup log:
powershell -NoProfile -Command "if (Test-Path '%LOGFILE%') { Get-Content -Path '%LOGFILE%' -Tail 35 }"
echo.
echo Full log path: %LOGFILE%

:finish
echo.
pause
endlocal
exit /b
