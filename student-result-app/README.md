# Student Result Management System

React + useState + JSON Server + Fetch API CRUD app, matching the project spec.

## Setup

```bash
npm install
```

## Run (two terminals)

**Terminal 1 — start the fake backend:**
```bash
npm run server
```
This runs JSON Server on `http://localhost:5000` using `db.json`.

**Terminal 2 — start the React app:**
```bash
npm start
```
Opens at `http://localhost:3000`.

## Notes

- No `useEffect` is used anywhere — data loads only when you click **Load Students**,
  and after Add/Edit/Delete you click it again to refresh (as specified).
- All API calls are isolated in `src/services/studentService.js`.
- `App.jsx` holds all state and switches between List / Form / Details views.
