# Backend Setup Guide

## Quick Start

### 1. Install MongoDB

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your settings (use the defaults for local development)

# Seed demo data
npm run seed

# Start development server
npm run dev
```

The backend will run on http://localhost:5000

### 3. Setup Frontend

```bash
# Navigate to project root
cd ..

# Install axios for API calls
npm install axios

# Create .env file
cp .env.example .env

# Start frontend
npm run dev
```

The frontend will run on http://localhost:5173

## Testing the API

### Using the Demo Account

After seeding, you can login with:
- Username: `demo`
- Password: `demo123`

### API Testing with cURL

**Register a new company:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "Test Company",
    "address": "123 Test St",
    "businessCategory": "IT",
    "gstNumber": "22AAAAA0000A1Z6",
    "phoneNumber": "9876543210",
    "numberOfEmployees": 10,
    "username": "testuser",
    "password": "test123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo",
    "password": "demo123"
  }'
```

**Get employees (replace TOKEN with your JWT):**
```bash
curl http://localhost:5000/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Connecting Frontend to Backend

The frontend is already configured to use the backend API. Just make sure:

1. Backend is running on port 5000
2. Frontend `.env` has `VITE_API_URL=http://localhost:5000/api`
3. Both servers are running simultaneously

## Next Steps

After setup, the application will:
- Use MongoDB instead of localStorage
- Persist data across browser sessions
- Support multiple users/companies
- Enable cross-company employee verification
- Provide secure authentication with JWT

## Troubleshooting

**"Cannot connect to MongoDB"**
- Ensure MongoDB is running
- Check MONGODB_URI in backend/.env

**"Port 5000 already in use"**
- Change PORT in backend/.env
- Or kill the process: `npx kill-port 5000`

**"CORS errors"**
- Ensure CLIENT_URL in backend/.env matches your frontend URL
- Default is http://localhost:5173

**"Module not found: axios"**
- Run `npm install axios` in the frontend directory
