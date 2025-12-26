@echo off
REM Cybersecurity Assessment System - Auto Setup & Run
REM This script installs dependencies, builds, and starts the application

color 0A
title Cybersecurity Assessment System - Starting...

echo.
echo ====================================================
echo   STARTING CYBERSECURITY ASSESSMENT SYSTEM
echo ====================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    color 0C
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [1/4] Checking Node.js version...
call node --version
echo.

REM Install dependencies
echo [2/4] Installing dependencies (npm install)...
echo This may take a few minutes on first run...
call npm install
if errorlevel 1 (
    color 0C
    echo ERROR: npm install failed
    pause
    exit /b 1
)
echo.

REM Build project
echo [3/4] Building project (npm run build)...
call npm run build
if errorlevel 1 (
    color 0C
    echo ERROR: Build failed
    pause
    exit /b 1
)
echo.

REM Start the server in background and open browser
echo [4/4] Starting server and opening browser...
echo.

REM Start npm server in a separate window
start "Cybersecurity Assessment Server" npm start

REM Wait for server to start (usually takes 5-10 seconds)
echo Waiting for server to start...
timeout /t 10 /nobreak

REM Open browser automatically
echo Opening browser...
start http://localhost:3000

echo.
echo ====================================================
echo   SERVER STARTED!
echo   Browser opening at http://localhost:3000
echo ====================================================
echo.
echo The server window should appear.
echo You can close either window to stop the server.
echo.
pause

