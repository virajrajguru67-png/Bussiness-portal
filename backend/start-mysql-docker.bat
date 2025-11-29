@echo off
echo Starting MySQL in Docker...
echo.

docker run --name business-platform-mysql ^
  -e MYSQL_ROOT_PASSWORD=password ^
  -e MYSQL_DATABASE=business_platform ^
  -p 3306:3306 ^
  -d mysql:8.0

echo.
echo MySQL container started!
echo Waiting 10 seconds for MySQL to initialize...
timeout /t 10 /nobreak >nul

echo.
echo MySQL should be ready now.
echo.
echo Next steps:
echo 1. Run: npx prisma migrate dev --name init_mysql
echo 2. Run: npm run prisma:seed
echo.
pause

