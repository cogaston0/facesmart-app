const cors = require('cors');
const dotenv = require('dotenv');
const express = require('express');

dotenv.config();

const DEFAULT_PORT = Number(process.env.PORT || process.env.BACKEND_PORT || 3001);
const DEFAULT_MODEL = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-latest';
const ANALYSIS_DISCLAIMER = 'For informational purposes only. Not a medical diagnosis.';
const REQUEST_TIMEOUT = 30000; // 30 seconds

function cleanBase64Image(rawValue) {
  if (typeof rawValue !== 'string') {
    return '';
  }

  return rawValue.replace(/^data:image\/\w+;base64,/, '').trim();
}

function detectMediaType(imageBase64) {
  if (imageBase64.startsWith('/9j/')) {
    return 'image/jpeg';
  }

  if (imageBase64.startsWith('iVBORw0KGgo')) {
    return 'image/png';
  }

  if (imageBase64.startsWith('R0lGOD')) {
    return 'image/gif';
  }

  if (imageBase64.startsWith('UklGR')) {
    return 'image/webp';
  }

  return null;
}

function buildSystemPrompt(language) {
  const isSpanish = language === 'es';

  return isSpanish
    ? [
        'Eres un asistente de análisis facial para una app móvil.',
        'Responde en español claro, útil y breve.',
        'Describe solo rasgos visibles no sensibles.',
        'No infieras raza, etnia, religión, orientación sexual, discapacidad, edad exacta ni salud.',
        'No des diagnóstico médico.',
        `Incluye esta advertencia al final: ${ANALYSIS_DISCLAIMER}`,
      ].join(' ')
    : [
        'You are a facial analysis assistant for a mobile app.',
        'Respond in clear, practical English.',
        'Describe only visible, non-sensitive facial observations.',
        'Do not infer race, ethnicity, religion, sexual orientation, disability, exact age, or health status.',
        'Do not provide a medical diagnosis.',
        `Include this disclaimer at the end: ${ANALYSIS_DISCLAIMER}`,
      ].join(' ');
}

function buildUserPrompt(language) {
  if (language === 'es') {
    return [
      'Analiza la foto del rostro y devuelve un resumen estructurado.',
      'Incluye: visibilidad/iluminación, forma general del rostro, rasgos visibles de la piel, tipo de piel aproximado si es posible, y 3 a 5 sugerencias prácticas de cuidado o arreglo personal.',
      'Si la imagen no es apta o no contiene un rostro claro, dilo claramente.',
      'Usa viñetas simples y evita afirmaciones médicas.',
    ].join(' ');
  }

  return [
    'Analyze the face photo and return a structured summary.',
    'Include: visibility/lighting, overall face shape, visible skin observations, approximate skin type if possible, and 3 to 5 practical grooming or skincare suggestions.',
    'If the image is not suitable or does not contain a clear face, say so clearly.',
    'Use simple bullet points and avoid medical claims.',
  ].join(' ');
}

async function requestAnthropicAnalysis(imageBase64, language) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('Missing ANTHROPIC_API_KEY on the server.');
  }

  const cleanedImage = cleanBase64Image(imageBase64);
  const mediaType = detectMediaType(cleanedImage);

  if (!mediaType) {
    throw new Error('Unsupported image format. Please use JPG, PNG, GIF, or WEBP.');
  }

  // Validate image size
  const imageSizeInMB = (cleanedImage.length * 0.75) / (1024 * 1024);
  if (imageSizeInMB > 10) {
    throw new Error('Image size exceeds 10MB. Please use a smaller image.');
  }

  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        max_tokens: 700,
        system: buildSystemPrompt(language),
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: buildUserPrompt(language),
              },
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mediaType,
                  data: cleanedImage,
                },
              },
            ],
          },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const providerMessage = await response.text();
      console.error('Anthropic API request failed:', response.status, providerMessage);

      // Handle specific API errors
      if (response.status === 401) {
        throw new Error('Authentication failed with the AI provider. Please check your API key.');
      }
      if (response.status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
      if (response.status >= 500) {
        throw new Error('The analysis provider is unavailable right now. Please try again later.');
      }

      throw new Error('The analysis provider is unavailable right now. Please try again later.');
    }

    const payload = await response.json();
    const analysis = Array.isArray(payload.content)
      ? payload.content
          .filter((item) => item.type === 'text' && typeof item.text === 'string')
          .map((item) => item.text.trim())
          .filter(Boolean)
          .join('\n')
      : '';

    if (!analysis) {
      throw new Error('No analysis was returned by the provider.');
    }

    return analysis;
  } catch (error) {
    // Handle abort/timeout
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. The AI provider took too long to respond. Please try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '15mb' }));

  app.get('/health', (_req, res) => {
    res.json({
      success: true,
      status: 'ok',
      service: 'facesmart-backend',
    });
  });

  app.post('/analyze-face', async (req, res) => {
    try {
      const { imageBase64, language = 'en' } = req.body || {};

      if (typeof imageBase64 !== 'string' || !imageBase64.trim()) {
        return res.status(400).json({
          success: false,
          error: 'imageBase64 is required and must be a non-empty string.',
        });
      }

      if (!['en', 'es'].includes(language)) {
        return res.status(400).json({
          success: false,
          error: 'language must be either "en" or "es".',
        });
      }

      const analysis = await requestAnthropicAnalysis(imageBase64, language);

      return res.json({
        success: true,
        analysis,
        language,
      });
    } catch (error) {
      console.error('Face analysis request failed:', error.message);
      return res.status(500).json({
        success: false,
        error: error.message.includes('Unsupported image format')
          ? error.message
          : error.message.includes('size exceeds')
            ? error.message
            : 'Unable to process the image right now. Please try again later.',
      });
    }
  });

  return app;
}

const app = createApp();

function startServer(port = DEFAULT_PORT) {
  return app.listen(port, () => {
    console.log(`SkinSmart backend listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = {
  ANALYSIS_DISCLAIMER,
  app,
  buildSystemPrompt,
  buildUserPrompt,
  cleanBase64Image,
  createApp,
  detectMediaType,
  requestAnthropicAnalysis,
  startServer,
};
