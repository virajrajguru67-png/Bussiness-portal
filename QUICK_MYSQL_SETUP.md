# Quick MySQL Setup

## ✅ Already Done

1. ✅ Changed Prisma schema to MySQL
2. ✅ Fixed array types (tags now JSON)
3. ✅ Updated .env file
4. ✅ Generated Prisma client

## 🚀 Quick Start (Choose One)

### Option 1: Docker (Recommended - Easiest)

```bash
# Start MySQL in Docker
docker run --name business-platform-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=business_platform \
  -p 3306:3306 \
  -d mysql:8.0

# .env is already set for Docker
# DATABASE_URL="mysql://root:password@localhost:3306/business_platform"

# Setup database
cd backend
npx prisma migrate dev --name init_mysql
npm run prisma:seed

# Start backend
npm run start:dev
```

### Option 2: XAMPP (Windows - No Password)

1. Download XAMPP: https://www.apachefriends.org/
2. Install and start MySQL from XAMPP Control Panel
3. Update `.env`:
   ```env
   DATABASE_URL="mysql://root@localhost:3306/business_platform"
   ```
4. Create database:
   ```bash
   mysql -u root
   CREATE DATABASE business_platform;
   EXIT;
   ```
5. Run migrations and seed:
   ```bash
   cd backend
   npx prisma migrate dev --name init_mysql
   npm run prisma:seed
   ```

### Option 3: MySQL Installer

1. Download: https://dev.mysql.com/downloads/mysql/
2. Install MySQL Server (remember root password)
3. Update `.env` with your password:
   ```env
   DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/business_platform"
   ```
4. Create database and run migrations (same as Option 2)

## 📝 Current .env Configuration

```env
DATABASE_URL="mysql://root:password@localhost:3306/business_platform"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRES_IN=7d
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Note**: Update the password in DATABASE_URL to match your MySQL root password!

## ✅ After Setup

1. Start backend: `npm run start:dev`
2. Start frontend: `cd frontend && npm run dev`
3. Login at http://localhost:3000/login
   - Email: `superadmin@example.com`
   - Password: `admin123`

## 🔍 Verify MySQL is Running

```bash
# Check if MySQL is running
netstat -ano | findstr :3306

# Or test connection
mysql -u root -p -e "SELECT 1;"
```

## ⚠️ Important

- **Port**: MySQL uses `3306` (not 5432)
- **No Schema**: Remove `?schema=public` from connection string
- **Password**: Update `.env` if your MySQL password is different


