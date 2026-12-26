import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';

function mcpDevApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'portfolio-mcp-dev-api',
    configureServer(server) {
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
      }
      if (env.GEMINI_MODEL && !process.env.GEMINI_MODEL) {
        process.env.GEMINI_MODEL = env.GEMINI_MODEL;
      }

      const mount = (routePath: string, modulePath: string) => {
        server.middlewares.use(routePath, async (req: IncomingMessage, res: ServerResponse) => {
          try {
            const mod = await server.ssrLoadModule(modulePath);
            const handler = mod.default as (
              req: IncomingMessage,
              res: {
                setHeader: (name: string, value: string) => void;
                status: (code: number) => unknown;
                json: (payload: unknown) => void;
                end: (chunk?: string) => void;
              }
            ) => Promise<void>;

            const shimRes = {
              setHeader(name: string, value: string) {
                res.setHeader(name, value);
              },
              status(code: number) {
                res.statusCode = code;
                return shimRes;
              },
              json(payload: unknown) {
                if (!res.getHeader('Content-Type')) {
                  res.setHeader('Content-Type', 'application/json');
                }
                res.end(JSON.stringify(payload));
              },
              end(chunk?: string) {
                res.end(chunk);
              },
            };

            await handler(req, shimRes);
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Internal dev API error',
              })
            );
          }
        });
      };

      mount('/api/mcp', '/api/mcp.ts');
      mount('/api/agent', '/api/agent.ts');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), mcpDevApiPlugin(env)],
    server: {
      port: 5173,
      open: false,
    },
  };
});
