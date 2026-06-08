#!/bin/bash

# Styling colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

PORT=8000
URL="http://localhost:$PORT"

echo -e "${BLUE}===============================================${NC}"
echo -e "${BLUE}        PHOTOBOOTH LOCALSERVER UTILITY         ${NC}"
echo -e "${BLUE}===============================================${NC}"
echo -e "Starting local development server..."

# Detect OS to determine how to open the browser
OS_TYPE="unknown"
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
    OS_TYPE="windows"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    OS_TYPE="macos"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    OS_TYPE="linux"
fi

# Function to automatically open the browser after a delay
open_browser() {
    sleep 2
    echo -e "${GREEN}Opening default web browser to: $URL...${NC}"
    if [ "$OS_TYPE" == "windows" ]; then
        start "$URL" 2>/dev/null || explorer "$URL" 2>/dev/null
    elif [ "$OS_TYPE" == "macos" ]; then
        open "$URL" 2>/dev/null
    elif [ "$OS_TYPE" == "linux" ]; then
        xdg-open "$URL" 2>/dev/null
    fi
}

# Run browser open in the background
open_browser &

# Check and start server
if command -v http-server &>/dev/null; then
    echo -e "${GREEN}✓ Using Node.js http-server module...${NC}"
    echo -e "Server is running at: ${YELLOW}$URL${NC}"
    echo -e "Press ${RED}Ctrl + C${NC} to stop the server."
    echo ""
    http-server -p $PORT -c-1
elif command -v npx &>/dev/null; then
    echo -e "${GREEN}✓ Node.js found. Running http-server via npx...${NC}"
    echo -e "Server is running at: ${YELLOW}$URL${NC}"
    echo -e "Press ${RED}Ctrl + C${NC} to stop the server."
    echo ""
    npx http-server -p $PORT -c-1
elif command -v python3 &>/dev/null; then
    echo -e "${GREEN}✓ Using Python 3 http.server module...${NC}"
    echo -e "Server is running at: ${YELLOW}$URL${NC}"
    echo -e "Press ${RED}Ctrl + C${NC} to stop the server."
    echo ""
    python3 -m http.server $PORT
elif command -v python &>/dev/null; then
    echo -e "${GREEN}✓ Using Python http.server module...${NC}"
    echo -e "Server is running at: ${YELLOW}$URL${NC}"
    echo -e "Press ${RED}Ctrl + C${NC} to stop the server."
    echo ""
    python -m http.server $PORT
elif command -v php &>/dev/null; then
    echo -e "${GREEN}✓ Using PHP built-in server...${NC}"
    echo -e "Server is running at: ${YELLOW}$URL${NC}"
    echo -e "Press ${RED}Ctrl + C${NC} to stop the server."
    echo ""
    php -S localhost:$PORT
else
    echo -e "${RED}✗ Error: No suitable local server utility found (Node.js, Python, or PHP).${NC}"
    echo -e "Please run the setup script first: ${YELLOW}./setup.sh${NC}"
    exit 1
fi
