const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export async function analyzeFace({ imageBase64, mediaType, language }) {h
  if (!API_BASE_URL) {
    throw new Error('Missing EXPO_PUBLIC_API_BASE_URL. Add it to your .env file before running the app.');
  }

  const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/analyze-face`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ imageBase64, mediaType, language }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.success) {
    throw new Error('Unable to analyze the image right now. Please try again.');
  }

  return data;
}
