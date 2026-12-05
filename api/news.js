/**
 * AURUM NEWS — NewsData.io Secure Proxy (Vercel Serverless & Express compatible)
 * Oculta NEWSDATA_API_KEY en el servidor, gestiona caché en memoria (15 min TTL)
 * y Cabeceras Edge Cache para Vercel.
 */

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutos
const REQUEST_TIMEOUT_MS = 10000;
const serverCache = new Map();

const ERROR_MESSAGES = {
  401: {
    es: 'Clave de API inválida o no autorizada. Verifica NEWSDATA_API_KEY.',
    en: 'Invalid or unauthorized API key. Please check NEWSDATA_API_KEY.',
    fr: 'Clé API invalide ou non autorisée. Vérifiez NEWSDATA_API_KEY.'
  },
  403: {
    es: 'Acceso denegado por NewsData.io. Revisa los permisos de tu plan.',
    en: 'Access denied by NewsData.io. Please check your plan permissions.',
    fr: 'Accès refusé par NewsData.io. Vérifiez les autorisations de votre forfait.'
  },
  422: {
    es: 'Parámetros de búsqueda no válidos para la API de noticias.',
    en: 'Invalid query parameters sent to the news API.',
    fr: 'Paramètres de requête invalides pour l’API d’actualités.'
  },
  429: {
    es: 'Se alcanzó el límite de peticiones de la API. Mostrando catálogo de respaldo.',
    en: 'API rate limit reached. Falling back to curated catalog.',
    fr: 'Limite de requêtes API atteinte. Basculement vers le catalogue de secours.'
  },
  500: {
    es: 'Error interno al consultar el proveedor de noticias.',
    en: 'Internal error while querying the news provider.',
    fr: 'Erreur interne lors de la consultation du fournisseur d’actualités.'
  },
  504: {
    es: 'Tiempo de espera agotado al conectar con NewsData.io.',
    en: 'Gateway timeout while connecting to NewsData.io.',
    fr: 'Délai d’attente dépassé lors de la connexion à NewsData.io.'
  }
};

function getLocalizedError(status, uiLang = 'es') {
  const lang = ['es', 'en', 'fr'].includes(uiLang) ? uiLang : 'es';
  const entry = ERROR_MESSAGES[status] || ERROR_MESSAGES[500];
  return entry[lang];
}

function getCachedEntry(key) {
  const cached = serverCache.get(key);
  if (!cached) return null;
  if (Date.now() - cached.timestamp > CACHE_TTL_MS) {
    serverCache.delete(key);
    return null;
  }
  return cached.data;
}

module.exports = async function newsHandler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const uiLang = (req.query.uiLang || 'es').toString().toLowerCase();
  const apiKey = process.env.NEWSDATA_API_KEY;

  if (!apiKey || apiKey === 'tu_clave_aqui' || apiKey.trim() === '') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      status: 'demo',
      demoMode: true,
      totalResults: 0,
      results: [],
      nextPage: null,
      message: getLocalizedError(401, uiLang)
    });
  }

  const { category, q, country, language, image, page } = req.query;

  const params = new URLSearchParams();
  params.set('apikey', apiKey.trim());

  if (category && category !== 'all') {
    params.set('category', String(category));
  }
  if (q && String(q).trim() !== '') {
    params.set('q', String(q).trim());
  }
  if (country && country !== 'all') {
    params.set('country', String(country));
  }
  if (language && language !== 'all') {
    params.set('language', String(language));
  }
  if (image === '1' || image === 'true') {
    params.set('image', '1');
  }
  if (page && String(page).trim() !== '') {
    params.set('page', String(page).trim());
  }

  const cacheKey = params.toString().replace(apiKey.trim(), '***');
  const cachedData = getCachedEntry(cacheKey);
  if (cachedData) {
    res.setHeader('X-Aurum-Cache', 'HIT');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({ ...cachedData, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstreamUrl = `https://newsdata.io/api/1/latest?${params.toString()}`;
    const response = await fetch(upstreamUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'AurumNewsEditorial/1.0'
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const status = [401, 403, 422, 429, 500, 504].includes(response.status)
        ? response.status
        : 500;
      const bodyText = await response.text().catch(() => '');
      return res.status(status).json({
        status: 'error',
        code: status,
        demoFallback: status === 429 || status === 401 || status === 403,
        message: getLocalizedError(status, uiLang),
        detail: bodyText ? bodyText.slice(0, 200) : undefined
      });
    }

    const data = await response.json();
    const payload = {
      status: data.status || 'success',
      demoMode: false,
      totalResults: data.totalResults || 0,
      results: Array.isArray(data.results) ? data.results : [],
      nextPage: data.nextPage || null
    };

    serverCache.set(cacheKey, {
      timestamp: Date.now(),
      data: payload
    });

    res.setHeader('X-Aurum-Cache', 'MISS');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({ ...payload, cached: false });
  } catch (error) {
    clearTimeout(timeoutId);
    const isTimeout = error && error.name === 'AbortError';
    const status = isTimeout ? 504 : 500;
    return res.status(status).json({
      status: 'error',
      code: status,
      demoFallback: true,
      message: getLocalizedError(status, uiLang)
    });
  }
};
