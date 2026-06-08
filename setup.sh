#!/bin/bash

# Styling colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}===============================================${NC}"
echo -e "${BLUE}      PHOTOBOOTH PROJECT SETUP UTILITY         ${NC}"
echo -e "${BLUE}===============================================${NC}"
echo -e "Starting automated pre-requirements installer..."
echo ""

# Detect OS
OS_TYPE="unknown"
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
    OS_TYPE="windows"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    OS_TYPE="macos"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    OS_TYPE="linux"
fi

echo -e "System detected: ${YELLOW}$OS_TYPE${NC}"

# Check for Python
echo -e "\nChecking for Python..."
if command -v python3 &>/dev/null; then
    PYTHON_VER=$(python3 --version 2>&1)
    echo -e "${GREEN}✓ Python 3 is installed: $PYTHON_VER${NC}"
    PYTHON_CMD="python3"
elif command -v python &>/dev/null; then
    PYTHON_VER=$(python --version 2>&1)
    echo -e "${GREEN}✓ Python is installed: $PYTHON_VER${NC}"
    PYTHON_CMD="python"
else
    echo -e "${YELLOW}! Python was not found in PATH.${NC}"
    PYTHON_CMD=""
fi

# Check for Node.js & NPM
echo -e "\nChecking for Node.js..."
NODE_INSTALLED=false

if command -v node &>/dev/null && command -v npm &>/dev/null; then
    NODE_VER=$(node -v)
    NPM_VER=$(npm -v)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VER${NC}"
    echo -e "${GREEN}✓ NPM is installed: $NPM_VER${NC}"
    NODE_INSTALLED=true
else
    echo -e "${YELLOW}! Node.js/NPM is not installed.${NC}"
    
    # Auto-installation attempt
    if [ "$OS_TYPE" == "windows" ]; then
        if command -v winget &>/dev/null || command -v winget.exe &>/dev/null; then
            echo -e "Winget package manager found! Installing Node.js LTS..."
            echo -e "${YELLOW}Running: winget install OpenJS.NodeJS${NC}"
            winget.exe install OpenJS.NodeJS --accept-source-agreements --accept-package-agreements
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}✓ Node.js has been queued/installed successfully via winget!${NC}"
                echo -e "${YELLOW}* NOTE: You might need to restart your terminal/IDE for PATH to update.${NC}"
                NODE_INSTALLED=true
            else
                echo -e "${RED}✗ Failed to install Node.js using winget.${NC}"
            fi
        else
            echo -e "${RED}✗ winget is not available. Please install Node.js manually from: https://nodejs.org/${NC}"
        fi
    elif [ "$OS_TYPE" == "macos" ]; then
        if command -v brew &>/dev/null; then
            echo -e "Homebrew found! Installing Node.js..."
            brew install node
            NODE_INSTALLED=true
        else
            echo -e "${RED}✗ Homebrew is not available. Please install Node.js manually from: https://nodejs.org/${NC}"
        fi
    elif [ "$OS_TYPE" == "linux" ]; then
        echo -e "${YELLOW}Please install Node.js using your distribution package manager (apt, dnf, pacman).${NC}"
    fi
fi

# Install local server package if Node is available
if [ "$NODE_INSTALLED" = true ]; then
    echo -e "\nInstalling global web server utility (http-server)..."
    if npm install -g http-server; then
        echo -e "${GREEN}✓ http-server installed globally!${NC}"
    else
        echo -e "${YELLOW}! Failed to install http-server globally. We will use 'npx' or Python as a fallback in start script.${NC}"
    fi
fi

echo -e "\n${BLUE}===============================================${NC}"
echo -e "              SETUP STATUS SUMMARY             "
echo -e "${BLUE}===============================================${NC}"
READY=false

if [ "$NODE_INSTALLED" = true ]; then
    echo -e "Node.js Server: ${GREEN}READY${NC}"
    READY=true
else
    echo -e "Node.js Server: ${RED}NOT CONFIGURED (Manual installation may be required)${NC}"
fi

if [ -n "$PYTHON_CMD" ]; then
    echo -e "Python Server:  ${GREEN}READY (Fallback available: $PYTHON_VER)${NC}"
    READY=true
else
    echo -e "Python Server:  ${RED}NOT AVAILABLE${NC}"
fi

if [ "$READY" = true ]; then
    echo -e "\n${GREEN}✓ Setup complete! Your environment is ready to start the server.${NC}"
    echo -e "Run the start script to launch your local server:"
    echo -e "👉 ${YELLOW}./start.sh${NC}"
else
    echo -e "\n${RED}✗ Setup incomplete. Please install Node.js or Python to host the server.${NC}"
fi
echo -e "${BLUE}===============================================${NC}"
