# LocalLens AI

> "See Your Local Market. Understand Your Competition. Grow Smarter with AI."

AI-Powered Smart Assistant for Local Business Growth.

## Features (MVP)

- User Registration & Login (JWT auth)
- Business Profile Management
- AI Business Analysis & Recommendations
- SWOT Analysis Generation
- Competitor Tracking & AI Competitor Analysis
- AI Marketing Ideas (social media, promotions, festivals)
- Multilingual AI Assistant (English, Hindi, Marathi)
- Responsive Dashboard

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **AI:** Google Gemini API (free tier)
- **Auth:** JWT

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Google Gemini API Key (free at https://aistudio.google.com/app/apikey)

### Installation

```bash
# Install all dependencies
npm run install:all

# Or manually:
npm install
cd server && npm install
cd ../client && npm install
```

### Configuration

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/locallens
JWT_SECRET=your_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

### Running

```bash
# Run both frontend and backend
npm run dev

# Or separately:
npm run dev:server   # Backend on port 5000
npm run dev:client   # Frontend on port 3000
```

## Project Structure

```
LocalLensAI/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── utils/
│   └── ...
├── server/           # Express backend
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── middleware/
│   └── ...
└── package.json      # Root scripts
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Get current user

### Business
- POST `/api/business` - Create business
- GET `/api/business` - List user's businesses
- GET `/api/business/:id` - Get business
- PUT `/api/business/:id` - Update business
- DELETE `/api/business/:id` - Delete business
- POST `/api/business/:id/competitors` - Add competitor
- DELETE `/api/business/:id/competitors/:cid` - Remove competitor

### AI
- POST `/api/ai/analysis/:businessId` - Business analysis
- POST `/api/ai/swot/:businessId` - SWOT analysis
- POST `/api/ai/competitors/:businessId` - Competitor analysis
- POST `/api/ai/marketing/:businessId` - Marketing ideas
- POST `/api/ai/chat/:businessId` - AI chat
