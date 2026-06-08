@echo off
title Photobooth Project Setup Utility
color 0B

echo ===============================================
echo       PHOTOBOOTH PROJECT SETUP UTILITY         
echo ===============================================
echo Starting automated pre-requirements installer for Windows...
echo.

:: Check for Python
echo Checking for Python...
python --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('python --version') do set PYTHON_VER=%%i
    echo [OK] Python is installed: %PYTHON_VER%
) else (
    echo [INFO] Python is not found in PATH.
)
echo.

:: Check for Node.js
echo Checking for Node.js...
node -v >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('node -v') do set NODE_VER=%%i
    echo [OK] Node.js is installed: %NODE_VER%
    goto install_httpserver
) else (
    echo [INFO] Node.js/NPM is not installed.
    echo Attempting to install Node.js via winget...
    winget --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo Winget package manager found! Installing Node.js LTS...
        winget install OpenJS.NodeJS --accept-source-agreements --accept-package-agreements
        if %errorlevel% equ 0 (
            echo.
            echo [OK] Node.js has been queued/installed successfully via winget!
            echo [IMPORTANT] Please RESTART your terminal or IDE for changes to take effect.
        ) else (
            echo [ERROR] Failed to install Node.js using winget.
        )
    ) else (
        echo [ERROR] winget is not available. Please install Node.js manually from: https://nodejs.org/
    )
)

:install_httpserver
node -v >nul 2>&1
if %errorlevel% equ 0 (
    echo.
    echo Installing global web server utility (http-server)...
    call npm install -g http-server
    if %errorlevel% equ 0 (
        echo [OK] http-server installed globally!
    ) else (
        echo [WARNING] Failed to install http-server globally. We will use Python or npx as a fallback.
    )
)

echo.
echo ===============================================
echo               SETUP COMPLETE
echo ===============================================
echo.
echo Your environment is ready! 
echo Run the start script to launch your local server:
echo - Double click start.bat or run start.bat in CMD.
echo.
pause
