# FaceSmart

FaceSmart is a production-minded starter project for a bilingual facial analysis mobile app built with Expo/React Native and a secure Node.js backend that calls the Anthropic Claude Vision API.

> **Disclaimer:** “For informational purposes only. Not a medical diagnosis.”

## Architecture

FaceSmart uses a simple full-stack flow:

1. **Mobile app (Expo / React Native)** lets the user choose a photo from the gallery or camera.
2. **Backend API (Node.js / Express)** receives the base64 image securely and keeps the Anthropic API key on the server.
3. **Anthropic Claude Vision API** analyzes the image and returns a text response.
4. **Mobile app UI** displays the formatted result in English or Spanish.

This design keeps secrets out of the app bundle and makes it easier to deploy, rotate keys, and add rate limiting later.

## Project Structure

```text
FaceSmart/
  README.md
  PRIVACY_POLICY.md
  BACKEND_SETUP_GUIDE.md
  App.js
  server.js
  package.json
  .env.example
  app/
    components/
      LanguageToggle.js
      ImagePickerCard.js
      ResultCard.js
    services/
      api.js
    constants/
      strings.js
  backend/
    package.json
    server.js
    .env.example
    README.md
```

## Prerequisites

Install the following before you begin:

- **Node.js** 18 or newer
- **npm** 9 or newer
- **Expo Go** on your Android device for quick testing
- **EAS CLI** later for production Android builds (`npm install -g eas-cli`)
- **Android Studio** (optional, useful for local Android emulators)

## Environment Variables

Never hardcode secrets. Use environment variables only.

### Root `.env`

Copy the example file:

```bash
cp .env.example .env
```

Then update the placeholders:

```env
ANTHROPIC_API_KEY=your_real_key_here
BACKEND_PORT=3001
EXPO_PUBLIC_API_BASE_URL=http://localhost:3001
```

### Backend `.env`

If you run the API directly from the `backend/` folder, also copy:

```bash
cp backend/.env.example backend/.env
```

## Local Development

### 1) Install dependencies

```bash
npm install
npm --prefix backend install
```

### 2) Start the backend

From the repository root:

```bash
npm run backend
```

Or directly from the backend folder:

```bash
cd backend
npm run dev
```

The API should start on `http://localhost:3001` by default.

### 3) Start the Expo app

In a second terminal:

```bash
npm start
```

Useful shortcuts:

```bash
npm run android
npm run web
```

### 4) Test the app

- Open the Expo QR code with Expo Go.
- Choose **English** or **Español**.
- Pick a sample face image from the gallery or camera.
- Tap **Analyze Face** / **Analizar rostro**.

## Backend API Overview

### `GET /health`
Returns a simple health payload.

### `POST /analyze-face`
Request body:

```json
{
  "imageBase64": "base64_string_here",
  "language": "en"
}
```

Response:

```json
{
  "success": true,
  "analysis": "...",
  "language": "en"
}
```

## Troubleshooting

### Expo app cannot reach the backend
- Make sure `EXPO_PUBLIC_API_BASE_URL` points to a reachable address.
- For a physical Android device, `localhost` means the phone itself, not your laptop.
- Use your computer's LAN IP if testing across devices, for example `http://192.168.1.20:3001`.

### Missing Anthropic API key
- Confirm `ANTHROPIC_API_KEY` exists in `.env` or `backend/.env`.
- Restart the backend after changing environment variables.

### Request body is too large
- Use a smaller image.
- Keep the app's image quality compression enabled.
- If needed, lower the upload image size before sending.

### Expo permissions are denied
- Re-enable gallery or camera permissions in device settings.
- Re-run the permission request inside the app.

## Security Best Practices

- Keep **all API keys on the backend only**.
- Never commit real `.env` files.
- Add rate limiting and authentication before public launch.
- Restrict CORS to trusted origins in production.
- Log server errors safely without exposing secrets.
- Review all third-party dependencies regularly.
- Treat image uploads as personal data and keep retention minimal.

## Deployment Overview

### Backend hosting options

FaceSmart's backend can be deployed to:

- **Render**
- **Railway**
- **Fly.io**
- **Northflank**
- Any Node-friendly VPS or container platform

Typical backend deployment steps:

1. Create a new web service.
2. Set `ANTHROPIC_API_KEY` and `PORT` as environment variables.
3. Use the `backend/` folder as the service root if your host supports it.
4. Set the start command to `npm start`.
5. Update `EXPO_PUBLIC_API_BASE_URL` in the app to the production API URL.

### Expo / EAS build overview

1. Install the Expo and EAS tooling.
2. Configure your Expo project and sign in to Expo.
3. Set the production backend URL in your environment.
4. Build an Android AAB with EAS.
5. Upload the AAB to Google Play Console.

## Google Play Store Submission Checklist

Before submitting:

- [ ] Replace placeholder contact details in `PRIVACY_POLICY.md`
- [ ] Host the privacy policy at a public HTTPS URL
- [ ] Verify camera/gallery permissions and descriptions are accurate
- [ ] Confirm the disclaimer is visible in the app
- [ ] Test with production backend URL
- [ ] Build a signed Android App Bundle (AAB)
- [ ] Prepare screenshots, icon, feature graphic, and app description
- [ ] Complete Data Safety form in Play Console
- [ ] Add support email, website, and privacy policy URL
- [ ] Review local laws for biometric or image-processing disclosures

## Google Play Guidance

For Play Console readiness, make sure you:

- clearly explain why photos are used,
- describe Anthropic and your hosting provider as processors,
- avoid claiming medical, legal, or guaranteed outcomes,
- disclose retention behavior accurately,
- provide a reachable support email,
- publish a privacy policy before release.

## Next Steps

1. copy env files
2. install dependencies
3. run backend
4. run Expo app
5. test with sample image
6. configure production backend URL
7. build Android AAB with EAS
8. complete Play Console listing and privacy policy URL
