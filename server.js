import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderBloggerTheme, validateBloggerXml } from './blogger-renderer.js';
import { buildFeedJson } from './sample-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const THEME_XML_PATH = path.join(__dirname, 'theme.xml');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '2mb' }));

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function readThemeXml() {
  return fs.readFile(THEME_XML_PATH, 'utf8');
}

function renderErrorPage(errors) {
  const safeErrors = errors.map((e) => escapeHtml(e)).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>theme.xml Parse Error</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; padding: 32px; background: #fef2f2; color: #7f1d1d; }
    h1 { font-size: 20px; margin-bottom: 12px; }
    pre { background: #fff; border: 1px solid #fecaca; padding: 16px; border-radius: 6px; overflow: auto; font-size: 13px; color: #991b1b; }
  </style>
</head>
<body>
  <h1>Unable to render theme.xml</h1>
  <pre>${safeErrors}</pre>
</body>
</html>`;
}

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'studio.html'));
});

app.get('/preview.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'preview.html'));
});

app.get('/theme.xml', async (req, res) => {
  try {
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="theme.xml"');
    }
    res.type('application/xml').sendFile(THEME_XML_PATH);
  } catch (err) {
    res.status(500).send('Failed to load theme.xml');
  }
});

app.get('/README.md', (_req, res) => {
  res.type('text/markdown').sendFile(path.join(__dirname, 'README.md'));
});

app.get('/feeds/posts/default/-/:label', (req, res) => {
  res.json(
    buildFeedJson({
      label: req.params.label,
      q: typeof req.query.q === 'string' ? req.query.q : '',
      maxResults: req.query['max-results'],
    })
  );
});

app.get('/feeds/posts/default', (req, res) => {
  res.json(
    buildFeedJson({
      q: typeof req.query.q === 'string' ? req.query.q : '',
      maxResults: req.query['max-results'],
    })
  );
});

app.get('/__mock-comment-form', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; padding: 16px; background: #f8fafc; color: #334155; }
    .box { background: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 18px; }
    h4 { margin: 0 0 8px; font-size: 14px; color: #0f172a; }
    p { margin: 0 0 12px; font-size: 12.5px; color: #64748b; }
    textarea { width: 100%; box-sizing: border-box; height: 96px; border: 1px solid #cbd5e1; border-radius: 5px; padding: 10px; font-family: inherit; font-size: 13px; resize: vertical; }
    button { margin-top: 10px; background: #0071e3; color: #fff; border: none; border-radius: 980px; padding: 8px 18px; font-weight: 600; font-size: 12.5px; cursor: pointer; }
    button:hover { background: #0077ed; }
    .note { margin-top: 10px; font-size: 12px; color: #059669; display: none; }
  </style>
</head>
<body>
  <div class="box">
    <h4>Leave a comment</h4>
    <p>Simulated Blogger comment iframe (on your live blog, Blogger loads your Google account comment box here).</p>
    <textarea placeholder="Write a comment..."></textarea>
    <button type="button" onclick="document.getElementById('note').style.display='block'">Preview Publish</button>
    <div id="note" class="note">Preview only — comments aren't submitted outside Blogger.</div>
  </div>
</body>
</html>`);
});

app.get('/live', async (req, res) => {
  try {
    const xml = await readThemeXml();
    const viewParam = typeof req.query.view === 'string' ? req.query.view : 'home';
    const postParam = typeof req.query.post === 'string' ? req.query.post : 'dia-browser';
    const labelParam = typeof req.query.label === 'string' ? req.query.label : '';
    const qParam = typeof req.query.q === 'string' ? req.query.q : '';

    const result = renderBloggerTheme(xml, {
      view: qParam ? 'search' : viewParam,
      post: postParam,
      label: labelParam,
      q: qParam,
    });

    if (!result.ok) {
      return res.status(400).type('html').send(renderErrorPage(result.errors));
    }

    return res.type('html').send(result.html);
  } catch (err) {
    return res.status(500).type('html').send(renderErrorPage([err instanceof Error ? err.message : String(err)]));
  }
});

app.get('/search/label/:label', (req, res) => {
  res.redirect(`/live?view=label&label=${encodeURIComponent(req.params.label)}`);
});

app.get('/search', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  res.redirect(`/live?view=search&q=${encodeURIComponent(q)}`);
});

app.get('/api/theme-xml', async (_req, res) => {
  try {
    const xml = await readThemeXml();
    const validation = validateBloggerXml(xml);
    return res.json({ xml, ...validation });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Failed to read theme.xml' });
  }
});

app.post('/api/render-xml', (req, res) => {
  const xml = typeof req.body?.xml === 'string' ? req.body.xml : '';
  const view = typeof req.body?.view === 'string' ? req.body.view : 'home';
  const post = typeof req.body?.post === 'string' ? req.body.post : 'dia-browser';

  if (!xml.trim()) {
    return res.status(400).json({ ok: false, errors: ['XML content is empty.'] });
  }

  const result = renderBloggerTheme(xml, { view, post });
  return res.status(result.ok ? 200 : 400).json(result);
});

app.post('/api/theme-xml', async (req, res) => {
  const xml = typeof req.body?.xml === 'string' ? req.body.xml : '';
  if (!xml.trim()) {
    return res.status(400).json({ ok: false, errors: ['XML content is empty.'] });
  }

  const validation = validateBloggerXml(xml);
  if (!validation.valid) {
    return res.status(400).json({ ok: false, errors: validation.errors, warnings: validation.warnings });
  }

  try {
    await fs.writeFile(THEME_XML_PATH, xml, 'utf8');
    return res.json({ ok: true, warnings: validation.warnings });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Failed to write theme.xml' });
  }
});

app.use((_req, res) => {
  res.redirect('/');
});

app.listen(PORT, HOST, () => {
  console.log(`Quickfever Live Theme Studio running at http://${HOST}:${PORT}`);
});
