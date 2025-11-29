# MySQL Setup Guide

## ✅ Switched from PostgreSQL to MySQL

The database configuration has been updated to use MySQL instead of PostgreSQL.

## Installation Options

### Option 1: Install MySQL Locally

1. **Download MySQL**
   - Visit: https://dev.mysql.com/downloads/mysql/
   - Download MySQL Installer for Windows
   - Install MySQL Server
   - Remember the root password you set during installation

2. **Start MySQL Service**
   - Open Services (Win + R → `services.msc`)
   - Find "MySQL" service
   - Right-click and select "Start" if not running

### Option 2: Use Docker (Recommended)

```bash
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0
```

### Option 3: Use XAMPP (Easiest for Windows)

1. Download XAMPP: https://www.apachefriends.org/
2. Install and start MySQL from XAMPP Control Panel
3. Default root password is usually empty (blank)

## Configure Backend

### Update `.env` File

The `.env` file has been updated. Make sure it matches your MySQL setup:

**For Docker (default password):**
```env
DATABASE_URL="mysql://root:password@localhost:3306/business_platform"
```

**For XAMPP (no password):**
```env
DATABASE_URL="mysql://root@localhost:3306/business_platform"
```

**For Custom MySQL:**
```env
DATABASE_URL="mysql://username:password@localhost:3306/business_platform"
```

## Create Database

### Method 1: Using MySQL Command Line

```bash
mysql -u root -p
```

Then in MySQL:
```sql
CREATE DATABASE business_platform;
USE business_platform;
EXIT;
```

### Method 2: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Create new schema named `business_platform`

### Method 3: Using Docker (Auto-created)

If using Docker, the database is created automatically.

## Setup Database Schema

```bash
cd backend

# Generate Prisma Client for MySQL
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# Seed database with users
npm run prisma:seed
```

## Verify Connection

```bash
cd backend
npx prisma db execute --stdin <<< "SELECT 1 as test;"
```

Should return: `Script executed successfully.`

## Update Connection String Format

MySQL connection string format:
```
mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE
```

Examples:
- `mysql://root:password@localhost:3306/business_platform`
- `mysql://root@localhost:3306/business_platform` (no password)
- `mysql://user:pass@localhost:3306/business_platform`

## Troubleshooting

### Error: "Can't reach database server"
- Check MySQL service is running
- Verify port 3306 is not blocked
- Check MySQL credentials in `.env`

### Error: "Access denied for user"
- Verify username and password in `.env`
- Check MySQL user permissions
- Try resetting MySQL root password

### Error: "Unknown database"
- Create database first: `CREATE DATABASE business_platform;`
- Verify database name in connection string

## Quick Start with Docker

```bash
# 1. Start MySQL in Docker
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0

# 2. Update backend/.env
DATABASE_URL="mysql://root:password@localhost:3306/business_platform"

# 3. Setup database
cd backend
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed

# 4. Start backend
npm run start:dev
```

## Differences from PostgreSQL

1. **Connection String**: Uses `mysql://` instead of `postgresql://`
2. **Port**: Default is `3306` instead of `5432`
3. **Schema**: MySQL uses `database` instead of `schema` parameter
4. **Data Types**: Some Prisma types may differ

## Default Login Credentials (After Seeding)

- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## Next Steps

1. ✅ Install/Start MySQL
2. ✅ Update `.env` with correct MySQL credentials
3. ✅ Create database
4. ✅ Run migrations: `npx prisma migrate dev --name init`
5. ✅ Seed database: `npm run prisma:seed`
6. ✅ Start backend: `npm run start:dev`


