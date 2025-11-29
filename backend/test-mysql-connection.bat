@echo off
echo Testing MySQL connection...
echo.

echo Testing with password 'password'...
mysql -u root -ppassword -e "SELECT 1 as test;" 2>&1
if %errorlevel% equ 0 (
    echo.
    echo ✅ Connection successful with password 'password'
    echo Your .env file is correct!
    goto :migrate
)

echo.
echo Testing without password...
mysql -u root -e "SELECT 1 as test;" 2>&1
if %errorlevel% equ 0 (
    echo.
    echo ✅ Connection successful WITHOUT password
    echo You need to update .env file!
    echo.
    echo Update DATABASE_URL to:
    echo DATABASE_URL="mysql://root@localhost:3306/business_platform"
    goto :end
)

echo.
echo ❌ Connection failed with both attempts
echo.
echo Please check:
echo 1. MySQL is running
echo 2. Root password is correct
echo 3. Update .env with correct password
goto :end

:migrate
echo.
echo Running migration...
npx prisma migrate dev --name init_mysql
if %errorlevel% equ 0 (
    echo.
    echo ✅ Migration successful!
    echo.
    echo Seeding database...
    npm run prisma:seed
) else (
    echo.
    echo ❌ Migration failed
)

:end
pause

