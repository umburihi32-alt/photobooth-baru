@echo off
title Photobooth Local Server
color 0A

set PORT=8000
set URL=http://localhost:%PORT%

echo ===============================================
echo        PHOTOBOOTH LOCAL SERVER UTILITY         
echo ===============================================
echo Starting local development server...
echo.

:: Open the browser immediately in the background
echo Launching browser to %URL%...
start %URL%

:: Detect and run server
:: Check if global http-server exists
where http-server >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Using Node.js http-server module...
    echo Server is running at: %URL%
    echo Press Ctrl + C to stop the server.
    echo.
    http-server -p %PORT% -c-1
    goto end
)

:: Check if npx is available
where npx >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Node.js found. Running http-server via npx...
    echo Server is running at: %URL%
    echo Press Ctrl + C to stop the server.
    echo.
    call npx http-server -p %PORT% -c-1
    goto end
)

:: Check if python is available
where python >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Using Python http.server module...
    echo Server is running at: %URL%
    echo Press Ctrl + C to stop the server.
    echo.
    python -m http.server %PORT%
    goto end
)

:: Check if php is available
where php >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Using PHP built-in server...
    echo Server is running at: %URL%
    echo Press Ctrl + C to stop the server.
    echo.
    php -S localhost:%PORT%
    goto end
)

echo.
echo [ERROR] No suitable local server utility found (Node.js, Python, or PHP).
echo Please run the setup script first: setup.bat
echo.
pause

:end
