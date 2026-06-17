#!/bin/bash

echo "========================================"
echo "HR Management System - Restructure Script"
echo "========================================"
echo ""
echo "This script will move all frontend files into a 'frontend' folder"
echo "to match the backend organization."
echo ""
read -p "Press Enter to continue..."

echo "Creating frontend folder..."
mkdir -p frontend

echo "Moving source files..."
mv src frontend/
mv public frontend/

echo "Moving configuration files..."
mv package.json frontend/
[ -f package-lock.json ] && mv package-lock.json frontend/
mv vite.config.ts frontend/
mv tsconfig.json frontend/
mv tsconfig.app.json frontend/
mv tsconfig.node.json frontend/
mv tailwind.config.js frontend/
mv postcss.config.js frontend/
mv eslint.config.js frontend/
mv index.html frontend/

echo "Moving environment files..."
mv .env.example frontend/
[ -f .env ] && mv .env frontend/

echo "Moving build artifacts..."
[ -d node_modules ] && mv node_modules frontend/
[ -d dist ] && mv dist frontend/

echo ""
echo "========================================"
echo "Restructure Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "Frontend:"
echo "  cd frontend"
echo "  npm install"
echo "  npm run dev"
echo ""
echo "Backend:"
echo "  cd backend"
echo "  npm install"
echo "  npm run dev"
echo ""
