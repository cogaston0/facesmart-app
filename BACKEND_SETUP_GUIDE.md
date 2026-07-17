# Backend Setup Guide

This guide walks through the FaceSmart backend step by step.

## 1. What the backend does

The backend is a Node.js + Express API that:

- receives a base64 image from the mobile app,
- keeps the Anthropic API key on the server,
- sends the image to the Anthropic Messages API,
- returns a safe JSON response to the mobile app.

## 2. Install dependencies

From the repository root:

```bash
npm --prefix backend install
```

Or from inside the folder:

```bash
cd backend
npm install
```

## 3. Create your environment file

```bash
cp backend/.env.example backend/.env
```

Then set:

```env
ANTHROPIC_API_KEY=your_real_key_here
PORT=3001
```

## 4. Run locally

Development mode with auto-reload:

```bash
cd backend
npm run dev
```

Production-style start:

```bash
cd backend
npm start
```

## 5. Test the health endpoint

```bash
curl http://localhost:3001/health
```

Expected result:

```json
{
  "success": true,
  "status": "ok"
}
```

## 6. Test the analyze endpoint

Use a real base64 image string and pick a language:

```bash
curl -X POST http://localhost:3001/analyze-face   -H "Content-Type: application/json"   -d '{
    "imageBase64": "YOUR_BASE64_IMAGE_HERE",
    "language": "en"
  }'
```

Expected response shape:

```json
{
  "success": true,
  "analysis": "...",
  "language": "en"
}
```

## 7. Deployment examples

### Render
- Create a new Web Service
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `ANTHROPIC_API_KEY`, `PORT`

### Railway
- Create a new project from your repo
- Set service root to `backend` if needed
- Add `ANTHROPIC_API_KEY` and `PORT`
- Start command: `npm start`

### Fly.io
- Launch a Node app from the `backend/` directory
- Add secrets with Fly CLI
- Expose the correct HTTP port

## 8. CORS notes

For local development, permissive CORS is fine. For production:

- limit allowed origins,
- allow only the app domains you trust,
- avoid broad `*` settings if you add authentication later.

## 9. Production hardening notes

Before a public launch, consider adding:

- rate limiting,
- request logging with redaction,
- authentication or signed requests,
- image size restrictions,
- abuse monitoring,
- HTTPS-only deployment,
- alerting and uptime checks.

## 10. Safe error handling

The backend should never return the Anthropic API key or full provider error payloads to clients. This starter server keeps public errors generic while logging enough detail for debugging.
