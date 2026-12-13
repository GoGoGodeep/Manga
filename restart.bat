@echo off
setlocal
cd /d "%~dp0"
echo Restarting Mansu Studio on 127.0.0.1:4173 ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force }" >nul 2>nul
rem Give Windows a moment to release the port before starting again.
timeout /t 2 >nul
call "%~dp0start.bat"
