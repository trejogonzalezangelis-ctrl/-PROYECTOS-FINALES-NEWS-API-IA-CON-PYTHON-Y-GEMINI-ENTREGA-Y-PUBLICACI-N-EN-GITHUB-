/**
 * AURUM NEWS — Extractor de Artículo Completo (Vercel Serverless & Express compatible)
 * Obtiene el HTML de la URL original, limpia scripts, estilos, cookies y anuncios,
 * y extrae párrafos legibles y autor para lectura editorial enriquecida en el modal.
 */

const ARTICLE_CACHE_TTL_MS = 15 * 60 * 1000;
const FETCH_TIMEOUT_MS = 9000;
const articleCache = new Map();

function decodeHtmlEntities(text) {
  if (!text) return '';
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&lsquo;|&rsquo;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '));
}

function isNoiseParagraph(text) {
  if (!text || text.length < 45) return true;
  const lower = text.toLowerCase();
  const noisePatterns = [
    'cookie',
    'política de privacidad',
    'privacy policy',
    'politique de confidentialité',
    'aceptar todas',
    'accept all',
    'suscríbete',
    'subscribe now',
    'iniciar sesión',
    'sign in',
    'javascript',
    'todos los derechos reservados',
    'all rights reserved',
    'tous droits réservés',
    'publicidad',
    'advertisement'
  ];
  return noisePatterns.some((pattern) => lower.includes(pattern)) && text.length < 180;
}

function extractAuthor(html) {
  const metaPatterns = [
    /<meta[^>]+name=["']author["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']author["']/i,
    /<meta[^>]+property=["']article:author["'][^>]+content=["']([^"']+)["']/i,
    /"author"\s*:\s*\{[^}]*"name"\s*:\s*"([^"]+)"/i
  ];
  for (const regex of metaPatterns) {
    const match = html.match(regex);
    if (match && match[1]) {
      const candidate = decodeHtmlEntities(match[1]);
      if (candidate.length >= 2 && candidate.length <= 80 && !candidate.startsWith('http')) {
        return candidate;
      }
    }
  }
  return null;
}

function extractCleanArticle(html) {
  const author = extractAuthor(html);

  // Eliminar bloques no editoriales
  let cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ');

  // Priorizar bloque <article> o <main> si existe
  const articleMatch = cleaned.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const mainMatch = cleaned.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const targetHtml = (articleMatch && articleMatch[1]) || (mainMatch && mainMatch[1]) || cleaned;

  const paragraphMatches = targetHtml.match(/<p[^>]*>([\s\S]*?)<\/p>/gi) || [];
  const seen = new Set();
  const paragraphs = [];

  for (const pTag of paragraphMatches) {
    const text = stripTags(pTag);
    if (isNoiseParagraph(text)) continue;
    if (seen.has(text)) continue;
    seen.add(text);
    paragraphs.push(text);
    if (paragraphs.length >= 24) break;
  }

  return { author, paragraphs };
}

module.exports = async function articleFullHandler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const rawUrl = req.query.url;
  if (!rawUrl) {
    return res.status(400).json({ ok: false, error: 'Missing url parameter', paragraphs: [] });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(String(rawUrl));
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Invalid protocol');
    }
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid URL', paragraphs: [] });
  }

  const cacheKey = parsedUrl.toString();
  const cached = articleCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp <= ARTICLE_CACHE_TTL_MS) {
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return res.status(200).json({ ...cached.data, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(cacheKey, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8,fr;q=0.7'
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return res.status(200).json({
        ok: false,
        status: response.status,
        author: null,
        paragraphs: []
      });
    }

    const html = await response.text();
    const extracted = extractCleanArticle(html);
    const payload = {
      ok: extracted.paragraphs.length > 0,
      author: extracted.author,
      paragraphs: extracted.paragraphs
    };

    articleCache.set(cacheKey, { timestamp: Date.now(), data: payload });
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return res.status(200).json({ ...payload, cached: false });
  } catch (error) {
    clearTimeout(timeoutId);
    return res.status(200).json({
      ok: false,
      error: error && error.name === 'AbortError' ? 'Timeout' : 'Fetch failed',
      author: null,
      paragraphs: []
    });
  }
};
