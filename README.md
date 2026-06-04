# DevBattle

**DevBattle** is a polished competitive coding arena built with React, Vite, Tailwind CSS, Supabase auth, and realtime collaboration patterns. The app delivers a futuristic UX for coding matches, battle replays, live opponent telemetry, premium motion, and advanced theme controls.

---

## Project Overview

DevBattle is designed to feel like a world-class startup product for developers:

- Real-time matchmaking with a cyberpunk battle interface
- Coding arena with Monaco editor, test runner, and result analytics
- Premium victory screens, notifications, keyboard shortcuts, and replay review
- Built with a modular feature-driven architecture for fast iteration

This repo combines a modern frontend experience with a backend-ready structure for API and socket services.

---

## Features

- 🏁 Competitive coding battle flow
- ⚡ Matchmaking with battle initialization
- 👤 Live opponent telemetry and typing indicators
- 🎬 Battle replay timeline and cinematic review
- 🏆 Animated victory + defeat results
- 🔔 Sound effects and live toast notifications
- 🎨 Theme customizer with premium visuals toggle
- ⌨️ Keyboard shortcuts for power users
- 🔐 Supabase auth with JWT and Google OAuth support
- 📱 Responsive dark UI with startup-grade polish

---

## Architecture

The app is organized for clarity, scalability, and rapid feature delivery:

- `src/features/` — domain-specific modules like `auth`, `battle`, `dashboard`, `matchmaking`, `rankings`
- `src/components/` — shared UI primitives, layout, and marketing sections
- `src/store/` — global app state, theme, notifications, and presence
- `src/lib/` — integrations like Supabase and socket helpers
- `src/services/` — API client, AI helpers, and backend adapters
- `src/styles/` — global Tailwind setup and CSS-first theme tokens
- `src/routes/` — route definitions and protected route wrappers

Backend-ready services live under `server/` for API and socket support.

---

## Screenshots

> Replace these placeholder links with actual app screenshots before publishing.

![DevBattle Home](https://via.placeholder.com/1000x550?text=DevBattle+Home)

![Battle Arena](https://via.placeholder.com/1000x550?text=Battle+Arena)

![Replay Review](https://via.placeholder.com/1000x550?text=Replay+Review)

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/<your-org>/devbattle.git
cd devbattle
```

2. Install frontend dependencies:

```bash
npm install
```

3. Create the local environment file:

```bash
cp .env.example .env
```

4. Update `.env` with your credentials:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`
- `VITE_API_BASE_URL` (default: `http://localhost:4000`)

5. Start the app:

```bash
npm run dev
```

6. Open `http://localhost:5173`.

---

## Deployment Guide

### Frontend

Build the production site:

```bash
npm run build
```

Preview the production bundle:

```bash
npm run preview
```

Deploy the generated `dist/` folder to any static hosting provider such as Vercel, Netlify, or Cloudflare Pages.

### Full stack deployment

For the complete experience with backend connectivity:

1. Launch the frontend: `npm run dev`
2. Start the API server in `server/api`
3. Start the realtime socket server in `server/socket`
4. Ensure `VITE_API_BASE_URL` points to the backend API endpoint

> Backend environment and deployment details are managed within `server/` packages.

---

## Tech Stack

- **React 19** — component-driven frontend
- **Vite 8** — fast development and production builds
- **Tailwind CSS 4** — utility-based styling with theme tokens
- **Framer Motion** — premium animations and transitions
- **Supabase** — authentication and session management
- **Zustand** — lightweight application state
- **Socket.IO** — realtime presence and typing indicators
- **Monaco Editor** — advanced in-browser code editing
- **Node.js** — backend service readiness

---

## Future Improvements

- 🌐 Real-time multiplayer battle rooms
- 📊 Advanced analytics and post-match performance insights
- 🏆 Global leaderboards and friend matches
- 🤖 AI-assisted code judging and recommendations
- 🎥 Exportable replay highlights and video capture
- 💳 Premium subscription tiers and feature gating
- 🧠 Personalized onboarding and UX customization

---

## Contribution Guide

We welcome improvements, bug fixes, and new feature proposals.

1. Fork the repository.
2. Create a new feature branch:

```bash
git checkout -b feature/your-improvement
```

3. Install dependencies and run the app locally.
4. Commit with clear messages and open a pull request.
5. Add screenshots or video demos for UI changes.

### Guidelines

- Keep components modular and feature-scoped
- Favor `src/features/<domain>` for new domain logic
- Use theme tokens in `src/styles/` for consistent UI
- Keep animations accessible and performant

---

## License

MIT © DevBattle
