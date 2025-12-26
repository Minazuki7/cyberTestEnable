@echo off
REM Open the assessment in default browser
REM This assumes the server is already running on localhost:3000

timeout /t 2 /nobreak
start http://localhost:3000
exit /b 0
