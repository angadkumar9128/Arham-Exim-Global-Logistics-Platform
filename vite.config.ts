import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const translationApiPlugin = () => ({
  name: 'translation-api-dev',
  configureServer(server: any) {
    server.middlewares.use('/api/translate', (req: any, res: any, next: any) => {
      if (req.method !== 'POST') {
        next();
        return;
      }

      let rawBody = '';
      req.on('data', (chunk: Buffer) => {
        rawBody += chunk.toString();
      });

      req.on('end', async () => {
        try {
          const { text, target } = JSON.parse(rawBody || '{}');

          if (!text || !target) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing parameters' }));
            return;
          }

          const response = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
              target
            )}&dt=t&q=${encodeURIComponent(text)}`
          );

          if (!response.ok) {
            res.statusCode = 503;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'External translation service failed' }));
            return;
          }

          const data = await response.json();
          const translated = Array.isArray(data?.[0])
            ? data[0].map((item: any) => item?.[0] || '').join('')
            : text;

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ translated }));
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Translation failed' }));
        }
      });
    });
  }
});

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), translationApiPlugin()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
