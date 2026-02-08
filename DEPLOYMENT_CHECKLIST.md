# 🚀 Deployment Checklist

## Pre-Deployment

- [ ] All code committed to Git
- [ ] Code pushed to GitHub
- [ ] `.env` files are in `.gitignore`
- [ ] Gemini API key ready
- [ ] Tested locally

## Backend Deployment (Render)

- [ ] Created Render account
- [ ] Created new Web Service
- [ ] Connected GitHub repository
- [ ] Set build command: `cd server && npm install`
- [ ] Set start command: `cd server && npm start`
- [ ] Added environment variables:
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=5000`
  - [ ] `GEMINI_API_KEY=your_key`
  - [ ] `GEMINI_MODEL=gemini-2.0-flash-exp`
  - [ ] `FRONTEND_URL=placeholder` (update later)
- [ ] Deployed successfully
- [ ] Copied backend URL
- [ ] Tested health endpoint: `/health`

## Frontend Deployment (Netlify)

- [ ] Created Netlify account
- [ ] Created new site from GitHub
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `dist`
- [ ] Added environment variable:
  - [ ] `VITE_API_URL=your_render_backend_url`
- [ ] Deployed successfully
- [ ] Copied frontend URL

## Post-Deployment

- [ ] Updated `FRONTEND_URL` in Render with actual Netlify URL
- [ ] Waited for Render redeployment
- [ ] Tested full application flow:
  - [ ] Upload resume
  - [ ] Analyze job description
  - [ ] View results
- [ ] Checked browser console for errors
- [ ] Verified backend logs in Render
- [ ] Verified frontend deploy logs in Netlify

## Optional

- [ ] Set up custom domain on Netlify
- [ ] Set up custom domain on Render
- [ ] Configure monitoring
- [ ] Set up deployment notifications
- [ ] Document your deployment URLs

## Your Deployment URLs

```
Backend URL: https://_____________________.onrender.com
Frontend URL: https://_____________________.netlify.app
Health Check: https://_____________________.onrender.com/health
```

## Need Help?

See [RENDER_NETLIFY_DEPLOYMENT.md](RENDER_NETLIFY_DEPLOYMENT.md) for detailed instructions.
