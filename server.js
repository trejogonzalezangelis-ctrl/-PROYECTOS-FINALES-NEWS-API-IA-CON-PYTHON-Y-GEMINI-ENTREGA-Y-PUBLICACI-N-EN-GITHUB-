/**
 * AURUM NEWS — Servidor Local Express
 * Sirve el frontend estático desde public/ y expone los endpoints /api/health,
 * /api/news y /api/article-full reutilizando los handlers serverless.
 */

require('dotenv').config();
const path = require('path');
const express = require('express');

const newsHandler = require('./api/news');
const articleFullHandler = require('./api/article-full');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  const apiKey = process.env.NEWSDATA_API_KEY;
  const hasApiKey = Boolean(apiKey && apiKey.trim() !== '' && apiKey !== 'tu_clave_aqui');

  res.status(200).json({
    ok: true,
    service: 'AURUM NEWS — The Gold Standard in Global Journalism',
    version: '1.0.0',
    hasApiKey,
    mode: hasApiKey ? 'live' : 'demo',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/news', newsHandler);
app.get('/api/article-full', articleFullHandler);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  const apiKey = process.env.NEWSDATA_API_KEY;
  const hasKey = Boolean(apiKey && apiKey.trim() !== '' && apiKey !== 'tu_clave_aqui');
  console.log('====================================================================');
  console.log('  AURUM NEWS — The Gold Standard in Global Journalism');
  console.log(`  Servidor activo en: http://localhost:${PORT}`);
  console.log(`  Health check:       http://localhost:${PORT}/api/health`);
  console.log(`  Modo de operación:  ${hasKey ? 'LIVE (NewsData.io API)' : 'DEMO (Catálogo curado)'}`);
  console.log('====================================================================');
});
