const API_BASE_URL = 'https://facesmart-ai-skincare-advisor.ai.studio';
const REQUEST_TIMEOUT = 30000; // 30 seconds

export async function analyzeFace({ imageBase64, mediaType, language }) {
  if (!API_BASE_URL) {
    throw new Error('Missing EXPO_PUBLIC_API_BASE_URL. Add it to your .env file before running the app.');
  }

  if (!imageBase64 || typeof imageBase64 !== 'string') {
    throw new Error('Invalid image data provided.');
  }

  // Validate image size (max 5MB base64)
  const imageSizeInMB = (imageBase64.length * 0.75) / (1024 * 1024);
  if (imageSizeInMB > 5) {
    throw new Error('Image size exceeds 5MB. Please choose a smaller image.');
  }

  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/analyze-face`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageBase64, mediaType, language }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      const errorMsg = data?.error || 'Unable to analyze the image right now. Please try again.';
      throw new Error(errorMsg);
    }

    return data;
  } catch (error) {
    // Handle abort/timeout
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
