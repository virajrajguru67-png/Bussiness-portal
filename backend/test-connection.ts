import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...\n');
    
    // Test 1: Simple query
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('✅ Database connection: SUCCESS');
    console.log('   Test query result:', result);
    
    // Test 2: Count users
    const userCount = await prisma.user.count();
    console.log(`\n✅ Users in database: ${userCount}`);
    
    // Test 3: List users
    if (userCount > 0) {
      const users = await prisma.user.findMany({
        select: {
          email: true,
          name: true,
          role: true,
        },
        take: 5,
      });
      console.log('\n📋 Users found:');
      users.forEach(user => {
        console.log(`   - ${user.email} (${user.name}) - ${user.role}`);
      });
    }
    
    // Test 4: Check environment
    console.log('\n📝 Environment check:');
    const dbUrl = process.env.DATABASE_URL;
    if (dbUrl) {
      // Mask password in URL
      const maskedUrl = dbUrl.replace(/:\/\/[^:]+:[^@]+@/, '://***:***@');
      console.log(`   DATABASE_URL: ${maskedUrl}`);
    } else {
      console.log('   ⚠️  DATABASE_URL not found in environment');
    }
    
    console.log('\n✅ All connection tests passed!');
    
  } catch (error: any) {
    console.error('\n❌ Database connection FAILED:');
    console.error('   Error:', error.message);
    console.error('\n💡 Troubleshooting:');
    console.error('   1. Check if PostgreSQL is running');
    console.error('   2. Verify DATABASE_URL in .env file');
    console.error('   3. Check database credentials');
    console.error('   4. Ensure database exists');
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();


