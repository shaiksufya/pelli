# Pelli — Fullstack Example (Vite React TS frontend + Express + MongoDB backend)

## Quick start

### Prerequisites
- Node.js 18+
- npm
- MongoDB (local or Atlas)

### Install and run frontend
```bash
cd frontend
npm install
npm run dev
# open http://localhost:5173
```

### Install and run backend
```bash
cd backend
npm install
# copy .env.example to .env and edit MONGO_URI and JWT_SECRET
cp .env.example .env
npm run dev
# backend runs on http://localhost:5000
```

### Notes
- The frontend fetches protected routes using JWT (you can integrate login/register flows).
- Replace MONGO_URI in backend/.env with your MongoDB connection string.
