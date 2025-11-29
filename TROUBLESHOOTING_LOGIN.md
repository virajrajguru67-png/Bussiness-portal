# Troubleshooting Login Issues

## Problem: Can't Sign In with superadmin@example.com

### Root Cause
The database is not connected or the users haven't been seeded yet.

## Solution Steps

### Step 1: Check Database Connection

1. **Verify PostgreSQL is Running**
   - Check if PostgreSQL service is running
   - Windows: Open Services (Win + R → `services.msc`)
   - Look for "postgresql" service and ensure it's "Running"

2. **Check Backend `.env` File**
   
   Create or verify `backend/.env` file exists with:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/business_platform?schema=public"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   PORT=4000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```
   
   **Important**: Replace `YOUR_PASSWORD` with your actual PostgreSQL password!

### Step 2: Create Database (If Not Exists)

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE business_platform;

# Exit
\q
```

### Step 3: Run Database Migrations

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

### Step 4: Seed Database (Create Users)

```bash
cd backend
npm run prisma:seed
```

You should see:
```
Seeding database...
Seeding completed!
Super Admin: superadmin@example.com / admin123
Admin: admin@example.com / admin123
User: user@example.com / user123
```

### Step 5: Restart Backend Server

```bash
cd backend
npm run start:dev
```

### Step 6: Try Login Again

1. Go to http://localhost:3000/login
2. Use credentials:
   - **Email**: `superadmin@example.com`
   - **Password**: `admin123`

## Quick Fix Commands

If you have PostgreSQL running, run these commands in order:

```bash
# 1. Navigate to backend
cd backend

# 2. Generate Prisma client
npx prisma generate

# 3. Create database tables
npx prisma migrate dev --name init

# 4. Create users and sample data
npm run prisma:seed

# 5. Restart backend (if running)
# Stop current server (Ctrl+C) then:
npm run start:dev
```

## Common Errors

### Error: "Can't reach database server"
- **Solution**: Start PostgreSQL service or use Docker

### Error: "password authentication failed"
- **Solution**: Check password in `.env` file matches PostgreSQL password

### Error: "database does not exist"
- **Solution**: Create database first (see Step 2)

### Error: "relation does not exist"
- **Solution**: Run migrations (see Step 3)

## Alternative: Use Docker for Database

If you don't have PostgreSQL installed:

```bash
# Start PostgreSQL in Docker
docker run --name business-platform-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=business_platform \
  -p 5432:5432 \
  -d postgres:15

# Then update backend/.env:
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/business_platform?schema=public"
```

Then run the seed script again.


