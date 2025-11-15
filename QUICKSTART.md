# Quick Start Guide

Get the Feedback Dashboard running locally in 5 minutes!

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)

## Step 1: Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

Backend will run on `http://localhost:3001`

✅ You should see: "Server running on port 3001" and "Connected to SQLite database"

## Step 2: Setup Frontend (New Terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

Frontend will open automatically at `http://localhost:3000`

## Step 3: Test the Application

1. **Submit Feedback:**
   - Fill in the form with your name, email, message, and rating
   - Click "Submit Feedback"
   - You should see a success message

2. **View Feedbacks:**
   - Scroll down to see the feedback table
   - Your submitted feedback should appear

3. **Check Analytics:**
   - Look at the analytics cards at the top
   - They should update with your feedback data

## API Testing (Optional)

Test the API directly using curl or Postman:

```bash
# Get all feedbacks
curl http://localhost:3001/api/feedback

# Submit feedback
curl -X POST http://localhost:3001/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test feedback",
    "rating": 5
  }'

# Get statistics
curl http://localhost:3001/api/feedback/stats

# Health check
curl http://localhost:3001/health
```

## Troubleshooting

### Port Already in Use

If port 3001 is taken:
- Change `PORT` in `backend/server.js` or set environment variable
- Update `REACT_APP_API_URL` in frontend `.env` file

### Database Issues

- The database file (`feedback.db`) is created automatically
- If you need to reset, delete `backend/feedback.db` and restart the server

### CORS Errors

- Make sure backend is running before starting frontend
- Check that `REACT_APP_API_URL` matches your backend URL

## Next Steps

- See `README.md` for full documentation
- See `DEPLOYMENT.md` for production deployment
- Customize the UI and add features as needed!

