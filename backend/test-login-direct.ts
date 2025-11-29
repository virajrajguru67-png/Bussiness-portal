import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

const prisma = new PrismaClient();

async function testLogin() {
  try {
    const email = 'superadmin@example.com';
    const password = 'admin123';

    console.log('Testing login for:', email);
    
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log('❌ User not found');
      return;
    }

    console.log('✅ User found:', user.email, user.name, user.role);

    const isValid = await bcrypt.compare(password, user.password);
    console.log('Password valid:', isValid);

    if (isValid) {
      const { password: _, ...userWithoutPassword } = user;
      console.log('\n✅ Login would succeed');
      console.log('User data:', {
        id: userWithoutPassword.id,
        email: userWithoutPassword.email,
        name: userWithoutPassword.name,
        role: userWithoutPassword.role,
      });
    } else {
      console.log('❌ Password invalid');
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testLogin();

