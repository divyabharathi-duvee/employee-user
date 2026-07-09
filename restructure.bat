@echo off
echo ========================================
echo HR Management System - Restructure Script
echo ========================================
echo.
echo This script will move all frontend files into a 'frontend' folder
echo to match the backend organization.
echo.
pause

echo Creating frontend folder...
mkdir frontend

echo Moving source files...
move src frontend\
move public frontend\

echo Moving configuration files...
move package.json frontend\
if exist package-lock.json move package-lock.json frontend\
move vite.config.ts frontend\
move tsconfig.json frontend\
move tsconfig.app.json frontend\
move tsconfig.node.json frontend\
move tailwind.config.js frontend\
move postcss.config.js frontend\
move eslint.config.js frontend\
move index.html frontend\

echo Moving environment files...
move .env.example frontend\
if exist .env move .env frontend\

echo Moving build artifacts...
if exist node_modules move node_modules frontend\
if exist dist move dist frontend\

echo.
echo ========================================
echo Restructure Complete!
echo ========================================
echo.
echo Next steps:
echo 1. cd frontend
echo 2. npm install
echo 3. npm run dev
echo.
echo Backend:
echo 1. cd backend
echo 2. npm install
echo 3. npm run dev
echo.
pause
