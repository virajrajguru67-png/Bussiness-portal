# Business Management Platform - Operation Guide

## Quick Start Guide

### Prerequisites Check
- ✅ Node.js 20.19+ installed
- ✅ PostgreSQL database running
- ✅ Environment variables configured

### Step 1: Database Setup

1. **Create PostgreSQL Database**
   ```sql
   CREATE DATABASE business_platform;
   ```

2. **Configure Backend Environment**
   
   Create `backend/.env` file:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/business_platform?schema=public"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   PORT=4000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

3. **Run Database Migrations**
   ```bash
   cd backend
   npx prisma generate
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```

### Step 2: Configure Frontend

Create `frontend/.env.local` file:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-change-this-in-production
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Step 3: Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 4: Access the Platform

1. Open browser: http://localhost:3000
2. Login with default credentials:
   - **Super Admin**: `superadmin@example.com` / `admin123`
   - **Admin**: `admin@example.com` / `admin123`
   - **User**: `user@example.com` / `user123`

---

## Platform Navigation

### Dashboard Overview
- **URL**: http://localhost:3000/dashboard
- **Features**: 
  - Quick stats overview
  - Recent activity
  - Upcoming deadlines
  - Quick action buttons

### Module Access

All modules are accessible from the sidebar menu:

#### 1. Employee Onboarding
- **URL**: `/onboarding`
- **Features**:
  - Create onboarding workflows
  - Add tasks to workflows
  - Track employee progress
  - Upload documents
- **Operations**:
  - Click "Create Workflow" to add new onboarding process
  - Click on workflow card to view details
  - Start onboarding for employees
  - Mark tasks as complete

#### 2. Projects
- **URL**: `/projects`
- **Features**:
  - Create and manage projects
  - Add tasks and milestones
  - Assign team members
  - Track project status
- **Operations**:
  - Click "New Project" to create project
  - View project details
  - Add tasks and milestones
  - Update project status

#### 3. Support Tickets
- **URL**: `/support`
- **Features**:
  - Create support tickets
  - Assign agents
  - Track ticket status
  - Add conversations and notes
  - Knowledge base articles
- **Operations**:
  - Click "New Ticket" to create ticket
  - View ticket details
  - Add conversations
  - Update ticket status/priority
  - Assign to agents

#### 4. Analytics
- **URL**: `/analytics`
- **Features**:
  - View key metrics
  - Create custom dashboards
  - Generate reports
  - Export data
- **Operations**:
  - View dashboard widgets
  - Create custom reports
  - Filter data by date range
  - Export reports (PDF/CSV)

#### 5. Vendors
- **URL**: `/vendors`
- **Features**:
  - Manage vendor profiles
  - Track contracts
  - Monitor performance
  - Create purchase orders
- **Operations**:
  - Click "Add Vendor" to add new vendor
  - View vendor details
  - Add contracts
  - Create purchase orders
  - Rate vendor performance

#### 6. Compliance
- **URL**: `/compliance`
- **Features**:
  - Track compliance requirements
  - Schedule audits
  - Attach documents
  - Set reminders
- **Operations**:
  - Create compliance requirements
  - Schedule audits
  - Upload compliance documents
  - Track compliance status

#### 7. Employee Scheduling
- **URL**: `/scheduling`
- **Features**:
  - Create schedules
  - Assign shifts
  - Manage time-off requests
  - Calendar view
- **Operations**:
  - Create new schedule
  - Add shifts to schedule
  - Request time off
  - Approve/reject time-off requests

#### 8. Inventory
- **URL**: `/inventory`
- **Features**:
  - Manage inventory items
  - Track stock levels
  - Multi-location support
  - Stock transactions
  - Low stock alerts
- **Operations**:
  - Add inventory items
  - Create locations
  - Record stock transactions (IN/OUT)
  - View stock levels by location
  - Set reorder levels

#### 9. Client Portal
- **URL**: `/client-portal`
- **Features**:
  - Manage client accounts
  - Share documents
  - Service requests
  - Billing and invoices
- **Operations**:
  - Add client accounts
  - Upload client documents
  - Create service requests
  - Generate invoices
  - Track payments

#### 10. Tools Builder
- **URL**: `/tools-builder`
- **Features**:
  - Create custom forms
  - Build workflows
  - Design dashboards
- **Operations**:
  - Create custom forms
  - Design form fields
  - Build workflows
  - View form submissions

---

## User Roles & Permissions

### Super Admin
- ✅ Full system access
- ✅ User management (create/edit/delete all users)
- ✅ Organization management
- ✅ System settings
- ✅ All module access with full permissions

### Admin
- ✅ Manage users within organization
- ✅ Full access to all modules
- ✅ Can assign permissions
- ✅ View analytics and reports
- ✅ Manage organization settings

