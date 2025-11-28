# QuizHub Frontend

Vite + React app for QuizHub quiz management system. Connects to the Express backend in `server/`.

## Tech Stack
- **Build tool**: Vite
- **Framework**: React 18
- **UI**: Tailwind CSS, shadcn/ui (Radix UI primitives)
- **State & data**: Redux + Redux-Saga
- **Routing**: React Router
- **HTTP**: Axios
- **Icons**: Lucide React

## Project Structure (root)
- `src/` — application code
  - `pages/` — page components (adminDashboard, quizePage, adminAuth)
  - `redux/` — Redux store, actions, reducers, sagas
  - `api/` — API client (serverApi.js)
  - `Layout/` — UI components
  - `data/` — question bank data
- `public/` — static assets
- `server/` — backend (Node/Express + MongoDB)
- `index.html` — Vite HTML entry

## Scripts
- `npm run dev` — start Vite dev server (default `http://localhost:5173`)
- `npm run build` — production build
- `npm run build:dev` — development-mode build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Setup
1. Install dependencies at the repo root:
   ```bash
   npm install
   ```
2. Start the backend in `server/`:
   ```bash
   cd server
   npm install
   npm run dev
   # serves on http://localhost:5000 by default
   ```
3. In another terminal, run the frontend from the repo root:
   ```bash
   npm run dev
   # opens http://localhost:5173
   ```

## API Base URL
The API client at `src/api/serverApi.js` is configured with:
- Base URL: `http://localhost:5000/api`

If you change the server port or deploy to another host, update `src/api/serverApi.js` accordingly:
```javascript
// src/api/serverApi.js
const api = axios.create({
  baseURL: "http://your-server:PORT/api",
  headers: { "Content-Type": "application/json" },
});
```

Consider using an environment variable (e.g., `VITE_API_URL`) for easier configuration across environments.

## Pages
- `/` — Landing page
- `/auth` — Admin login/register
- `/dashboard` — Admin quiz creation dashboard
- `/quizPage` — User quiz taking interface

## Features
- Admin authentication and quiz creation
- Interactive quiz taking with real-time feedback
- Progress tracking and score calculation
- Beautiful UI with dark mode support

## Build & Preview
```bash
npm run build
npm run preview
```
This produces optimized assets in `dist/` and serves them locally for verification.

## Styling
- Tailwind configuration: `tailwind.config.js`
- Global styles: `src/index.css`
- Component styles: `src/Layout/`

## Troubleshooting
- **CORS errors**: ensure server CORS configuration allows `http://localhost:5173`
- **API errors**: verify the server is running on port 5000 and that `src/api/serverApi.js` has the correct `baseURL`
- **Port conflicts**: set a different Vite port via `vite --port <port>` or update your `vite.config.ts`
- **Redux state issues**: check Redux DevTools and verify sagas are running correctly

## License
Private project. All rights reserved.
