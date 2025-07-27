# Static Website Deployment for Namecheap

## What You Need
- Just the frontend files (no database, no backend server)
- Contact form will use external service (Formspree or EmailJS)

## Quick Deployment Steps

### 1. Build Static Files
```bash
npm run build
```

### 2. Upload to Namecheap
- Upload only the `dist/` folder contents to your domain's public_html folder
- That's it! No server setup needed.

### 3. Contact Form Options

**Option A: Formspree (Recommended)**
- Sign up at formspree.io (free tier: 50 submissions/month)
- Get your form endpoint
- Update contact form to point to Formspree

**Option B: EmailJS**
- Sign up at emailjs.com (free tier: 200 emails/month)
- Send emails directly from browser
- No server required

## File Structure for Upload
```
public_html/
├── index.html
├── assets/
│   ├── css/
│   └── js/
└── (other static files)
```

## Cost: FREE
- No database hosting fees
- No server maintenance
- Just your regular Namecheap hosting