### User
- ✅ Limited access based on assigned permissions
- ✅ View assigned projects, tickets, etc.
- ✅ Create requests (time-off, support tickets)
- ✅ View personal dashboard
- ✅ Access to client portal (if applicable)

---

## Common Operations

### Creating a New Project
1. Navigate to **Projects** from sidebar
2. Click **"New Project"** button
3. Fill in project details:
   - Name
   - Description
   - Start/End dates
   - Status
4. Add team members
5. Create tasks and milestones
6. Save project

### Creating a Support Ticket
1. Navigate to **Support** from sidebar
2. Click **"New Ticket"** button
3. Fill in ticket details:
   - Title
   - Description
   - Priority (Low/Medium/High/Urgent)
   - Category
   - Customer information
4. Assign to agent (optional)
5. Save ticket

### Managing Inventory
1. Navigate to **Inventory** from sidebar
2. Add inventory items with:
   - Name, SKU, Category
   - Unit price
   - Reorder level
3. Create locations
4. Record transactions:
   - Stock IN (receiving)
   - Stock OUT (sales/usage)
   - Adjustments
   - Transfers between locations

### Employee Onboarding
1. Navigate to **Onboarding** from sidebar
2. Create workflow:
   - Name and description
   - Add tasks in order
3. Start onboarding for employee
4. Track progress as tasks are completed
5. Upload required documents

---

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PATCH /api/projects/:id` - Update project
- `POST /api/projects/:id/tasks` - Add task
- `POST /api/projects/:id/milestones` - Add milestone

### Support
- `GET /api/support/tickets` - Get all tickets
- `POST /api/support/tickets` - Create ticket
- `GET /api/support/tickets/:id` - Get ticket details
- `PATCH /api/support/tickets/:id` - Update ticket
- `POST /api/support/tickets/:id/conversations` - Add conversation
- `GET /api/support/knowledge-base` - Get articles

### Onboarding
- `GET /api/onboarding/workflows` - Get workflows
- `POST /api/onboarding/workflows` - Create workflow
- `POST /api/onboarding/tasks` - Add task
- `POST /api/onboarding/workflows/:id/start` - Start onboarding

### And many more... (See backend controllers for complete list)

---

## Troubleshooting

### Backend Won't Start
1. Check if PostgreSQL is running
2. Verify DATABASE_URL in `.env` is correct
3. Run `npx prisma generate` to regenerate Prisma client
4. Check if port 4000 is available

### Frontend Won't Start
1. Check if port 3000 is available
2. Verify `.env.local` file exists
3. Run `npm install` to ensure dependencies are installed
4. Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

### Database Connection Issues
1. Verify PostgreSQL is running: `pg_isready`
2. Check database credentials in `.env`
3. Ensure database exists: `psql -l`
4. Run migrations: `npx prisma migrate dev`

### Authentication Issues
1. Verify JWT_SECRET is set in backend `.env`
2. Verify NEXTAUTH_SECRET is set in frontend `.env.local`
3. Check if API_URL matches backend port
4. Clear browser cookies and try again

### API Errors
1. Check backend is running on port 4000
2. Verify CORS_ORIGIN matches frontend URL
3. Check browser console for errors
4. Verify authentication token is being sent

---

## Development Commands

### Backend
```bash
cd backend
npm run start:dev      # Start development server with hot reload
npm run build          # Build for production
npm run start:prod     # Start production server
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate # Run migrations
npm run prisma:seed    # Seed database
```

### Frontend
```bash
cd frontend
npm run dev            # Start development server
npm run build          # Build for production
npm run start          # Start production server
npm run lint           # Run linter
```

---

## Responsive Design

The platform is fully responsive:

- **Mobile (< 768px)**: 
  - Collapsible sidebar
  - Stacked layouts
  - Touch-optimized buttons
  - Card-based views

- **Tablet (768px - 1024px)**:
  - Toggleable sidebar
  - 2-column grids
  - Full table views with scroll

- **Desktop (1024px - 1536px)**:
  - Full sidebar visible
  - 3-4 column grids
  - Full feature set

- **Large Monitors (> 1536px)**:
  - Expanded layouts
  - More columns
  - Larger visualizations

---

## Security Notes

1. **Change Default Passwords**: Update default user passwords in production
2. **Environment Variables**: Never commit `.env` files to version control
3. **JWT Secret**: Use strong, random secrets in production
4. **HTTPS**: Use HTTPS in production environments
5. **Database**: Use strong database passwords
6. **CORS**: Configure CORS properly for production domains

---

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review error logs in console
3. Verify all environment variables are set
4. Ensure database is properly configured

---

## Next Steps

After setup:
1. ✅ Login with default credentials
2. ✅ Explore all 10 modules
3. ✅ Create sample data
4. ✅ Customize for your needs
5. ✅ Add more features as required

Enjoy using the Business Management Platform! 🚀




