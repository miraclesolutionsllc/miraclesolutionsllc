# Deployment Guide for Namecheap Hosting

## Prerequisites
- Namecheap hosting account with Node.js support
- PostgreSQL database (can be set up through Namecheap or external provider like Neon)
- Domain configured to point to your hosting

## Step 1: Build for Production
```bash
npm run build
```

## Step 2: Upload Files
Upload these files/folders to your hosting root directory:
- `dist/` (built frontend files)
- `server/` (backend code)
- `shared/` (shared schema)
- `package.json`
- `package-lock.json`
- `drizzle.config.ts`

## Step 3: Environment Variables
Set these environment variables in your hosting control panel:
- `NODE_ENV=production`
- `DATABASE_URL=your_postgresql_connection_string`
- `PORT=3000` (or whatever port Namecheap assigns)

## Step 4: Install Dependencies
SSH into your hosting and run:
```bash
npm install --production
```

## Step 5: Database Setup
```bash
npx drizzle-kit push:pg
```

## Step 6: Start Application
Create a startup script or use process manager:
```bash
node server/index.js
```

## Alternative: Static Hosting (if no Node.js support)
If your Namecheap plan doesn't support Node.js:
1. Use the `dist/` folder only (static files)
2. Set up a separate database service (Neon, Supabase, etc.)
3. Update API calls to point to external backend service

## Troubleshooting
- Ensure Node.js version compatibility (18+)
- Check file permissions (755 for directories, 644 for files)
- Verify database connection string format
- Monitor error logs in hosting control panel