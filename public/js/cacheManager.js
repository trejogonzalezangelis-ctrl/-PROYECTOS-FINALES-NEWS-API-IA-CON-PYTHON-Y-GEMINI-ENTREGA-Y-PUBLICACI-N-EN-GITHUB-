/**
 * AURUM NEWS — NewsCacheManager
 * Paginador inteligente de 16 noticias por página, acumulación continua con cursor nextPage
 * (máximo 5 intentos), deduplicación por article_id/link, caché RAM + sessionStorage con TTL 15 min.
 */

class NewsCacheManager {
  constructor() {
    this.PAGE_SIZE = 16;
    this.CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutos
    this.MAX_ACCUMULATION_ATTEMPTS = 5;
    this.memoryStore = new Map();
    this.storagePrefix = 'aurum_cache_v1_';
  }

  /**
   * Recorta estrictamente a un máximo de palabras con elipsis.
   */
  static truncateToWords(text, maxWords = 20) {
    if (!text || typeof text !== 'string') return '';
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const words = clean.split(' ');
    if (words.length <= maxWords) return clean;
    return `${words.slice(0, maxWords).join(' ')}...`;
  }

  buildFilterKey(filters) {
    return JSON.stringify({
      category: filters.category || 'top',
      q: (filters.q || '').trim().toLowerCase(),
      country: filters.country || 'all',
      language: filters.language || 'all',
      image: Boolean(filters.image)
    });
  }

  getBucket(filterKey) {
    const now = Date.now();
    const inMem = this.memoryStore.get(filterKey);
    if (inMem && now - inMem.timestamp <= this.CACHE_TTL_MS) {
      return inMem;
    }

    try {
      const raw = sessionStorage.getItem(this.storagePrefix + filterKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && now - parsed.timestamp <= this.CACHE_TTL_MS) {
          this.memoryStore.set(filterKey, parsed);
          return parsed;
        }
        sessionStorage.removeItem(this.storagePrefix + filterKey);
      }
    } catch {
      // Ignorar si sessionStorage no está disponible o lleno
    }

    return {
      timestamp: now,
      articles: [],
      nextPage: null,
      exhausted: false,
      demoMode: false
    };
  }

  saveBucket(filterKey, bucket) {
    bucket.timestamp = Date.now();
    this.memoryStore.set(filterKey, bucket);
    try {
      sessionStorage.setItem(this.storagePrefix + filterKey, JSON.stringify(bucket));
    } catch {
      // Ignorar cuota excedida en sessionStorage
    }
  }

  clearAll() {
    this.memoryStore.clear();
    try {
      const keysToRemove = [];
      for (let i = 0; i < sessionStorage.length; i += 1) {
        const key = sessionStorage.key(i);
        if (key && key.startsWith(this.storagePrefix)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((k) => sessionStorage.removeItem(k));
    } catch {
      // Ignorar
    }
  }

  deduplicateAndAppend(existing, incoming) {
    const seen = new Set(
      existing.map((item) => item.article_id || item.link || item.title)
    );
    const merged = [...existing];

    for (const item of incoming) {
      const uid = item.article_id || item.link || item.title;
      if (!uid || seen.has(uid)) continue;
      seen.add(uid);
      merged.push(item);
    }
    return merged;
  }

  getMockArticles(filters) {
    const catalog = Array.isArray(window.AURUM_MOCK_NEWS) ? window.AURUM_MOCK_NEWS : [];
    const cat = filters.category || 'top';
    const query = (filters.q || '').trim().toLowerCase();

    let filtered = catalog.filter((item) => {
      const cats = Array.isArray(item.category) ? item.category : [item.category];
      const matchesCat = cat === 'top' || cat === 'all' || cats.includes(cat);
      const matchesQuery =
        !query ||
        (item.title && item.title.toLowerCase().includes(query)) ||
        (item.description && item.description.toLowerCase().includes(query)) ||
        (item.content && item.content.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    // Si una categoría específica tiene pocos artículos en el catálogo base, completamos con top
    if (filtered.length < this.PAGE_SIZE && !query) {
      const extras = catalog.filter((c) => !filtered.includes(c));
      filtered = [...filtered, ...extras].slice(0, Math.max(this.PAGE_SIZE, filtered.length));
    }

    return filtered;
  }

  async getPage(filters, pageNumber = 1, uiLang = 'es') {
    const filterKey = this.buildFilterKey(filters);
    const bucket = this.getBucket(filterKey);
    const startIdx = (pageNumber - 1) * this.PAGE_SIZE;
    const endIdx = pageNumber * this.PAGE_SIZE;

    // Si ya está completo en caché, servir instantáneamente con 0 créditos gastados
    if (bucket.articles.length >= endIdx || (bucket.exhausted && bucket.articles.length > 0)) {
      return {
        articles: bucket.articles.slice(startIdx, endIdx),
        totalCached: bucket.articles.length,
        hasMore: !bucket.exhausted || bucket.articles.length > endIdx,
        fromCache: true,
        demoMode: bucket.demoMode,
        errorMessage: null
      };
    }

    let attempts = 0;
    let fromApi = false;
    let errorMessage = null;

    while (
      bucket.articles.length < endIdx &&
      !bucket.exhausted &&
      attempts < this.MAX_ACCUMULATION_ATTEMPTS
    ) {
      attempts += 1;
      const params = new URLSearchParams();
      if (filters.category) params.set('category', filters.category);
      if (filters.q) params.set('q', filters.q);
      if (filters.country && filters.country !== 'all') params.set('country', filters.country);
      if (filters.language && filters.language !== 'all') params.set('language', filters.language);
      if (filters.image) params.set('image', '1');
      if (bucket.nextPage) params.set('page', bucket.nextPage);
      params.set('uiLang', uiLang);

      try {
        const res = await fetch(`/api/news?${params.toString()}`);
        const data = await res.json();

        if (data.demoMode || data.demoFallback) {
          bucket.demoMode = true;
          bucket.articles = this.getMockArticles(filters);
          bucket.exhausted = true;
          errorMessage = data.demoFallback ? data.message : null;
          break;
        }

        if (!res.ok || data.status === 'error') {
          errorMessage = data.message || 'Error al cargar noticias';
          bucket.exhausted = true;
          break;
        }

        fromApi = true;
        const incoming = Array.isArray(data.results) ? data.results : [];
        bucket.articles = this.deduplicateAndAppend(bucket.articles, incoming);
        bucket.nextPage = data.nextPage || null;

        if (!bucket.nextPage || incoming.length === 0) {
          bucket.exhausted = true;
        }
      } catch {
        // En caso de error de red local, activar respaldo curado
        bucket.demoMode = true;
        bucket.articles = this.getMockArticles(filters);
        bucket.exhausted = true;
        break;
      }
    }

    this.saveBucket(filterKey, bucket);

    return {
      articles: bucket.articles.slice(startIdx, endIdx),
      totalCached: bucket.articles.length,
      hasMore: !bucket.exhausted || bucket.articles.length > endIdx,
      fromCache: !fromApi && !bucket.demoMode,
      demoMode: bucket.demoMode,
      errorMessage
    };
  }
}

window.NewsCacheManager = NewsCacheManager;
