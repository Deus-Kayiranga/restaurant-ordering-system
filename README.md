# Restaurant Ordering System (Demo)

This is a small Vite + React + Tailwind demo of a restaurant ordering system with three simple views:
- Customer (public) — place orders
- Kitchen (protected) — manage order statuses
- Admin (protected) — manage menu availability and see stats

## Quick start (locally)

1. Install dependencies:
```bash
npm install
```

2. Run the dev server:
```bash
npm run dev
```

3. Open the URL shown by Vite (usually http://localhost:5173)

## Deploy to Netlify

1. Push this project to a Git repository (GitHub/GitLab).
2. In Netlify, "New site from Git" → choose your repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click Deploy.

Notes:
- Tailwind is already configured.
- Demo credentials:
  - Kitchen: `kitchen123`
  - Admin: `admin123`

If you want a ZIP ready to upload or want me to modify UI/behaviour, tell me what to change.
