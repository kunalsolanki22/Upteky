# Feedback Dashboard Frontend

React-based frontend for the Feedback Dashboard application.

## Features

- Modern, responsive UI design
- Feedback submission form with validation
- Real-time feedback table
- Analytics dashboard with statistics
- Mobile-friendly interface

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional):
```env
REACT_APP_API_URL=http://localhost:3001
```

3. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Environment Variables

- `REACT_APP_API_URL`: Backend API URL (default: `http://localhost:3001`)

## Project Structure

```
src/
├── components/
│   ├── AnalyticsCards.js      # Analytics statistics cards
│   ├── AnalyticsCards.css
│   ├── FeedbackForm.js        # Feedback submission form
│   ├── FeedbackForm.css
│   ├── FeedbackTable.js       # Feedback display table
│   └── FeedbackTable.css
├── App.js                     # Main application component
├── App.css                    # Main app styles
├── index.js                   # Application entry point
└── index.css                  # Global styles
```

## Deployment

See `../DEPLOYMENT.md` for detailed deployment instructions.

For Vercel deployment:
1. Connect your GitHub repository
2. Set root directory to `frontend`
3. Add environment variable: `REACT_APP_API_URL`
4. Deploy!

