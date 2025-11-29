# Quick Fix: Can't Login Issue

## The Problem
You can't sign in because the database hasn't been set up or seeded with users.

## Quick Solution

### 1. Check if PostgreSQL is Running

**Windows:**
- Press `Win + R`, type `services.msc`
- Look for "postgresql" service
- If not running, right-click and select "Start"

**Or use Docker:**
```bash
docker run --name business-platform-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=business_platform \
  -p 5432:5432 \
  -d postgres:15
```

### 2. Create/Update `.env` File

Create `backend/.env` file with:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/business_platform?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-characters-long
JWT_EXPIRES_IN=7d
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Note**: If your PostgreSQL password is different, change `postgres:postgres` to `postgres:YOUR_PASSWORD`

### 3. Run These Commands

```bash
cd backend

# Generate Prisma client
npx prisma generate

# Create database (if using Docker, skip this)
# psql -U postgres -c "CREATE DATABASE business_platform;"

# Run migrations (create tables)
npx prisma migrate dev --name init

# Seed database (create users)
npm run prisma:seed
```

### 4. Restart Backend

```bash
# Stop current server (Ctrl+C if running)
npm run start:dev
```

### 5. Try Login Again

Go to http://localhost:3000/login and use:
- **Email**: `superadmin@example.com`
- **Password**: `admin123`

## Still Not Working?

1. Check backend terminal for errors
2. Verify database is running: `psql -U postgres -c "SELECT 1;"`
3. Check `.env` file has correct DATABASE_URL
4. Make sure backend server is running on port 4000


