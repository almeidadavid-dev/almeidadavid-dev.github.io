@echo off
cd /d "%~dp0web"
npm run build
start "" http://localhost:8080
npm run serve
