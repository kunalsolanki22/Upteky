# Feedback Dashboard - Full Stack Application

A complete full-stack feedback management system with a React frontend, Express.js backend, and SQLite database.

## 🚀 Features

- **Feedback Form**: Submit feedback with name, email, message, and rating (1-5)
- **Feedback Table**: View all submitted feedbacks with sorting by date
- **Analytics Dashboard**: Real-time statistics including:
  - Total feedbacks count
  - Average rating
  - Positive feedbacks (rating 4+)
  - Negative feedbacks (rating <3)
- **RESTful API**: Clean API endpoints for all operations
- **Validation**: Server-side validation for required fields
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 📁 Project Structure

```
upteky/
├── backend/
│   ├── server.js          # Express.js server
│   ├── package.json       # Backend dependencies
│   ├── feedback.db        # SQLite database (created automatically)
│   └── README.md          # Backend documentation
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── public/
│   ├── package.json       # Frontend dependencies
│   └── README.md          # Frontend documentation
└── README.md              # This file
```

## 🛠️ Tech Stack

### Frontend
- React 18
- CSS3 (Modern, responsive design)
- Axios for API calls

### Backend
- Node.js
- Express.js
- SQLite3
- CORS enabled

### Database
- SQLite (local development)
- Can be migrated to PostgreSQL/MySQL for production

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:3001` by default.

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost):
```env
REACT_APP_API_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` by default.

## 🌐 API Endpoints

### POST /api/feedback
Submit a new feedback.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### GET /api/feedback
Get all feedbacks.

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great service!",
    "rating": 5,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### GET /api/stats
Get analytics statistics.

**Response:**
```json
{
  "total": 10,
  "averageRating": 4.2,
  "positive": 7,
  "negative": 2
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## 🚢 Deployment

### Backend Deployment (Render)

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variable: `PORT=10000` (or let Render assign it)
7. Deploy!

The database file (`feedback.db`) will be created automatically on first run.

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Import your repository on Vercel
3. Set root directory to `frontend`
4. Add environment variable: `REACT_APP_API_URL=https://your-backend-url.onrender.com`
5. Deploy!

### Alternative Deployments

- **Backend**: Railway, Cyclic, Heroku, AWS, etc.
- **Frontend**: Netlify, GitHub Pages, AWS S3, etc.
- **Database**: For production, consider migrating to PostgreSQL (Render, Railway) or MongoDB Atlas

## 📝 Database Schema

```sql
CREATE TABLE feedbacks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## ✅ Validation Rules

- **Name**: Required, cannot be empty
- **Email**: Optional, but must be valid email format if provided
- **Message**: Required, cannot be empty
- **Rating**: Required, must be between 1 and 5

## 🎨 Features Implemented

- ✅ Feedback form with all required fields
- ✅ Form validation (client and server-side)
- ✅ Feedback table displaying all submissions
- ✅ Analytics cards with real-time statistics
- ✅ RESTful API with proper error handling
- ✅ SQLite database with proper schema
- ✅ Responsive design
- ✅ Clean, readable code structure
- ✅ Deployment configurations

## 🔮 Bonus Features (Optional)

The following features can be added:
- Search/filter by rating
- Export feedbacks to CSV
- Basic authentication for dashboard
- Pagination for feedback table
- Edit/delete feedback functionality
- Email notifications

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a full-stack development assessment.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

