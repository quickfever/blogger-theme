import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.get(['/', '/preview.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'preview.html'));
});

app.get('/theme.xml', (_req, res) => {
  res.type('application/xml').sendFile(path.join(__dirname, 'theme.xml'));
});

app.get('/README.md', (_req, res) => {
  res.type('text/markdown').sendFile(path.join(__dirname, 'README.md'));
});

app.use((_req, res) => {
  res.redirect('/');
});

app.listen(PORT, HOST, () => {
  console.log(`Quickfever Theme Preview running at http://${HOST}:${PORT}`);
});
