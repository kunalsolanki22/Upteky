# Deployment Guide

This guide will help you deploy the Feedback Dashboard application to production.

## Prerequisites

- GitHub account
- Render account (for backend) - [Sign up here](https://render.com)
- Vercel account (for frontend) - [Sign up here](https://vercel.com)

## Step 1: Push Code to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend to Render

1. Go to [Render Dashboard](https://dashboard.render.com)

2. Click "New +" → "Web Service"

3. Connect your GitHub repository

4. Configure the service:
   - **Name**: `feedback-api` (or your preferred name)
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free tier is fine for testing

5. Add Environment Variables (if needed):
   - `NODE_ENV`: `production`
   - `PORT`: Render will provide this automatically

6. Click "Create Web Service"

7. Wait for deployment to complete. Note your service URL (e.g., `https://feedback-api.onrender.com`)

## Step 3: Deploy Frontend to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)

2. Click "Add New..." → "Project"

3. Import your GitHub repository

4. Configure the project:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

5. Add Environment Variable:
   - **Key**: `REACT_APP_API_URL`
   - **Value**: Your Render backend URL (e.g., `https://feedback-api.onrender.com`)

6. Click "Deploy"

7. Wait for deployment to complete. Your frontend will be live at a URL like `https://your-project.vercel.app`

## Step 4: Update CORS (if needed)

If you encounter CORS errors, update the backend `server.js` to allow your Vercel domain:

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-project.vercel.app']
}));
```

## Step 5: Test Your Deployment

1. Visit your Vercel frontend URL
2. Submit a test feedback
3. Verify it appears in the table
4. Check analytics cards update correctly

## Alternative Deployment Options

### Backend Alternatives

**Railway:**
- Similar to Render
- Supports SQLite and PostgreSQL
- Free tier available

**Cyclic:**
- Serverless Node.js hosting
- Good for small projects
- Free tier available

**Heroku:**
- Requires credit card for free tier
- Easy PostgreSQL integration

### Frontend Alternatives

**Netlify:**
- Similar to Vercel
- Great for static sites
- Free tier available

**GitHub Pages:**
- Free hosting
- Requires build step in CI/CD

## Database Considerations

### SQLite (Current Setup)
- ✅ Works great for small to medium applications
- ✅ No additional setup required
- ⚠️ File-based, may have limitations on some platforms
- ⚠️ Not ideal for high-traffic applications

### PostgreSQL (Recommended for Production)
1. Create a PostgreSQL database on Render/Railway
2. Update backend to use `pg` instead of `sqlite3`
3. Update connection string in environment variables

### MongoDB Atlas (Alternative)
1. Create free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update backend to use `mongodb` driver
4. Update environment variables

## Troubleshooting

### Backend Issues

**Port binding error:**
- Ensure you're using `process.env.PORT` in your server.js
- Render provides the PORT automatically

**Database not persisting:**
- SQLite files may reset on some platforms
- Consider using PostgreSQL for production

**CORS errors:**
- Update CORS configuration to include your frontend URL
- Check that backend URL is correct in frontend `.env`

### Frontend Issues

**API calls failing:**
- Verify `REACT_APP_API_URL` is set correctly
- Check browser console for errors
- Ensure backend is deployed and accessible

**Build errors:**
- Check Node.js version compatibility
- Ensure all dependencies are in `package.json`
- Review build logs in Vercel dashboard

## Monitoring

- **Render**: Check logs in the Render dashboard
- **Vercel**: Check logs in the Vercel dashboard
- **Backend Health**: Visit `https://your-backend-url.onrender.com/health`

## Cost Estimate

- **Render (Backend)**: Free tier available (750 hours/month)
- **Vercel (Frontend)**: Free tier available (generous limits)
- **Total**: $0/month for small to medium traffic

## Next Steps

- Set up custom domains (optional)
- Add monitoring and error tracking (Sentry, etc.)
- Set up CI/CD for automatic deployments
- Migrate to PostgreSQL for production use
- Add authentication if needed

