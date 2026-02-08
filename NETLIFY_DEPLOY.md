# 🚀 Quick Netlify Deployment Guide

Your backend is live at: **https://ats-resume-score-rufw.onrender.com**

## ✅ What's Already Done:

1. ✅ Backend deployed on Render
2. ✅ Environment variables configured
3. ✅ `_redirects` file created in `public/` folder
4. ✅ `.env.production` updated with your Render URL
5. ✅ CORS configured for Netlify domains

## 📝 Deploy Frontend to Netlify (5 minutes):

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Go to Netlify**: https://app.netlify.com

2. **Click "Add new site"** → **"Import an existing project"**

3. **Connect GitHub**:
   - Authorize Netlify
   - Select your `ats_score_checker` repository

4. **Configure Build Settings**:
   ```
   Base directory:        (leave empty)
   Build command:         npm run build
   Publish directory:     dist
   ```

5. **Add Environment Variable**:
   - Click "Show advanced"
   - Click "New variable"
   - Key: `VITE_API_URL`
   - Value: `https://ats-resume-score-rufw.onrender.com`

6. **Click "Deploy site"**

7. **Wait 2-3 minutes** for deployment to complete

8. **Copy your Netlify URL** (e.g., `https://your-app.netlify.app`)

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI (if not installed)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build your project
npm run build

# Deploy
netlify deploy --prod

# Follow the prompts:
# - Create & configure new site: Yes
# - Publish directory: dist
```

## 🔄 Update Backend CORS (Important!)

After getting your Netlify URL:

1. Go to Render: https://dashboard.render.com
2. Select your service: **ats-resume-score-rufw**
3. Go to **"Environment"** tab
4. Find or add `FRONTEND_URL` variable:
   ```
   FRONTEND_URL=https://your-actual-netlify-url.netlify.app
   ```
5. Click **"Save Changes"**
6. Wait for automatic redeploy (~2 minutes)

## 🧪 Test Your Deployment

1. Visit your Netlify URL
2. Open browser DevTools (F12) → Console tab
3. Upload a test resume
4. Add a job description
5. Click "Analyze Match"
6. Verify results appear without errors

### Quick Health Check:
```bash
# Test backend
curl https://ats-resume-score-rufw.onrender.com/health

# Should return: {"status":"ok","timestamp":"..."}
```

## 📋 Your Deployment URLs

```
Backend (Render):  https://ats-resume-score-rufw.onrender.com
Frontend (Netlify): https://_____________________.netlify.app (fill after deploy)
Health Check:       https://ats-resume-score-rufw.onrender.com/health
```

## ⚠️ Troubleshooting

### CORS Error in Browser Console
- Make sure you updated `FRONTEND_URL` in Render
- Wait for Render to complete redeployment
- Clear browser cache and try again

### Cannot Connect to Backend
- Check if backend is sleeping (Render free tier sleeps after 15 min)
- Visit health endpoint to wake it: https://ats-resume-score-rufw.onrender.com/health
- Wait 30 seconds for cold start

### Build Fails on Netlify
- Make sure `VITE_API_URL` environment variable is set
- Check build logs for specific errors
- Try deploying again (sometimes first deploy fails)

## 🎉 Next Steps

After successful deployment:
- [ ] Test full application flow
- [ ] Share your app URL
- [ ] Consider custom domain (optional)
- [ ] Set up monitoring (optional)

Need help? Check [RENDER_NETLIFY_DEPLOYMENT.md](RENDER_NETLIFY_DEPLOYMENT.md) for detailed guide.
