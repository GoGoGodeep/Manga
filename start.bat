@echo off
setlocal
cd /d "%~dp0"
if exist ".runtime\node\node.exe" (
  set "PATH=%~dp0.runtime\node;%PATH%"
)
where node >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 22 or newer, then run this file again.
  pause
  exit /b 1
)
if not exist "node_modules\express" (
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Mansu Studio - http://127.0.0.1:4173
node -e "fetch('http://127.0.0.1:4173/api/status').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))" >nul 2>nul
if not errorlevel 1 (
  start "" "http://127.0.0.1:4173"
  exit /b 0
)
start "" "http://127.0.0.1:4173"
call npm start
pause
