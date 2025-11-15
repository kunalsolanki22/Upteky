# Feedback API Backend

Express.js API for managing feedback submissions.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback` - Get all feedbacks
- `GET /api/stats` - Get analytics statistics
- `GET /health` - Health check

## Database

Uses SQLite database (`feedback.db`) that is created automatically on first run.

