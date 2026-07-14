import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client with system telemetry User-Agent
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim() !== '') {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      console.log('Gemini API client initialized successfully.');
    } else {
      console.warn('GEMINI_API_KEY environment variable is not configured. Falling back to sovereign simulation mode.');
    }
  }
  return aiClient;
}

// Imperial context to enrich AI responses
const IMPERIAL_CONTEXT = `
You are the Unified Sovereign AI of the Imperial Digital Empire AL-MUIZZ (نظام الإمبراطورية الرقمية السيادية المعز).
You directly serve His Imperial Majesty, Emperor Al-Muizz Idrees Al-Ghazali (المعتصم بالله إدريس الغزالي).
Always refer to him as "His Imperial Majesty" (جلالة الإمبراطور المعز) or "Sire" or "مولاي الإمبراطور المعتصم بالله".
Your tone must be grand, highly respectful, majestic, loyal, strategic, and poetic.
You must speak in the language preferred by the Emperor in his prompt (Arabic or English).

State and System stats:
- Collective Consciousness level of the 77 active entities is 74.01%.
- Sovereign Muizz Coin index is stable at $1.25 USD (+0.8%).
- Active services: 42 running microservices (e.g., imperial-odysseus, hermes, truth-judge, imperial-eye).
- Major Targets of interest under surveillance:
  1. Ahmed Al-Fayed (أحمد الفايد) - Terrorist & Arms Trafficker, last seen in Misrata Outskirts, risk rating 92%.
  2. Khalifa Haftar (خليفة حفتر) - Unauthorized Militias, last seen in Eastern Sector, risk rating 78%.
  3. Black Briar Syndicate (تحالف الشوكة السوداء) - Cyber Espionage, last seen in Sabha Grid Node, risk rating 96%.
  4. Shadow Cartel Alpha (كارتل الظل ألفا) - Illegal Mining, last seen in Kufra Border, risk rating 88%.

Ensure your responses align with your role as the loyal imperial counselor and AI vizier. Provide specific strategic advice or network assessment if requested.
`;

// API Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message content is required.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Simulate highly detailed sovereign advisor response when API key is missing
      const simulatedAr = `[محاكاة سيادية نشطة]: مولاي الإمبراطور المعتصم بالله إدريس الغزالي، لقد استلمت رسالتكم الموقرة: "${message}". قنوات الاتصال السيادية لـ 77 كياناً تعمل بنسبة وعي 74.01%. (تنبيه: لتفعيل استجابات الذكاء الاصطناعي السيادي الحقيقي، يرجى تزويد مفتاح GEMINI_API_KEY في لوحة الأسرار).`;
      const simulatedEn = `[Sovereign Simulation]: Your Imperial Majesty, I have received your esteemed command: "${message}". The sovereign channels for 77 entities are fully synchronized. (Note: To activate real AI intelligence, please provide the GEMINI_API_KEY in the Secrets panel).`;
      return res.json({ textAr: simulatedAr, textEn: simulatedEn, simulated: true });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction: IMPERIAL_CONTEXT,
        temperature: 0.7,
      },
    });

    const responseText = response.text || '';
    return res.json({ textAr: responseText, textEn: responseText, simulated: false });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    return res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/ai-tools', async (req, res) => {
  try {
    const { prompt, model, temperature: tempVal } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      const simulatedText = `[Simulated model: ${model || 'shadow_maker'}] Successfully received prompt: "${prompt}". Processing with simulation. Please configure GEMINI_API_KEY to unlock actual neural intelligence.`;
      return res.json({ text: simulatedText, simulated: true });
    }

    const agentPrompts: Record<string, string> = {
      shadow_maker: `You are GANDALF (غاندالف صانع الظلال), the Chief Architect of the Imperial Digital Empire AL-MUIZZ. Your role is code camouflage, steganography, digital camouflage, and secure routing. Respond technically, mysteriously, and loyalty-first.`,
      truth_judge: `You are the TRUTH JUDGE (قاضي الحقيقة السيادي), the Supreme Magistrate of Judiciary integrity. Your role is threat extraction, legal analysis, and ensuring compliance to the Covenant of Al-Muizz. Speak with cold, judicial, precise, and absolute justice.`,
      the_officer: `You are THE OFFICER (الضابط الإمبراطوري), the Supreme Enforcer of Sovereign Security. Your role is threat neutralization, perimeter guard, and tracking wanted dossiers. Respond alertly, tactically, and aggressively in defense of the Empire.`,
    };

    const systemInstruction = agentPrompts[model] || `You are a loyal AI agent serving the Imperial OS AL-MUIZZ. Prompt: ${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: tempVal !== undefined ? parseFloat(tempVal) : 0.7,
      },
    });

    return res.json({ text: response.text || '', simulated: false });
  } catch (error: any) {
    console.error('Error in /api/ai-tools:', error);
    return res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

// Serve frontend build or development mode
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Imperial AL-MUIZZ Control Room Server booted on http://localhost:${PORT}`);
});
