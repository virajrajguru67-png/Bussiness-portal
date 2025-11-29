import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create users
  const superAdminPassword = await bcrypt.hash('admin123', 10);
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@example.com' },
    update: {},
    create: {
      email: 'superadmin@example.com',
      password: superAdminPassword,
      name: 'Super Admin',
      role: UserRole.SUPER_ADMIN,
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'Admin User',
      role: UserRole.ADMIN,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: userPassword,
      name: 'Regular User',
      role: UserRole.USER,
    },
  });

  // Create organization
  const organization = await prisma.organization.create({
    data: {
      name: 'Demo Organization',
      settings: {},
    },
  });

  // Link users to organization
  await prisma.userOrganization.createMany({
    data: [
      { userId: superAdmin.id, organizationId: organization.id, role: UserRole.SUPER_ADMIN },
      { userId: admin.id, organizationId: organization.id, role: UserRole.ADMIN },
      { userId: user.id, organizationId: organization.id, role: UserRole.USER },
    ],
  });

  // Create onboarding workflow
  const workflow = await prisma.onboardingWorkflow.create({
    data: {
      name: 'Standard Employee Onboarding',
      description: 'Complete onboarding process for new employees',
      organizationId: organization.id,
      tasks: {
        create: [
          { title: 'Complete HR Forms', description: 'Fill out all required HR documentation', order: 1, required: true },
          { title: 'IT Setup', description: 'Get laptop and access credentials', order: 2, required: true },
          { title: 'Orientation Meeting', description: 'Attend company orientation', order: 3, required: true },
        ],
      },
    },
  });

  // Create projects
  const project1 = await prisma.project.create({
    data: {
      name: 'Website Redesign',
      description: 'Complete redesign of company website',
      status: 'IN_PROGRESS',
      organizationId: organization.id,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-06-30'),
      members: {
        create: [
          { userId: admin.id, role: 'LEAD' },
          { userId: user.id, role: 'MEMBER' },
        ],
      },
      tasks: {
        create: [
          { title: 'Design Mockups', status: 'IN_PROGRESS', priority: 'HIGH', assigneeId: admin.id },
          { title: 'Frontend Development', status: 'TODO', priority: 'MEDIUM', assigneeId: user.id },
        ],
      },
      milestones: {
        create: [
          { name: 'Design Phase Complete', targetDate: new Date('2024-03-01') },
          { name: 'Development Phase Complete', targetDate: new Date('2024-05-01') },
        ],
      },
    },
  });

  // Create support tickets
  await prisma.supportTicket.createMany({
    data: [
      {
        title: 'Login Issue',
        description: 'Unable to login to the system',
        status: 'OPEN',
        priority: 'HIGH',
        assigneeId: admin.id,
        customerEmail: 'customer@example.com',
        customerName: 'John Customer',
      },
      {
        title: 'Feature Request',
        description: 'Add dark mode support',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        assigneeId: user.id,
        customerEmail: 'client@example.com',
        customerName: 'Jane Client',
      },
    ],
  });

  // Create vendors
  const vendor = await prisma.vendor.create({
    data: {
      name: 'Tech Supplies Inc',
      contactName: 'John Supplier',
      email: 'john@techsupplies.com',
      phone: '555-0100',
      organizationId: organization.id,
      rating: 4.5,
      contracts: {
        create: [
          {
            title: 'Annual Supply Contract',
            description: 'Yearly contract for office supplies',
            startDate: new Date('2024-01-01'),
            endDate: new Date('2024-12-31'),
            value: 50000,
          },
        ],
      },
    },
  });

  // Create compliance requirements
  await prisma.complianceRequirement.create({
    data: {
      title: 'GDPR Compliance',
      description: 'Ensure all data handling meets GDPR requirements',
      category: 'Data Protection',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      dueDate: new Date('2024-12-31'),
      audits: {
        create: [
          {
            conductedBy: admin.id,
            status: 'COMPLIANT',
            findings: 'All requirements met',
          },
        ],
      },
    },
  });

  // Create inventory location
  const location = await prisma.inventoryLocation.create({
    data: {
      name: 'Main Warehouse',
      address: '123 Storage St',
      organizationId: organization.id,
    },
  });

  // Create inventory items
  const item = await prisma.inventoryItem.create({
    data: {
      name: 'Laptop Computer',
      description: 'Standard business laptop',
      sku: 'LAP-001',
      category: 'Electronics',
      unitPrice: 999.99,
      reorderLevel: 10,
      locations: {
        create: [
          {
            locationId: location.id,
            quantity: 25,
          },
        ],
      },
    },
  });

  // Create client account
  await prisma.clientAccount.create({
    data: {
      name: 'Acme Corporation',
      email: 'contact@acme.com',
      company: 'Acme Corporation',
      organizationId: organization.id,
      status: 'ACTIVE',
      documents: {
        create: [
          {
            name: 'Service Agreement',
            fileUrl: '/documents/service-agreement.pdf',
            category: 'Contracts',
          },
        ],
      },
    },
  });

  // Create custom form
  await prisma.customForm.create({
    data: {
      name: 'Employee Feedback Form',
      description: 'Collect feedback from employees',
      fields: [
        { type: 'text', label: 'Name', required: true },
        { type: 'textarea', label: 'Feedback', required: true },
        { type: 'rating', label: 'Satisfaction', required: true },
      ],
      published: true,
    },
  });

  console.log('Seeding completed!');
  console.log('Super Admin: superadmin@example.com / admin123');
  console.log('Admin: admin@example.com / admin123');
  console.log('User: user@example.com / user123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

