# Fix MySQL Password Issue

## 🔴 Problem
MySQL is running but authentication is failing. The password in `.env` doesn't match your MySQL root password.

## ✅ Solution: Update .env File

### Step 1: Find Your MySQL Password

**If using XAMPP:**
- Default password: **NO PASSWORD** (blank/empty)
- Update `.env` to: `DATABASE_URL="mysql://root@localhost:3306/business_platform"`

**If using MySQL Installer:**
- Use the password you set during installation
- Update `.env` to: `DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/business_platform"`

**If using Docker:**
- Password should be: `password` (as set in docker command)
- Current `.env` should work if Docker container was started with `-e MYSQL_ROOT_PASSWORD=password`

### Step 2: Update .env File

Edit `backend/.env` and update the DATABASE_URL:

**For XAMPP (no password):**
```env
DATABASE_URL="mysql://root@localhost:3306/business_platform"
```

**For Custom Password:**
```env
DATABASE_URL="mysql://root:YOUR_ACTUAL_PASSWORD@localhost:3306/business_platform"
```

### Step 3: Test Connection

```bash
cd backend
npx prisma db execute --stdin <<< "SELECT 1 as test;"
```

Should return: `Script executed successfully.`

### Step 4: Run Migration

```bash
npx prisma migrate dev --name init_mysql
```

### Step 5: Seed Database

```bash
npm run prisma:seed
```

## 🔍 How to Check MySQL Password

### Method 1: XAMPP
1. Open XAMPP Control Panel
2. Click "Shell" button
3. Type: `mysql -u root`
4. If it connects without password, use no password in `.env`

### Method 2: MySQL Workbench
1. Open MySQL Workbench
2. Try to connect with different passwords
3. Use the password that works

### Method 3: Reset MySQL Password
If you forgot the password, you can reset it:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
```

## 🐳 If Using Docker

Make sure Docker container was started with:
```bash
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  ...
```

Then `.env` should be:
```env
DATABASE_URL="mysql://root:password@localhost:3306/business_platform"
```

## ⚡ Quick Fix (Most Common)

**For XAMPP users (most common on Windows):**
1. Open `backend/.env`
2. Change this line:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/business_platform"
   ```
   To:
   ```env
   DATABASE_URL="mysql://root@localhost:3306/business_platform"
   ```
3. Save the file
4. Run: `npx prisma migrate dev --name init_mysql`

