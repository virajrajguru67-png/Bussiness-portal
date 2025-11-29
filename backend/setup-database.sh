#!/bin/bash

echo "🚀 Setting up database for Business Platform..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found!"
    echo "Please create backend/.env file first"
    exit 1
fi

echo "✅ Step 1: Generating Prisma Client..."
npx prisma generate

echo ""
echo "✅ Step 2: Running database migrations..."
npx prisma migrate dev --name init

echo ""
echo "✅ Step 3: Seeding database with users..."
npm run prisma:seed

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Default login credentials:"
echo "  Super Admin: superadmin@example.com / admin123"
echo "  Admin: admin@example.com / admin123"
echo "  User: user@example.com / user123"
echo ""
echo "Now start the backend server: npm run start:dev"


