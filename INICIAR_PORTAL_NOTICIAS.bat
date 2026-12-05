@echo off
title AURUM NEWS - Portal de Noticias Gold Editorial
color 0E
cd /d "%~dp0"

echo ============================================================================
echo   AURUM NEWS - The Gold Standard in Global Journalism
echo   Autor: Ing. Juancito Pena Vizcaino
echo ============================================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no esta instalado o no se encuentra en el PATH.
    echo Descargalo desde: https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules\" (
    echo [INFO] Instalando dependencias con npm install...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Fallo la instalacion de dependencias.
        pause
        exit /b 1
    )
)

if not exist ".env" (
    if exist ".env.example" (
        copy ".env.example" ".env" >nul
        echo [INFO] Se creo .env desde .env.example. Configura tu NEWSDATA_API_KEY si deseas noticias en vivo.
    )
)

echo [INFO] Iniciando servidor local en http://localhost:3000 ...
echo [INFO] Presiona Ctrl+C para detener el servidor.
echo.
start "" "http://localhost:3000"
node server.js
pause
