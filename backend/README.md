# FaceSmart Backend

This folder contains the secure Node.js / Express API for FaceSmart.

## Features

- `GET /health`
- `POST /analyze-face`
- Anthropic Claude Vision API integration
- Environment-variable-only secret handling
- CORS enabled for development
- JSON body size limit for image uploads

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

Required variables:

```env
ANTHROPIC_API_KEY=your_real_key_here
PORT=3001
```

## Deploy

This folder can be deployed by itself on services such as Render, Railway, or Fly.io.

- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `ANTHROPIC_API_KEY`, `PORT`

## Notes

- Do not expose the Anthropic API key to the mobile app.
- Restrict CORS in production.
- Add rate limiting and authentication before a public launch.
- “For informational purposes only. Not a medical diagnosis.”
