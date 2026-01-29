# Trojan

A React + TypeScript app for token info and trades.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

## Getting started

### 1. Environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` and set:

| Variable            | Description             |
| ------------------- | ----------------------- |
| `VITE_X_API_KEY`    | API key for the backend |
| `VITE_API_BASE_URL` | Base URL for REST API   |
| `VITE_WS_BASE_URL`  | Base URL for WebSocket  |

### 2. Install dependencies

```bash
npm install
```

### 3. Run the dev server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start dev server         |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |
| `npm run test`    | Run tests                |
