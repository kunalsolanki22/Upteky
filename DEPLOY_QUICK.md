# 🚀 Quick Deployment Guide

Deploy your Feedback Dashboard in 3 simple steps!

## 📋 Prerequisites

- GitHub account
- [Render account](https://render.com) (free) - for backend
- [Vercel account](https://vercel.com) (free) - for frontend

---

## Step 1: Push to GitHub

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Feedback Dashboard"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend (Render)

### Option A: Using Render Dashboard

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `feedback-api`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
5. Click **"Create Web Service"**
6. Wait for deployment (~2-3 minutes)
7. **Copy your backend URL** (e.g., `https://feedback-api.onrender.com`)

### Option B: Using render.yaml (Auto-config)

If you have `render.yaml` in your repo, Render will auto-detect it!

---

## Step 3: Deploy Frontend (Vercel)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `build` (auto-detected)
5. **Add Environment Variable**:
   - **Key**: `REACT_APP_API_URL`
   - **Value**: Your Render backend URL (from Step 2)
     - Example: `https://feedback-api.onrender.com`
6. Click **"Deploy"**
7. Wait for deployment (~2-3 minutes)
8. **Your app is live!** 🎉

---

## ✅ Test Your Deployment

1. Visit your Vercel URL (e.g., `https://your-project.vercel.app`)
2. Submit a test feedback
3. Check if it appears in the table
4. Verify analytics update

---

## 🔧 Troubleshooting

### CORS Errors?

Update `backend/server.js` CORS settings:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-frontend.vercel.app'  // Add your Vercel URL
  ],
  credentials: true
}));
```

Then redeploy the backend.

### Backend Not Starting?

- Check Render logs in the dashboard
- Verify `PORT` environment variable (Render sets this automatically)
- Ensure `npm install` completes successfully

### Frontend Can't Connect to Backend?

- Verify `REACT_APP_API_URL` is set correctly in Vercel
- Check backend URL is accessible: `https://your-backend.onrender.com/health`
- Should return: `{"status":"ok"}`

---

## 📝 Quick Commands

```bash
# Test backend locally
cd backend
npm install
npm start
# Backend runs on http://localhost:3001

# Test frontend locally
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

---

## 🎯 Your URLs

After deployment, you'll have:

- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://feedback-api.onrender.com`
- **Health Check**: `https://feedback-api.onrender.com/health`

---

## 💡 Pro Tips

1. **Auto-deployments**: Both Render and Vercel auto-deploy on git push
2. **Environment Variables**: Update in dashboard, no code changes needed
3. **Custom Domains**: Add your own domain in Vercel/Render settings
4. **Monitoring**: Check logs in both dashboards for debugging

---

## 🆘 Need Help?

- **Render Docs**: https://render.com/docs
- **Vercel Docs**: https://vercel.com/docs
- Check the full `DEPLOYMENT.md` for detailed instructions

---

**That's it! Your neon cyberpunk feedback dashboard is now live! 🎨✨**

