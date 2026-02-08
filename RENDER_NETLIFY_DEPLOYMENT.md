# Production Deployment Guide

This guide covers deploying the ATS Score Checker application with:
- **Frontend**: Netlify
- **Backend**: Render

## Prerequisites

- GitHub account (recommended for automatic deployments)
- Netlify account (https://netlify.com)
- Render account (https://render.com)
- Google Gemini API key (https://makersuite.google.com/app/apikey)

---

## Part 1: Backend Deployment on Render

### Step 1: Prepare Your Repository

1. Make sure all your code is committed to Git
2. Push your code to GitHub (if not already done):
   ```bash
   git add .
   git commit -m "Prepare for production deployment"
   git push origin main
   ```

### Step 2: Create New Web Service on Render

1. Go to https://dashboard.render.com
2. Click **"New +"** button → Select **"Web Service"**
3. Connect your GitHub repository:
   - Click **"Connect account"** if not connected
   - Find and select your `ats_score_checker` repository
   - Click **"Connect"**

### Step 3: Configure Web Service

Fill in the following settings:

#### Basic Settings:
- **Name**: `ats-score-checker-api` (or your preferred name)
- **Region**: Choose closest to your users (e.g., Oregon, Frankfurt)
- **Branch**: `main` (or your default branch)
- **Root Directory**: Leave empty (since server is in a subdirectory, we'll handle this in build command)

#### Build Settings:
- **Runtime**: `Node`
- **Build Command**: 
  ```bash
  cd server && npm install
  ```
- **Start Command**: 
  ```bash
  cd server && npm start
  ```

#### Instance Type:
- **Free** (for testing) or **Starter** (for production with better performance)

### Step 4: Configure Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add:

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | Required |
| `PORT` | `5000` | Render will override this automatically |
| `GEMINI_API_KEY` | `your_api_key_here` | Get from Google AI Studio |
| `GEMINI_MODEL` | `gemini-2.0-flash-exp` | Or your preferred model |
| `FRONTEND_URL` | `https://your-app.netlify.app` | Add after deploying frontend (Step 5) |

**Important Notes:**
- You can initially set `FRONTEND_URL` to a placeholder and update it later
- Keep your `GEMINI_API_KEY` secure and never commit it to Git

### Step 5: Deploy Backend

1. Click **"Create Web Service"**
2. Wait for the deployment to complete (5-10 minutes)
3. Once deployed, you'll see your backend URL: `https://your-app-name.onrender.com`
4. Test the health endpoint: `https://your-app-name.onrender.com/health`
5. **Copy this URL** - you'll need it for frontend configuration

### Step 6: Update Frontend URL (Important!)

After deploying the frontend (see Part 2), return to Render:
1. Go to your service → **"Environment"**
2. Update `FRONTEND_URL` to your actual Netlify URL
3. Click **"Save Changes"** (This will trigger a redeploy)

---

## Part 2: Frontend Deployment on Netlify

### Step 1: Create Production Environment File

1. Create a `.env.production` file in the root directory:
   ```
   VITE_API_URL=https://your-app-name.onrender.com
   ```
   Replace with your actual Render backend URL from Part 1, Step 5

2. **Do NOT commit this file** to Git if it contains sensitive info
   - For Netlify, we'll set this as an environment variable instead

### Step 2: Deploy to Netlify

#### Option A: Deploy via GitHub (Recommended)

1. Go to https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify and select your repository
5. Configure build settings:
   - **Base directory**: Leave empty (or `.` for root)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Add environment variables"**:
   - Key: `VITE_API_URL`
   - Value: `https://your-app-name.onrender.com` (your Render backend URL)
7. Click **"Deploy site"**

#### Option B: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build your project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

4. Follow the prompts to authenticate and configure

### Step 3: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Follow the instructions to configure DNS

### Step 4: Test Your Deployment

1. Visit your Netlify URL (e.g., `https://your-app.netlify.app`)
2. Try uploading a resume and analyzing it
3. Check browser console for any errors

### Step 5: Update Backend CORS (Important!)

Now that you have your Netlify URL:
1. Go back to Render dashboard
2. Navigate to your web service → **"Environment"**
3. Update `FRONTEND_URL` with your actual Netlify URL
4. Save and wait for redeployment

---

## Part 3: Verification & Testing

### Health Check
```bash
curl https://your-app-name.onrender.com/health
```
Should return: `{"status":"ok","timestamp":"..."}`

### Test Resume Upload
1. Open your Netlify frontend URL
2. Upload a test resume
3. Paste a job description
4. Click "Analyze Match"
5. Verify the score and analysis appear correctly

### Check Logs
- **Render**: Dashboard → Your Service → "Logs" tab
- **Netlify**: Dashboard → Your Site → "Deploys" → Click on a deploy → "Deploy log"

---

## Part 4: Continuous Deployment

Both Netlify and Render support automatic deployments:

- **Automatic**: Every push to your main branch triggers a redeploy
- **Manual**: Use "Trigger deploy" in dashboards

To disable auto-deploy:
- **Netlify**: Site settings → Build & deploy → Build settings → "Stop builds"
- **Render**: Service settings → "Auto-Deploy" → Disable

---

## Troubleshooting

### Backend Issues

**Problem**: 500 Internal Server Error
- **Check**: Render logs for errors
- **Verify**: All environment variables are set correctly
- **Test**: API endpoints directly using curl or Postman

**Problem**: CORS errors
- **Check**: `FRONTEND_URL` matches your Netlify domain
- **Verify**: CORS configuration in `server/app.js` includes Netlify domains
- **Note**: Wait for Render redeploy after updating environment variables

### Frontend Issues

**Problem**: Cannot connect to backend
- **Check**: `VITE_API_URL` in Netlify environment variables
- **Verify**: Backend is running and accessible
- **Test**: Open browser dev tools → Network tab

**Problem**: Build fails on Netlify
- **Check**: Node version compatibility
- **Verify**: All dependencies in `package.json`
- **Try**: Clear cache and retry deploy

### API Rate Limits
- Gemini API has rate limits on free tier
- Consider upgrading to paid tier for production use
- Implement request queuing if needed

---

## Cost Estimates

### Free Tier Limits:
- **Render Free**: 
  - 750 hours/month
  - Sleeps after 15 min inactivity
  - Slower cold starts
  
- **Netlify Free**:
  - 100 GB bandwidth/month
  - 300 build minutes/month
  - Unlimited sites

### Recommended for Production:
- **Render Starter**: $7/month (always on, better performance)
- **Netlify Pro**: $19/month (more bandwidth, faster builds)

---

## Security Best Practices

1. **Never commit sensitive data**:
   - Use `.gitignore` for `.env` files
   - Set secrets via dashboard environment variables

2. **Use HTTPS only**:
   - Both Netlify and Render provide free SSL certificates

3. **Implement rate limiting**:
   - Already configured in `server/app.js`
   - Adjust limits based on your needs

4. **Monitor your API usage**:
   - Check Gemini API dashboard regularly
   - Set up billing alerts

5. **Regular updates**:
   - Keep dependencies updated
   - Monitor security advisories

---

## Monitoring & Maintenance

### Set Up Monitoring:
1. **Render**: Built-in metrics in dashboard
2. **Netlify**: Analytics available in dashboard
3. **External**: Consider UptimeRobot or similar for uptime monitoring

### Regular Tasks:
- Check error logs weekly
- Update dependencies monthly
- Review API usage and costs
- Backup database if added later

---

## Quick Reference

### Important URLs After Deployment:
- **Backend API**: `https://your-app-name.onrender.com`
- **Backend Health**: `https://your-app-name.onrender.com/health`
- **Frontend**: `https://your-app-name.netlify.app`
- **Render Dashboard**: https://dashboard.render.com
- **Netlify Dashboard**: https://app.netlify.com

### Support:
- **Render Docs**: https://render.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Gemini API**: https://ai.google.dev/docs

---

## What's Next?

After successful deployment, consider:
1. Setting up custom domain names
2. Adding monitoring and alerting
3. Implementing analytics
4. Setting up CI/CD pipelines
5. Adding database for storing results
6. Implementing user authentication
7. Adding email notifications

Good luck with your deployment! 🚀
