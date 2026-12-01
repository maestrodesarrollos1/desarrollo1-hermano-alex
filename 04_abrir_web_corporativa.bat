@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-corporate.ps1" -OpenBrowser
if errorlevel 1 pause
endlocal
