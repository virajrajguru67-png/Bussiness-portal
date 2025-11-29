# Updated to MySQL - Next Steps

## ✅ Changes Made

1. ✅ Updated Prisma schema to use MySQL
2. ✅ Fixed array types (tags now uses JSON)
3. ✅ Updated .env file with MySQL connection string
4. ✅ Generated Prisma client for MySQL

## 📋 Next Steps

### Step 1: Install/Start MySQL

**Option A: Docker (Easiest)**
```bash
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0
```

**Option B: XAMPP**
- Download: https://www.apachefriends.org/
- Install and start MySQL from XAMPP Control Panel
- Default: no password for root

**Option C: MySQL Installer**
- Download: https://dev.mysql.com/downloads/mysql/
- Install MySQL Server
- Set root password during installation

### Step 2: Update .env File

Edit `backend/.env` with your MySQL credentials:

**For Docker (password: password):**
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

### Step 3: Create Database (If Not Using Docker)

```bash
mysql -u root -p
```

Then:
```sql
CREATE DATABASE business_platform;
EXIT;
```

### Step 4: Run Migrations

```bash
cd backend
npx prisma migrate dev --name init_mysql
```

### Step 5: Seed Database

```bash
npm run prisma:seed
```

### Step 6: Start Backend

```bash
npm run start:dev
```

## 🔍 Verify MySQL Connection

```bash
cd backend
npx prisma db execute --stdin <<< "SELECT 1 as test;"
```

Should return: `Script executed successfully.`

## ⚠️ Important Notes

1. **Port**: MySQL uses port `3306` (not 5432 like PostgreSQL)
2. **Connection String**: Format is `mysql://user:pass@host:port/database`
3. **No Schema Parameter**: MySQL doesn't use `?schema=public` like PostgreSQL
4. **Array Types**: Changed `tags String[]` to `tags Json` (MySQL limitation)

## 🐳 Quick Start with Docker

```bash
# Start MySQL
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0

# Update .env (already done)
# DATABASE_URL="mysql://root:password@localhost:3306/business_platform"

# Setup database
cd backend
npx prisma migrate dev --name init_mysql
npm run prisma:seed

# Start backend
npm run start:dev
```

## ✅ After Setup

Login credentials (same as before):
- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`


