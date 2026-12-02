@echo off
setlocal EnableExtensions
cd /d "%~dp0web"

:: 0) Compilar sitio web y PDFs entregables
echo [ABRIR-WEB] Compilando sitio web...
call npm run build
if %ERRORLEVEL% NEQ 0 (
  echo [ABRIR-WEB] ERROR: La compilacion fallo.
  exit /b %ERRORLEVEL%
)

:: 1) Liberar el puerto 8080 si existe un proceso previo
powershell -ExecutionPolicy Bypass -NoProfile -Command "Get-NetTCPConnection -LocalPort 8080 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }" >nul 2>&1

:: 2) Levantar el servidor en un proceso independiente
start "" npm run serve

:: 3) Esperar a que el puerto 8080 esté escuchando (TCP sonda en un único comando)
powershell -ExecutionPolicy Bypass -NoProfile -Command "$i=0; while($i -lt 20){ try{ $c = New-Object System.Net.Sockets.TcpClient('127.0.0.1', 8080); $c.Close(); exit 0 }catch{ Start-Sleep -Milliseconds 500; $i++ } } exit 1" >nul 2>&1

if %ERRORLEVEL% EQU 0 (
  start "" http://localhost:8080
  exit /b 0
) else (
  echo [ABRIR-WEB] ERROR: El puerto 8080 no respondiótras 10 segundos.
  exit /b 1
)
