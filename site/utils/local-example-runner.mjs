import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

export function localExampleRunner(root, host) {
  async function configure({ httpServer, middlewares }) {
    if (!httpServer) return;
    const html = await readFile(resolve(root, 'public/example-runner.html'), 'utf8');
    const runner = createServer((request, response) => {
      if (request.url !== '/example-runner.html' || !httpServer.listening) {
        response.writeHead(404).end();
        return;
      }
      const editorOrigin = `http://${host}:${httpServer.address().port}`;
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(html.replace('<meta name="l7-editor-origin">', `<meta name="l7-editor-origin" content="${editorOrigin}">`));
    });
    await once(runner.listen(0, host), 'listening');
    httpServer.once('close', () => runner.close());
    middlewares.use('/example-runner-url', (_request, response) => {
      response.writeHead(200, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' });
      response.end(`http://${host}:${runner.address().port}/example-runner.html`);
    });
  }

  return { name: 'l7-local-example-runner', configureServer: configure, configurePreviewServer: configure };
}
