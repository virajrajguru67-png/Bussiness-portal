# Quick Start Guide

## ✅ Prisma Schema Fixed!

The database schema has been fixed and Prisma client has been generated successfully.

## 🚀 Starting the Servers

### Backend Server
The backend is starting on: **http://localhost:4000**

Wait for this message in the terminal:
```
Application is running on: http://localhost:4000
```

### Frontend Server  
The frontend is starting on: **http://localhost:3000**

Wait for this message in the terminal:
```
✓ Ready in Xs
```

## 📋 Setup Checklist

Before using the platform, make sure you have:

### 1. Database Setup (First Time Only)

```bash
cd backend

# Generate Prisma Client (already done ✅)
npx prisma generate

# Create database and run migrations
npx prisma migrate dev --name init

# Seed the database with sample data
npm run prisma:seed
```

### 2. Environment Variables

**Backend** (`backend/.env`):
```env
DATABASE_URL="postgresql://username:password@localhost:5432/business_platform?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Frontend** (`frontend/.env.local`):
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-change-this-in-production
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 3. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 🔑 Default Login Credentials

After seeding the database:

- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api
- **API Health Check**: http://localhost:4000/api (should return API info)

## 📚 Available Commands

### Backend Commands
```bash
cd backend
npm run start:dev      # Start development server
npm run build          # Build for production
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate # Run migrations
npm run prisma:seed    # Seed database
```

### Frontend Commands
```bash
cd frontend
npm run dev            # Start development server
npm run build          # Build for production
npm run start          # Start production server
```

## ⚠️ Troubleshooting

### Backend Not Starting?
1. Check if PostgreSQL is running
2. Verify `.env` file exists with correct DATABASE_URL
3. Run `npx prisma generate` again
4. Check if port 4000 is available

### Frontend Not Starting?
1. Check if port 3000 is available
2. Verify `.env.local` file exists
3. Run `npm install` in frontend directory

### Database Connection Error?
1. Verify PostgreSQL is running
2. Check database credentials
3. Ensure database exists: `psql -l`
4. Run migrations: `npx prisma migrate dev`

## ✅ Current Status

- ✅ Prisma schema fixed
- ✅ Prisma client generated
- ✅ Backend server starting...
- ✅ Frontend server starting...

## 🎯 Next Steps

1. Wait for both servers to fully start
2. Open http://localhost:3000 in your browser
3. Login with default credentials
4. Explore all 10 modules!

For detailed operation instructions, see **OPERATION_GUIDE.md**




