# Business Management Platform

A comprehensive all-in-one business management platform with 10 integrated modules, role-based access control, and fully responsive design.

## Features

### 10 Integrated Modules

1. **Employee Onboarding** - Workflows, documents, tasks, progress tracking
2. **Project Management** - Projects, tasks, milestones, team assignments
3. **Customer Support** - Tickets, conversations, knowledge base, agent assignment
4. **Analytics Dashboard** - Customizable widgets, charts, reports, export functionality
5. **Vendor Management** - Vendor profiles, contracts, performance tracking, purchase orders
6. **Compliance Management** - Requirement tracking, audit logs, document attachments, reminders
7. **Employee Scheduling** - Shifts, availability, time-off requests, calendar view
8. **Inventory Management** - Items, stock levels, transactions, multi-location, alerts
9. **Client Portal** - Client accounts, document sharing, service requests, billing
10. **Internal Tools Builder** - Custom form builder, workflow designer, dashboard builder

### Role-Based Access Control

- **Super Admin** - Full system access, user management, organization management
- **Admin** - Manage users within organization, full module access
- **User** - Limited access based on assigned permissions

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- Touch-optimized for mobile devices
- Adaptive layouts for tablets, desktops, and large monitors

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- NextAuth.js (v5)
- React Hook Form + Zod
- Recharts
- Lucide React

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Passport.js
- Socket.io (for real-time features)

## Getting Started

### Prerequisites

- Node.js 20.19+ (or 22.12+, 24.0+)
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd business-platform
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/business_platform?schema=public"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   PORT=4000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   cd backend
   npx prisma generate
   npx prisma migrate dev
   npm run prisma:seed
   ```

5. **Set up the frontend**
   ```bash
   cd frontend
   npm install
   ```

6. **Configure frontend environment variables**
   
   Create a `.env.local` file in the `frontend` directory:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret-change-this-in-production
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run start:dev
   ```
   The backend will run on http://localhost:4000

2. **Start the frontend server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on http://localhost:3000

### Default Login Credentials

After seeding the database, you can login with:

- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## Project Structure

```
business-platform/
├── frontend/              # Next.js application
│   ├── app/              # App router pages
│   │   ├── (auth)/       # Authentication routes
│   │   ├── (dashboard)/  # Protected dashboard routes
│   │   └── api/          # API routes
│   ├── components/       # React components
│   ├── lib/              # Utilities and API client
│   └── types/            # TypeScript types
│
├── backend/              # NestJS application
│   ├── src/
│   │   ├── auth/         # Authentication module
│   │   ├── onboarding/   # Onboarding module
│   │   ├── projects/     # Projects module
│   │   ├── support/      # Support module
│   │   ├── analytics/    # Analytics module
│   │   ├── vendors/      # Vendors module
│   │   ├── compliance/   # Compliance module
│   │   ├── scheduling/   # Scheduling module
│   │   ├── inventory/   # Inventory module
│   │   ├── client-portal/# Client portal module
│   │   ├── tools-builder/# Tools builder module
│   │   └── common/       # Shared utilities
│   └── prisma/
│       ├── schema.prisma # Database schema
│       └── seed.ts       # Seed data
│
└── README.md
```

## API Endpoints

All API endpoints are prefixed with `/api`. Examples:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile
- `GET /api/projects` - Get all projects
- `GET /api/support/tickets` - Get all support tickets
- And many more...

## Development

### Backend Commands

```bash
cd backend
npm run start:dev      # Start development server
npm run build          # Build for production
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate # Run database migrations
npm run prisma:seed    # Seed database with sample data
```

### Frontend Commands

```bash
cd frontend
npm run dev            # Start development server
npm run build          # Build for production
npm run start          # Start production server
```

## Database Schema

The application uses Prisma ORM with PostgreSQL. The schema includes:

- User management with roles
- Organization management
- All 10 module-specific models
- Relationships and constraints

See `backend/prisma/schema.prisma` for the complete schema.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on the repository.




