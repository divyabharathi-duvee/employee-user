# Project Restructure Guide

## Goal
Move all frontend files into a `frontend` folder to match the backend organization.

## Current Structure
```
my-hr-app/
├── backend/
├── src/
├── public/
├── package.json
├── vite.config.ts
├── tsconfig.json
└── ... (other config files)
```

## Target Structure
```
my-hr-app/
├── backend/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── ... (other config files)
├── INSTALLATION.md
└── README.md
```

## Manual Restructure Steps

### Step 1: Create frontend folder
```bash
mkdir frontend
```

### Step 2: Move frontend files and folders
```bash
# Move source code
move src frontend\
move public frontend\

# Move configuration files
move package.json frontend\
move package-lock.json frontend\
move vite.config.ts frontend\
move tsconfig.json frontend\
move tsconfig.app.json frontend\
move tsconfig.node.json frontend\
move tailwind.config.js frontend\
move postcss.config.js frontend\
move eslint.config.js frontend\
move index.html frontend\

# Move environment files
move .env.example frontend\
move .env frontend\ (if exists)

# Move node_modules and dist
move node_modules frontend\
move dist frontend\ (if exists)
```

### Step 3: Keep at root level
These files should stay in the root:
- `.gitignore`
- `README.md`
- `INSTALLATION.md`
- `BACKEND_SETUP.md`
- `RESTRUCTURE_GUIDE.md`

### Step 4: Update .gitignore (if needed)
The .gitignore should already handle both frontend and backend:
```
node_modules/
dist/
.env
```

## After Restructuring

### Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Verification

After restructuring, your project should look like:
```
my-hr-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   ├── assets/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   └── .env
├── .gitignore
├── README.md
└── INSTALLATION.md
```

## Important Notes

1. **No code changes needed** - All import paths remain the same within the frontend
2. **Environment variables** - Make sure `.env` files are in the correct locations
3. **Git tracking** - If using Git, use `git mv` instead of `move` to preserve history
4. **IDE** - You may need to reopen the project in your IDE after restructuring

## Using Git (Recommended)

If you're using Git, use these commands instead:
```bash
# Create frontend folder
mkdir frontend

# Move files with Git
git mv src frontend/
git mv public frontend/
git mv package.json frontend/
git mv package-lock.json frontend/
git mv vite.config.ts frontend/
git mv tsconfig.json frontend/
git mv tsconfig.app.json frontend/
git mv tsconfig.node.json frontend/
git mv tailwind.config.js frontend/
git mv postcss.config.js frontend/
git mv eslint.config.js frontend/
git mv index.html frontend/
git mv .env.example frontend/

# Commit the restructure
git commit -m "Restructure: Move frontend files to frontend folder"
```
