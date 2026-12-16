/**
 * One-shot receiver for scripts/ui-content-crawl.js.
 * Listens on 127.0.0.1 only, writes the first POSTed crawl to the given file, then exits.
 *
 *   node scripts/ui-crawl-receiver.cjs docs/validation/ui-content-baseline.json [port]
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const out = process.argv[2];
const port = Number(process.argv[3] || 3999);
if (!out) {
  console.error('usage: node scripts/ui-crawl-receiver.cjs <output.json> [port]');
  process.exit(2);
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.end();
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end();
  }
  let body = '';
  req.setEncoding('utf8');
  req.on('data', chunk => (body += chunk));
  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, JSON.stringify(data, null, 2) + '\n');
      res.end('saved');
      const counts = Object.entries(data.languages).map(([k, v]) => `${k}=${v.texts.length}`).join(' ');
      console.log(`saved ${out} (${counts})`);
      server.close(() => process.exit(0));
    } catch (e) {
      res.statusCode = 400;
      res.end(String(e.message));
    }
  });
});

server.listen(port, '127.0.0.1', () => console.log(`waiting on http://127.0.0.1:${port}`));
