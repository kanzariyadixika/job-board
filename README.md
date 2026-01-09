# Job Board Application

## Prerequisites
- Node.js (v14+)
- MongoDB (Running locally or Compass)

## Setup & Run

### 1. Backend
1. Open a terminal in the root directory.
2. Navigate to backend: `cd backend`
3. Install dependencies: `npm install`
4. Start the server: `npm run dev`
   - Server runs on http://localhost:5000

#### Environment Variables
Ensure `backend/.env` exists with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobboard
JWT_SECRET=secret
```

### 2. Frontend
1. Open a **new** terminal.
2. Navigate to frontend: `cd frontend`
3. Install dependencies: `npm install`
4. Start the dev server: `npm run dev`
   - App runs on http://localhost:5173

## Features
- **Employers**: Register/Login -> Dashboard -> Post/Edit/Delete Jobs, View Candidates.
- **Candidates**: Register/Login -> Browse Jobs -> Apply (Upload Resume) -> Dashboard (View Status).
