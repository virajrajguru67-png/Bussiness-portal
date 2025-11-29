import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function verifyUsers() {
  console.log('Checking users in database...\n');
  
  const users = await prisma.user.findMany({
    select: {
      email: true,
      name: true,
      role: true,
    },
  });

  console.log('Users found:', users.length);
  users.forEach(user => {
    console.log(`- ${user.email} (${user.name}) - Role: ${user.role}`);
  });

  // Test password verification
  console.log('\nTesting password verification...');
  const testEmail = 'superadmin@example.com';
  const testPassword = 'admin123';
  
  const user = await prisma.user.findUnique({
    where: { email: testEmail },
  });

  if (user) {
    const isValid = await bcrypt.compare(testPassword, user.password);
    console.log(`Password check for ${testEmail}: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
  } else {
    console.log(`❌ User ${testEmail} not found!`);
  }

  await prisma.$disconnect();
}

verifyUsers().catch(console.error);


