@echo off
cd /d "%~dp0"
echo Starting Wiser Merchant Billing on http://localhost:8080/ ...
start "" "http://localhost:8080/"
node server.js
pause
