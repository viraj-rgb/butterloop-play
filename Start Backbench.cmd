@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Install Node.js 22.12 or newer first.
 pause
 exit /b 1
)
echo Backbench - Local party server
echo Open the Wi-Fi address below on all phones. Keep this window open.
node server.mjs
pause
