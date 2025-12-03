# Admin Dashboard Setup Guide

## Overview
The admin dashboard provides secure access to manage products, users, and site content. Built with NextAuth.js v5 and PostgreSQL.

## Prerequisites
- Vercel account (for deployment and database)
- PostgreSQL database (Vercel Postgres recommended)

## Setup Instructions

### 1. Create PostgreSQL Database

#### Option A: Vercel Postgres (Recommended)
1. Go to your Vercel project dashboard
2. Navigate to "Storage" tab
3. Create a new Postgres database
4. Vercel will automatically add the connection string to your environment variables

#### Option B: External PostgreSQL
1. Create a PostgreSQL database (Supabase, Railway, etc.)
2. Note down the connection URL

### 2. Configure Environment Variables

Add these variables to your `.env.local` file:

```bash
# NextAuth Configuration
AUTH_SECRET="your-random-secret-here"  # Generate with: openssl rand -base64 32
AUTH_URL="http://localhost:3000"       # Your app URL

# PostgreSQL (auto-added if using Vercel Postgres)
POSTGRES_URL="your-postgres-url"
POSTGRES_PRISMA_URL="your-postgres-prisma-url"
POSTGRES_URL_NON_POOLING="your-postgres-non-pooling-url"
```

### 3. Run Database Migration

Execute the SQL schema to create tables:

```bash
# If using Vercel Postgres
vercel postgres exec < db/schema.sql

# Or connect to your database and run:
psql your-database-url -f db/schema.sql
```

This creates:
- `users` table (with default admin user)
- `products` table
- Necessary indexes

### 4. Default Admin Credentials

```
Email: admin@creacionesdelmago.com
Password: admin123
```

**⚠️ IMPORTANT**: Change these credentials after first login!

## Features Implemented (MVP)

### Authentication
- ✅ Secure login with NextAuth.js v5
- ✅ Credential-based authentication
- ✅ Protected routes with middleware
- ✅ Role-based access control (admin role)
- ✅ Secure password hashing with bcrypt

### Admin Interface
- ✅ Responsive admin layout
- ✅ Navigation sidebar
- ✅ Dashboard overview
- ✅ User session management

### Products Management
- ✅ List all products
- ✅ View product details
- ✅ Create new products (API ready)
- ✅ Update products (API ready)
- ✅ Delete products
- ⏳ Product form UI (next step)

### Database Schema
- ✅ Users table with authentication
- ✅ Products table with full e-commerce fields
- ✅ Indexes for performance
- ✅ Timestamp tracking (created_at, updated_at)

## Project Structure

```
app/
├── admin/
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Admin layout with sidebar
│   │   ├── dashboard/page.tsx  # Dashboard homepage
│   │   └── products/page.tsx   # Products list
│   └── login/page.tsx          # Login page
├── api/
│   └── admin/
│       └── products/
│           ├── route.ts        # GET all, POST new
│           └── [id]/route.ts   # GET, PUT, DELETE by ID
auth.ts                         # NextAuth configuration
middleware.ts                   # Route protection
db/
└── schema.sql                  # Database schema
components/
└── admin/
    ├── admin-header.tsx        # Admin header with logout
    └── admin-sidebar.tsx       # Navigation sidebar
```

## API Routes

### Products
- `GET /api/admin/products` - List all products
- `POST /api/admin/products` - Create product
- `GET /api/admin/products/[id]` - Get single product
- `PUT /api/admin/products/[id]` - Update product
- `DELETE /api/admin/products/[id]` - Delete product

All routes require admin authentication.

## Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT-based sessions
- ✅ Protected API routes (admin role check)
- ✅ Middleware route protection
- ✅ Environment variable secrets
- ✅ No passwords in database commits

## Next Steps (Post-MVP)

1. **Product Form**: Complete create/edit product form UI
2. **Image Upload**: Implement product image upload
3. **Categories**: Add category management
4. **Users Management**: Admin user creation/management
5. **Banners**: Homepage banner management
6. **Services**: Service offerings management
7. **Analytics**: Dashboard stats and reports
8. **Audit Log**: Track admin actions

## Troubleshooting

### "Unauthorized" errors
- Ensure you're logged in
- Check that user role is "admin"
- Verify AUTH_SECRET is set

### Database connection errors
- Verify POSTGRES_URL is correct
- Check database is accessible
- Ensure migrations ran successfully

### Build errors
- Run `yarn type-check` to find type errors
- Ensure all dependencies installed: `yarn install`
- Check Next.js version compatibility

## Development Commands

```bash
# Start development server
yarn dev

# Type check
yarn type-check

# Build for production
yarn build

# Run linter
yarn lint
```

## Production Deployment

1. Push code to GitHub
2. Connect to Vercel (auto-deploys)
3. Add environment variables in Vercel dashboard
4. Run database migration in production
5. Test admin login

## Support

For issues or questions:
- Check this documentation
- Review error logs in browser console
- Verify environment variables are set correctly
