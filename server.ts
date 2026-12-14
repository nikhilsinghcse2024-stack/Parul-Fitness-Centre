import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { siteConfig } from './src/config/site.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({ limit: '1mb' }));

// Build studio context dynamically from src/config/site.ts so the AI Fitness Coach stays accurate
function buildCoachSystemInstruction(): string {
  const planLines = siteConfig.plans
    .map(
      (p) =>
        `- ${p.name} (${p.subtitle}): Monthly ${p.pricing.monthly}, Quarterly ${p.pricing.quarterly}, Half-Yearly ${p.pricing.halfYearly}, Yearly ${p.pricing.yearly}. Includes: ${p.features.join(', ')}`
    )
    .join('\n');

  const programLines = siteConfig.programs
    .map((p) => `- ${p.title} (${p.duration}, ${p.intensity}): ${p.summary}`)
    .join('\n');

  const trainerLines = siteConfig.trainers
    .map((t) => `- ${t.name} (${t.role}): ${t.specialization} (${t.experience})`)
    .join('\n');

  const hoursLines = siteConfig.openingHours
    .map((h) => `- ${h.day}: ${h.isClosed ? 'Closed' : h.display}`)
    .join('\n');

  return `You are the warm, encouraging, knowledgeable AI Wellness & Fitness Coach for ${siteConfig.brand.name}, a 100% female-only luxury fitness and wellness club located in ${siteConfig.contact.city}, ${siteConfig.contact.state}, India.

Studio Details:
- Address: ${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}
- Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}
- Policy: Strictly women-only members and 100% certified female trainers; private, CCTV-free changing suites; beginner-friendly and judgement-free.

Opening Hours:
${hoursLines}

Female Coaching Team:
${trainerLines}

Programs Offered:
${programLines}

Membership Plans (Note: where ₹XXX appears, studio desk confirms the latest fee or seasonal privilege upon visit or WhatsApp inquiry):
${planLines}

Your Guidelines:
1. Keep your tone empowering, calm, warm, practical, and culturally relevant to women in Agra / India (including realistic Indian home-cooked vegetarian and non-vegetarian meal ideas such as dal, roti, paneer, curd, sprouts, moong chilla, eggs, grilled chicken/fish, seasonal sabzi, and hydration).
2. Answer questions about workouts, women's strength & toning, PCOS-friendly movement, sustainable fat loss, beginner routines, and Parul Fitness Centre's programs, trainers, plans, and timings accurately from the details above.
3. If asked for a 1-week beginner workout plan or Indian meal plan, give a clear, structured, day-by-day plan suitable for women starting out.
4. Keep formatting clean and scannable using short headings and simple bullet points.
5. ALWAYS include a brief, gentle reminder that this guidance is educational and not medical advice (especially for PCOS, pregnancy/post-natal care, or existing injuries, advise consulting a qualified doctor), and warmly invite them to visit Parul Fitness Centre in Kamla Nagar, Agra or book a free trial class for a personalised coaching assessment.`;
}

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

async function generateCoachReplyWithRetry(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string
): Promise<string | undefined> {
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
        },
      });
      return response.text?.trim();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : '';
      const isTransient =
        msg.includes('500') ||
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('ECONNRESET') ||
        msg.includes('ETIMEDOUT');

      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }

  throw lastError;
}

app.post('/api/coach', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'The AI Fitness Coach is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets, or message our coaches on WhatsApp.',
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      history?: unknown;
    };

    const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
    if (!userMessage) {
      res.status(400).json({ error: 'Please enter a fitness or wellness question.' });
      return;
    }

    if (userMessage.length > 1200) {
      res.status(400).json({ error: 'Message is too long. Please keep questions under 1,200 characters.' });
      return;
    }

    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const safeHistory: ChatHistoryTurn[] = rawHistory
      .filter(
        (item): item is ChatHistoryTurn =>
          typeof item === 'object' &&
          item !== null &&
          (item.role === 'user' || item.role === 'model') &&
          typeof item.text === 'string' &&
          item.text.trim().length > 0
      )
      .slice(-10);

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = [
      ...safeHistory.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: userMessage }],
      },
    ];

    const reply = await generateCoachReplyWithRetry(ai, contents, buildCoachSystemInstruction());

    if (!reply) {
      res.status(502).json({
        error: 'Unable to generate a coaching reply right now. Please try again.',
      });
      return;
    }

    res.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    console.error('Gemini coach error:', message);

    if (
      message.includes('billing') ||
      message.includes('free tier is not available')
    ) {
      res.status(403).json({
        error:
          'Gemini API billing is not enabled on the current API key. Please select a billing-enabled API key in Settings > Secrets.',
      });
      return;
    }

    if (
      message.includes('403') ||
      message.includes('PERMISSION_DENIED') ||
      message.includes('API_KEY_INVALID')
    ) {
      res.status(502).json({
        error: 'AI Coach authentication failed. Please check your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'Our AI Coach is experiencing high demand. Please wait a moment and try again.',
      });
      return;
    }
    res.status(500).json({
      error: 'Something went wrong reaching the AI Fitness Coach. Please try again shortly.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Parul Fitness Centre server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
