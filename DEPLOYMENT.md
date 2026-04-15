# RightsGuard - Deployment to Vercel

This guide will help you deploy your RightsGuard website to Vercel.

## Prerequisites

1. **GitHub Account** - Create one at https://github.com if you don't have it
2. **Vercel Account** - Sign up at https://vercel.com
3. **Git installed** on your local machine

## Step 1: Initialize Git Repository

```bash
cd /Users/shirshanand/AWARENESS
git init
git add .
git commit -m "Initial commit: RightsGuard website with Indian theme"
```

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `rightsguard` (or your preferred name)
3. Don't initialize with README, .gitignore, or license (we already have files)
4. Click "Create repository"

## Step 3: Push Code to GitHub

```bash
# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/rightsguard.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com and sign in (or create account)
2. Click "New Project"
3. Select "Import Git Repository"
4. Paste your GitHub repo URL: `https://github.com/YOUR_USERNAME/rightsguard`
5. Click "Continue"
6. Configure:
   - **Framework**: Select "Other" (since it's a static site)
   - **Root Directory**: `.` (leave as default)
   - **Build Command**: Leave empty (we don't need building)
   - **Output Directory**: `.`
7. Click "Deploy"
8. Wait for deployment to complete (~1-2 minutes)

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd /Users/shirshanand/AWARENESS
vercel
```

## Step 5: Custom Domain (Optional)

After deployment:

1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain (e.g., `rightsguard.in`, `legalaware.com`)
4. Follow Vercel's DNS setup instructions

## Environment Variables (If Needed)

If you add any backend features later:

1. Go to Vercel Project → Settings → Environment Variables
2. Add any required environment variables

## Automatic Deployments

After setup, every time you push to GitHub:

```bash
git add .
git commit -m "Your commit message"
git push
```

Vercel will automatically deploy the changes!

## Monitoring & Analytics

1. Visit your Vercel dashboard
2. Check:
   - **Analytics**: See visitor stats, performance metrics
   - **Logs**: Check deployment logs for any issues
   - **Settings**: Configure domain, environment, redirects

## Your Deployment Info

After deployment, you'll get:

- **Public URL**: `https://rightsguard.vercel.app` (or your custom domain)
- **Production** & **Preview** URLs for testing before production

## Troubleshooting

### Broken CSS/JS Links
- Make sure all asset paths are relative (e.g., `css/styles.css` not `/css/styles.css`)
- ✅ Your project already has this correct

### Pages Not Loading
- Check Vercel logs in the dashboard
- Ensure all HTML files are in the root directory
- ✅ Your structure is correct

### Custom Domain Not Working
- Wait 24-48 hours for DNS to propagate
- Verify DNS settings match Vercel's instructions

## Performance Tips

Your site is optimized with:
- ✅ Caching headers in vercel.json
- ✅ Security headers (X-Frame-Options, CSP)
- ✅ Clean URLs enabled
- ✅ Static asset optimization

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Vercel Support**: https://vercel.com/support
- **GitHub Docs**: https://docs.github.com

---

**After deployment, test your site:**
1. Visit your Vercel URL
2. Test all pages (Rights, Complaints, Cyber Help, etc.)
3. Test language switching
4. Check mobile responsiveness
5. Verify all links work

Good luck! 🚀🇮🇳
