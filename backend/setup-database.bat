@echo off
echo 🚀 Setting up database for Business Platform...
echo.

REM Check if .env exists
if not exist .env (
    echo ❌ Error: .env file not found!
    echo Please create backend/.env file first
    pause
    exit /b 1
)

echo ✅ Step 1: Generating Prisma Client...
call npx prisma generate

echo.
echo ✅ Step 2: Running database migrations...
call npx prisma migrate dev --name init

echo.
echo ✅ Step 3: Seeding database with users...
call npm run prisma:seed

echo.
echo 🎉 Setup complete!
echo.
echo Default login credentials:
echo   Super Admin: superadmin@example.com / admin123
echo   Admin: admin@example.com / admin123
echo   User: user@example.com / user123
echo.
echo Now start the backend server: npm run start:dev
pause


