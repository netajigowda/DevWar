# DevBattle API

A production-ready backend starter for DevBattle built with Node.js, Express, and JWT-based authentication.

## Features

- scalable Express folder structure
- auth, battle, matchmaking routes
- middleware architecture with JWT auth and rate limiting
- environment-based configuration
- controller/service separation
- secure request handling with Helmet and CORS

## Install

```bash
cd server/api
npm install
```

## Run

```bash
npm run dev
```

## Environment

Copy `.env.example` to `.env` and update secrets.

## Architecture

- `src/app.js` - Express application setup
- `src/server.js` - HTTP server bootstrap
- `src/routes/` - route definitions
- `src/controllers/` - request handlers
- `src/services/` - business logic
- `src/middleware/` - reusable middleware
- `src/config/` - environment configuration
- `src/models/` - persistence adapters
- `src/utils/` - helper utilities
- Judge0 secure execution proxy endpoints
  - `POST /api/judge/execute`
  - `GET /api/judge/status/:token`
  - `GET /api/judge/history`
