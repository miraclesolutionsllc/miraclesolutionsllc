# Running Miracle Solutions Website Locally on Windows

## Prerequisites
1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Choose "LTS" version (recommended)
   - Install with default settings

2. **Git** (optional, for downloading)
   - Download from: https://git-scm.com/
   - Or use the zip file you already have

## Setup Steps

### Method 1: Using Your Downloaded Files
1. **Extract the zip file** you downloaded (`miracle-solutions-website.zip`)
2. **Open Command Prompt or PowerShell**
   - Press `Windows + R`, type `cmd`, press Enter
   - Or search "Command Prompt" in Start menu

3. **Navigate to your project folder**
   ```cmd
   cd C:\path\to\your\extracted\folder
   ```

4. **Install dependencies**
   ```cmd
   npm install
   ```

5. **Start the development server** (choose one method):

   **Method A: Using batch file (easiest)**
   ```cmd
   start-dev.bat
   ```

   **Method B: Using PowerShell**
   ```powershell
   ./start-dev.ps1
   ```

   **Method C: Manual environment setup**
   ```cmd
   set NODE_ENV=development
   npx tsx server/index.ts
   ```

6. **Open your browser**
   - Go to: http://localhost:5000
   - Your website will be running!

### Method 2: Static Files Only (Simpler)
If you just want to see the website without the development environment:

1. **Extract the static build** (`namecheap-static-website.zip`)
2. **Open the `index.html` file** in any web browser
   - Double-click the file, or
   - Right-click → "Open with" → Choose your browser

## Troubleshooting

### If you get "npm not recognized":
- Node.js isn't installed properly
- Restart Command Prompt after installing Node.js
- Check installation: `node --version` and `npm --version`

### If port 5000 is busy:
- The website will automatically use a different port
- Check the terminal output for the actual port number

### Contact form won't work locally:
- This is normal - it needs Formspree setup
- Rest of the website will work perfectly

## File Structure
```
miracle-solutions-website/
├── client/              (Frontend React app)
├── server/              (Backend - only for development)
├── shared/              (Shared code)
├── package.json         (Dependencies)
└── README files
```

## Development vs Production
- **Development** (`npm run dev`): Full React app with hot reload
- **Production** (`namecheap-static-website.zip`): Just the built static files

For testing locally, use the development method - it's more interactive and shows changes instantly!