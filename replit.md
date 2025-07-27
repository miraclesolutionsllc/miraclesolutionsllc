# Miracle Solutions LLC - Software Development Website

## Overview

This is a professional business website for Miracle Solutions LLC, a software development company offering custom software development, cloud migration services, and quality assurance testing. The application is built as a full-stack solution with a React frontend and Express.js backend, featuring a modern design with shadcn/ui components and PostgreSQL database integration via Drizzle ORM.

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
- **Database Integration**: Drizzle ORM with PostgreSQL
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: Hot reload with Vite integration

### Database Architecture
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle ORM for type-safe database operations
- **Migrations**: Drizzle Kit for schema management
- **Tables**: Users, contact inquiries, and service requests

## Key Components

### Pages and Routing
- Home page with hero, services, technology stack, and testimonials
- Individual service pages (custom software, cloud migration, quality assurance)
- About page with company information and values
- Portfolio page showcasing projects
- Contact page with form submission
- 404 not found page

### UI Components (shadcn/ui)
- Complete shadcn/ui component library implementation
- Consistent design system with custom color scheme
- Responsive navigation with mobile menu
- Form components with validation
- Toast notifications for user feedback

### Business Logic
- Contact form submission with email validation
- Service request form for lead generation
- Admin endpoints for viewing submissions
- SEO optimization with dynamic meta tags

## Data Flow

1. **Client Requests**: Frontend makes API calls using TanStack Query
2. **API Processing**: Express.js routes handle business logic and validation
3. **Database Operations**: Drizzle ORM executes type-safe database queries
4. **Response Handling**: Structured JSON responses with error handling
5. **State Updates**: TanStack Query manages cache invalidation and updates

### Storage Layer
- **Production**: PostgreSQL with Drizzle ORM
- **Development**: In-memory storage fallback for testing
- **Interface**: Abstract storage interface for flexibility

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL connection for serverless environments
- **drizzle-orm**: Type-safe database operations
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
- **eslint**: Code linting
- **prettier**: Code formatting

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React application to static assets
2. **Backend Build**: esbuild bundles Express.js server for production
3. **Database Setup**: Drizzle migrations ensure schema consistency

### Environment Configuration
- **Development**: Local development with Vite dev server and hot reload
- **Production**: Compiled static frontend served by Express.js backend
- **Database**: Environment-based connection strings (DATABASE_URL)

### Hosting Requirements
- Node.js runtime environment
- PostgreSQL database access
- Static file serving capability
- Environment variable support for configuration

### Scalability Considerations
- Stateless backend design for horizontal scaling
- Database connection pooling via Neon serverless
- CDN-ready static asset compilation
- Session store in PostgreSQL for multi-instance deployments