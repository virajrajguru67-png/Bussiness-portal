# MySQL Migration Guide

## ⚠️ Current Issue: MySQL Authentication Failed

The migration failed because MySQL is either:
1. Not running
2. Wrong password in `.env` file
3. Not installed

## 🔧 Solution Steps

### Step 1: Install/Start MySQL

**Option A: Docker (Easiest)**
```bash
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0
```

**Option B: XAMPP (Windows)**
1. Download: https://www.apachefriends.org/
2. Install XAMPP
3. Start MySQL from XAMPP Control Panel
4. Default: no password for root

**Option C: MySQL Installer**
1. Download: https://dev.mysql.com/downloads/mysql/
2. Install MySQL Server
3. Set root password during installation

### Step 2: Update .env File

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
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/business_platform"
```

### Step 3: Verify MySQL is Running

```bash
# Check if port 3306 is in use
netstat -ano | findstr :3306

# Or test MySQL connection
mysql -u root -p
# (Enter password or press Enter if no password)
```

### Step 4: Create Database (If Not Using Docker)

```bash
mysql -u root -p
```

Then in MySQL:
```sql
CREATE DATABASE business_platform;
EXIT;
```

### Step 5: Run Migration

```bash
cd backend
npx prisma migrate dev --name init_mysql
```

### Step 6: Seed Database

```bash
npm run prisma:seed
```

## 🐳 Quick Start with Docker

```bash
# 1. Start MySQL
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0

# 2. Wait 10 seconds for MySQL to initialize

# 3. Update .env (if needed)
# DATABASE_URL="mysql://root:password@localhost:3306/business_platform"

# 4. Run migration
cd backend
npx prisma migrate dev --name init_mysql

# 5. Seed database
npm run prisma:seed
```

## 🔍 Troubleshooting

### Error: "Authentication failed"
- Check MySQL is running
- Verify password in `.env` matches MySQL root password
- Try connecting manually: `mysql -u root -p`

### Error: "Can't reach database server"
- Check MySQL service is running
- Verify port 3306 is not blocked
- Check firewall settings

### Error: "Unknown database"
- Create database first: `CREATE DATABASE business_platform;`
- Or use Docker which creates it automatically

## ✅ After Successful Migration

You should see:
```
✔ Applied migration `202XXXXXX_init_mysql`
Your database is now in sync with your schema.
```

Then seed:
```bash
npm run prisma:seed
```

## 📋 Current .env Configuration

Check your `backend/.env` file and update the DATABASE_URL to match your MySQL setup!

