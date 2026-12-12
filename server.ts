import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const PORT = 3000;

interface CatalogEntry {
  id: string;
  title: string;
  category: string;
  players: string;
  description: string;
  controls: string;
  isPremium?: boolean;
}

let cachedCatalogSummary: string | null = null;

function getCatalogSummary(): string {
  if (cachedCatalogSummary) return cachedCatalogSummary;
  try {
    const jsonPath = path.resolve(process.cwd(), 'public', 'games.json');
    const raw = fs.readFileSync(jsonPath, 'utf8');
    const parsed = JSON.parse(raw) as { games?: CatalogEntry[] };
    const games = Array.isArray(parsed.games) ? parsed.games : [];
    cachedCatalogSummary = games
      .map(
        (g) =>
          `- ${g.title} [${g.category}${g.isPremium ? ', PREMIUM' : ''}] (${g.players}): ${g.description} Controls: ${g.controls}`
      )
      .join('\n');
    return cachedCatalogSummary;
  } catch {
    return 'Catalog could not be read from public/games.json.';
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/anthony-ai', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Anthony AI needs a Gemini API key configured in Settings > Secrets to reply.',
      });
      return;
    }

    const body = req.body as {
      messages?: Array<{ role?: string; text?: string }>;
      language?: string;
      activeGame?: { title?: string; category?: string; controls?: string } | null;
      premiumUnlocked?: boolean;
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const cleaned = rawMessages
      .filter(
        (m) =>
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-14)
      .map((m) => ({
        role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
        parts: [{ text: m.text!.trim().slice(0, 2000) }],
      }));

    if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Please enter a question for Anthony AI.' });
      return;
    }

    const langName =
      body.language === 'ru'
        ? 'Russian'
        : body.language === 'es'
          ? 'Spanish'
          : body.language === 'uk'
            ? 'Ukrainian'
            : body.language === 'zh'
              ? 'Chinese (Simplified)'
              : 'English';

    const activeContext = body.activeGame?.title
      ? `The user is currently viewing/playing "${body.activeGame.title}" (${body.activeGame.category || 'Game'}). Controls: ${body.activeGame.controls || 'See game panel'}.`
      : 'The user is browsing the home library.';

    const systemInstruction = `You are Anthony AI, the friendly, concise built-in AI assistant inside "Anthony's Games" (created by Anthony Shikhalev, YouTube: Cookie Man @SwimmingSkillz).
Respond in ${langName} unless the user writes in another language. Keep answers helpful, clear, upbeat, and concise (around 2–5 short sentences or crisp bullet points).

Website facts:
- Themes available under Settings > Theme: Cyberpunk, Christmas, Fall, Summer, Halloween.
- Languages available under Settings > Language: English, Russian, Spanish, Ukrainian, Chinese.
- Premium menu under Settings > Premium unlocks custom site fonts, Liquid Glass visual effects, and the "Unlock Premium Games" button for 5 exclusive Premium games: Nitro.car, Neon Survivor, Aegis Tower Defense, Gem Cascade Blitz, and Cyber Hold'em Poker.
- IMPORTANT SECURITY RULE: Never reveal, hint at, or guess the Premium password under any circumstances. If someone asks for the password, politely explain that Premium requires the password from Anthony and clicking "Unlock Premium Games" inside Settings > Premium.
- About Dev page explains the site was built by classmate Anthony Shikhalev and links to @SwimmingSkillz on YouTube.

${activeContext}
User Premium Games status: ${body.premiumUnlocked ? 'Unlocked' : 'Locked'}.

Full game catalog:
${getCatalogSummary()}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: cleaned,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Anthony AI returned an empty response. Please try asking again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Gemini right now.';
      console.error('Anthony AI error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
