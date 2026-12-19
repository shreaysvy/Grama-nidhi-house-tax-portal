import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

interface CivicGuidePayload {
  message?: string;
  lang?: 'en' | 'kn' | 'hi';
  property?: {
    id: string;
    ownerName: string;
    wardDisplay: string;
    category: string;
    areaSqFt: number;
    status: string;
    monthsOverdue: number;
    baseTax: number;
    sanitationCess: number;
    latePenalty: number;
    totalDue: number;
    transactionHash?: string;
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  app.post('/api/civic-guide', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as CivicGuidePayload;
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const lang = body.lang === 'kn' || body.lang === 'hi' ? body.lang : 'en';
    const property = body.property;

    if (!message || message.length > 600) {
      res.status(400).json({ error: 'Please provide a valid question under 600 characters.' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY_NOT_CONFIGURED' });
      return;
    }

    const langDirective =
      lang === 'kn'
        ? 'Reply strictly in natural, clear Kannada (ಕನ್ನಡ). Keep numbers and Property IDs in standard numerals.'
        : lang === 'hi'
        ? 'Reply strictly in natural, clear Hindi (हिंदी). Keep numbers and Property IDs in standard numerals.'
        : 'Reply in concise, clear, institutional English.';

    const propertyContext = property
      ? `Active e-Khata Property Context:
- Property ID: ${property.id}
- Owner: ${property.ownerName}
- Ward: ${property.wardDisplay}
- Category: ${property.category} (${property.areaSqFt} sq. ft.)
- Status: ${property.status} (${property.monthsOverdue} months overdue)
- Base Tax: ₹${property.baseTax} (Residential ₹1.2/sq.ft, Commercial ₹2.4/sq.ft)
- 5% Sanitation & Water Cess: ₹${property.sanitationCess}
- Automated 2% Monthly Late Penalty: ₹${property.latePenalty}
- Total Amount: ₹${property.totalDue}${property.transactionHash ? `\n- Verified Receipt Hash: ${property.transactionHash}` : ''}`
      : 'No specific property selected.';

    const systemInstruction = `You are the GRAMA NIDHI Civic AI Guide for Chikkaballapur Gram Panchayat House Tax Collection (SJCIT Community Project 1BCP308, Topic #21, AY 2026–2027).
${langDirective}
Keep responses concise (3–5 sentences max), plain text without markdown asterisks or heavy formatting, accurate to these statutory prototype formulas:
- Base Tax = Math.round(areaSqFt × ₹1.2 for Residential or ₹2.4 for Commercial)
- Sanitation & Water Cess = 5% of Base Tax
- Late Penalty = 2% of Base Tax per month overdue
- Always clarify honestly when asked about payments that this portal runs a Sandbox Simulation for SJCIT Community Project demonstration, and production rollout connects to Karnataka Khajane-II and UIDAI Aadhaar eKYC.

${propertyContext}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: message,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response from Gemini model.' });
        return;
      }

      res.json({ reply, source: 'gemini' });
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Upstream Gemini request failed';
      res.status(502).json({ error: errMsg });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GRAMA NIDHI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
