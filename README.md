# Practice Task 11 (Render)

## Run locally
1) Create `.env` based on `.env.example`.
2) Install deps:
   ```
   npm install
   ```
3) Start:
   ```
   npm start
   ```

## Required env vars
- `PORT`
- `MONGO_URI`

## Endpoints
- GET `/`
- GET `/api/items`
- GET `/api/items/:id`
- POST `/api/items`
- PUT `/api/items/:id`
- DELETE `/api/items/:id`

## Render deploy (Blueprint)
1) Push to GitHub.
2) Create a new Web Service in Render from your repo.
3) Set environment variables in Render:
   - `MONGO_URI`
   - `PORT` (optional; Render provides `PORT`, but set if your course requires it)
4) Build command: `npm install`
5) Start command: `npm start`

## Notes
- All responses are JSON.
- `.env` is excluded from Git via `.gitignore`.
