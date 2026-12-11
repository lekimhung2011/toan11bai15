import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { LESSON_15_DATA } from './src/data/lesson15Data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const TUTOR_MODEL = 'gemini-4-hydrogen';

interface IncomingMessage {
  role: 'user' | 'model';
  content: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractStatusCode(err: unknown): number {
  if (typeof err === 'object' && err !== null) {
    const rec = err as { status?: unknown; code?: unknown };
    if (typeof rec.status === 'number') return rec.status;
    if (typeof rec.code === 'number') return rec.code;
  }
  return 500;
}

async function sendWithRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const status = extractStatusCode(err);
      const retryable = status === 429 || status === 503 || status === 502 || status === 504;
      if (!retryable || attempt === maxAttempts) {
        throw err;
      }
      await sleep(350 * Math.pow(2, attempt - 1));
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/tutor', async (req: Request, res: Response) => {
    const body = req.body as { lang?: unknown; messages?: unknown } | null;
    const lang: 'vi' | 'en' = body?.lang === 'en' ? 'en' : 'vi';

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'API_KEY_NOT_CONFIGURED',
        error:
          lang === 'en'
            ? 'AI Tutor API key is not configured on the server.'
            : 'Khoá dịch vụ Gia sư AI chưa được cấu hình trên máy chủ.',
      });
      return;
    }

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({
        code: 'INVALID_REQUEST',
        error: lang === 'en' ? 'Please enter a message.' : 'Vui lòng nhập nội dung câu hỏi.',
      });
      return;
    }

    const sanitized: IncomingMessage[] = [];
    for (const item of body.messages.slice(-24)) {
      if (typeof item !== 'object' || item === null) continue;
      const rec = item as { role?: unknown; content?: unknown };
      if ((rec.role === 'user' || rec.role === 'model') && typeof rec.content === 'string') {
        const trimmed = rec.content.trim().slice(0, 4000);
        if (trimmed) {
          sanitized.push({ role: rec.role, content: trimmed });
        }
      }
    }

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      res.status(400).json({
        code: 'INVALID_REQUEST',
        error: lang === 'en' ? 'Last message must come from the student.' : 'Tin nhắn cuối phải từ học sinh.',
      });
      return;
    }

    const lastMessage = sanitized[sanitized.length - 1].content;
    const history = sanitized.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }));

    const systemInstruction = LESSON_15_DATA.tutor.systemPrompt[lang];

    try {
      const response = await sendWithRetry(async () => {
        const chat = ai.chats.create({
          model: TUTOR_MODEL,
          history,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          },
        });
        return chat.sendMessage({ message: lastMessage });
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          code: 'EMPTY_RESPONSE',
          error:
            lang === 'en'
              ? 'The tutor returned an empty response. Please try asking again.'
              : 'Gia sư chưa trả lời được câu này. Em hãy thử gửi lại nhé.',
        });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const status = extractStatusCode(err);
      if (status === 401 || status === 403) {
        res.status(502).json({
          code: 'PERMISSION_DENIED',
          error:
            lang === 'en'
              ? 'The server API key could not access the tutor service. Please check Settings > Secrets.'
              : 'Khoá dịch vụ không được phép truy cập Gia sư AI. Vui lòng kiểm tra mục Settings > Secrets.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          code: 'RESOURCE_EXHAUSTED',
          error:
            lang === 'en'
              ? 'Too many requests right now. Please wait a moment and try again.'
              : 'Hiện có quá nhiều lượt hỏi. Em hãy đợi một chút rồi thử lại nhé.',
        });
        return;
      }
      if (status === 404) {
        res.status(502).json({
          code: 'NOT_FOUND',
          error:
            lang === 'en'
              ? 'Tutor service endpoint is temporarily unavailable.'
              : 'Mô hình Gia sư AI tạm thời không khả dụng.',
        });
        return;
      }
      res.status(500).json({
        code: 'UPSTREAM_ERROR',
        error:
          lang === 'en'
            ? 'Could not reach the tutor service right now. Please try again.'
            : 'Không thể kết nối tới Gia sư AI lúc này. Em hãy thử lại sau giây lát.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
