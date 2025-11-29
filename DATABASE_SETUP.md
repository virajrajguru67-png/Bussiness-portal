# Database Setup Guide

## PostgreSQL Installation & Setup

### Option 1: Install PostgreSQL Locally

1. **Download PostgreSQL**
   - Visit: https://www.postgresql.org/download/windows/
   - Download and install PostgreSQL for Windows
   - During installation, remember the password you set for the `postgres` user

2. **Verify Installation**
   ```bash
   psql --version
   ```

3. **Start PostgreSQL Service**
   - Open Services (Win + R, type `services.msc`)
   - Find "postgresql-x64-XX" service
   - Right-click and select "Start" if not running

### Option 2: Use Docker (Recommended)

1. **Install Docker Desktop**
   - Download from: https://www.docker.com/products/docker-desktop

2. **Run PostgreSQL Container**
   ```bash
   docker run --name business-platform-db \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=postgres \
     -e POSTGRES_DB=business_platform \
     -p 5432:5432 \
     -d postgres:15
   ```

3. **Verify Container is Running**
   ```bash
   docker ps
   ```

### Option 3: Use Cloud Database (Free Tier)

- **Supabase**: https://supabase.com (Free PostgreSQL)
- **Railway**: https://railway.app (Free tier available)
- **Neon**: https://neon.tech (Free tier available)

## Configure Backend Environment

1. **Create `backend/.env` file**:
   ```env
   # For local PostgreSQL
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/business_platform?schema=public"
   
   # OR for Docker (same as above)
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/business_platform?schema=public"
   
   # OR for cloud database (replace with your connection string)
   # DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
   
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
   JWT_EXPIRES_IN=7d
   PORT=4000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

2. **Update the DATABASE_URL** with your actual credentials:
   - Replace `postgres` (username) with your PostgreSQL username
   - Replace `postgres` (password) with your PostgreSQL password
   - Replace `business_platform` with your database name (or create it first)

## Create Database

1. **Connect to PostgreSQL**:
   ```bash
   psql -U postgres
   ```
   (Enter your password when prompted)

2. **Create Database**:
   ```sql
   CREATE DATABASE business_platform;
   \q
   ```

   OR if using Docker:
   ```bash
   docker exec -it business-platform-db psql -U postgres
   CREATE DATABASE business_platform;
   \q
   ```

## Run Migrations and Seed

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Generate Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

3. **Run Migrations**:
   ```bash
   npm run prisma:migrate
   ```
   (This will create all database tables)

4. **Seed Database**:
   ```bash
   npm run prisma:seed
   ```

## Verify Database Connection

Test the connection:
```bash
cd backend
npx prisma db pull
```

If successful, you should see your database schema.

## Troubleshooting

### Error: "Can't reach database server at localhost:5432"

**Solutions:**
1. Check if PostgreSQL is running:
   ```bash
   # Windows
   Get-Service postgresql*
   
   # Or check in Services (services.msc)
   ```

2. Verify PostgreSQL is listening on port 5432:
   ```bash
   netstat -an | findstr 5432
   ```

3. Check firewall settings - ensure port 5432 is not blocked

4. Verify DATABASE_URL in `.env` file is correct

### Error: "password authentication failed"

- Verify the password in your `.env` file matches your PostgreSQL password
- Try resetting PostgreSQL password:
  ```sql
  ALTER USER postgres WITH PASSWORD 'newpassword';
  ```

### Error: "database does not exist"

- Create the database first (see "Create Database" section above)

### Using Docker? Check Container Status

```bash
docker ps -a
docker logs business-platform-db
```

## Quick Start Commands

```bash
# 1. Start PostgreSQL (if using Docker)
docker start business-platform-db

# 2. Navigate to backend
cd backend

# 3. Generate Prisma Client
npm run prisma:generate

# 4. Run migrations
npm run prisma:migrate

# 5. Seed database
npm run prisma:seed

# 6. Start backend server
npm run start:dev
```

## Default Credentials (After Seeding)

- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`



