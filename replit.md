# Miracle Solutions LLC - Software Development Website

## Overview

This is a professional business website for Miracle Solutions LLC, a software development company offering custom software development, cloud migration services, and quality assurance testing. The application is built as a full-stack solution with a React frontend and Express.js backend, featuring a modern design with shadcn/ui components. All form submissions are sent via email (no database required).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite for development and production builds
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **API Style**: RESTful API endpoints
- **Email**: Nodemailer with sendmail transport
- **Development**: Hot reload with Vite integration

## Key Components

### Pages and Routing
- Home page with hero, services, technology stack, and testimonials
- Individual service pages (custom software, cloud migration, quality assurance)
- About page with company information and values
- Portfolio page showcasing projects
- Careers page with job search, filtering, and application submission
- Contact page with form submission
- 404 not found page

### UI Components (shadcn/ui)
- Complete shadcn/ui component library implementation
- Consistent design system with custom color scheme
- Responsive navigation with mobile menu
- Form components with validation
- Toast notifications for user feedback

### Business Logic
- Contact form submission via email
- Service request form via email
- Job search with client-side filtering
- Job application with resume upload (sent via email)
- SEO optimization with dynamic meta tags

## Data Flow

1. **Client Requests**: Frontend makes API calls using TanStack Query
2. **API Processing**: Express.js routes handle business logic and validation
3. **Email Delivery**: Nodemailer sends form submissions via sendmail
4. **Response Handling**: Structured JSON responses with error handling
5. **State Updates**: TanStack Query manages cache invalidation and updates

### Email Configuration
- **Transport**: Sendmail (works like PHP mail() - no SMTP config needed)
- **Contact Forms**: Sent to info@miraclesolutionsllc.com
- **Service Requests**: Sent to info@miraclesolutionsllc.com
- **Job Applications**: Sent to jobs@miraclesolutionsllc.com (with resume attachment)
- **IP Tracking**: All emails include submitter's IP address

### Static Job Data
- Job listings stored in `client/src/data/jobs/` as TypeScript files
- Server-side job data in `server/jobs-data.ts` for API validation
- Client-side search and filtering functionality

## External Dependencies

### Core Technologies
- **nodemailer**: Email sending via sendmail transport
- **@tanstack/react-query**: Server state management
- **react-hook-form**: Form handling and validation
- **zod**: Schema validation

### UI and Styling
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking

## Replit Environment Setup

### Development Configuration
- **Port**: Application runs on port 5000 (both frontend and backend)
- **Host**: Configured to bind to 0.0.0.0 for Replit proxy compatibility
- **Vite Settings**: `allowedHosts: true` to support Replit's iframe proxy
- **Workflow**: "Start application" runs `npm run dev` on port 5000

### Recent Changes (December 12, 2025)
- Removed database entirely - all form submissions now sent via email only
- Simplified careers section to use static job data
- Added 2 job postings: C++ Developer/Software Developer and Mobile Developer
- Job data stored in client/src/data/jobs/ directory as TypeScript files
- Client-side search functionality for job listings
- All emails include submitter IP address
- Uses sendmail transport (works like PHP mail() - no SMTP config needed)
- Email only works on production server (Namecheap), not on Replit

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React application to static assets
2. **Backend Build**: esbuild bundles Express.js server for production

### Environment Configuration
- **Development**: Replit environment with Vite dev server and hot reload
- **Production**: Compiled static frontend served by Express.js backend

### Replit Deployment Settings
- **Deployment Target**: Autoscale (for stateless web applications)
- **Build Command**: `npm run build`
- **Run Command**: `node dist/index.js`
- **Port**: 5000 (automatically exposed by Replit)

### Scalability Considerations
- Stateless backend design for horizontal scaling
- CDN-ready static asset compilation
- No database dependencies - fully stateless
