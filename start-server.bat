@echo off
echo ========================================
echo  Sistema de Evaluacion INVEST + MoSCoW
echo ========================================
echo.
echo Iniciando servidor HTTP local...
echo.
echo Opciones disponibles:
echo 1. Python 3 (recomendado)
echo 2. Node.js
echo 3. PHP
echo.

:choice
set /p option="Selecciona una opcion (1-3): "

if "%option%"=="1" goto python
if "%option%"=="2" goto nodejs  
if "%option%"=="3" goto php
echo Opcion invalida. Intenta de nuevo.
goto choice

:python
echo.
echo Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python no esta instalado o no esta en PATH
    echo Instala Python desde: https://python.org
    pause
    exit
)
echo Iniciando servidor Python en puerto 8000...
echo.
echo Abre tu navegador en: http://localhost:8000
echo Presiona Ctrl+C para detener el servidor
echo.
python -m http.server 8000
goto end

:nodejs
echo.
echo Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js no esta instalado o no esta en PATH
    echo Instala Node.js desde: https://nodejs.org
    pause
    exit
)
echo Iniciando servidor Node.js...
echo.
echo Abre tu navegador en: http://localhost:8080
echo Presiona Ctrl+C para detener el servidor
echo.
npx http-server
goto end

:php
echo.
echo Verificando PHP...
php --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: PHP no esta instalado o no esta en PATH
    echo Instala PHP desde: https://php.net
    pause
    exit
)
echo Iniciando servidor PHP en puerto 8000...
echo.
echo Abre tu navegador en: http://localhost:8000
echo Presiona Ctrl+C para detener el servidor
echo.
php -S localhost:8000
goto end

:end
echo.
echo Servidor detenido.
pause