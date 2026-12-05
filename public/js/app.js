/**
 * AURUM NEWS — Controlador Principal (app.js)
 * UI Reactiva, i18n (ES/EN/FR), Traducción Automática de Artículos,
 * Extractor Completo, WebView Seguro y Motor TTS Multiidioma (Estándar JPV Pro).
 */

(() => {
  const cacheManager = new window.NewsCacheManager();

  const I18N = {
    es: {
      searchPlaceholder: 'Buscar noticias, temas o fuentes...',
      filterCountry: 'País',
      countryAll: '🌎 Todos los países',
      filterLang: 'Idioma noticias',
      langAll: '🌐 Todos',
      withPhoto: 'Con Foto',
      catTop: 'Principales',
      catBusiness: 'Negocios',
      catTechnology: 'Tecnología',
      catScience: 'Ciencia',
      catHealth: 'Salud',
      catSports: 'Deportes',
      catEntertainment: 'Entretenimiento',
      catWorld: 'Mundo',
      savedTab: 'Guardadas',
      savedEditionTitle: 'Noticias Guardadas',
      saveBtn: '☆ Guardar',
      savedBtn: '★ Guardada',
      savedEmpty: 'No tienes noticias guardadas todavía. Pulsa "Guardar" en cualquier noticia para leerla más tarde.',
      breakingLabel: 'ÚLTIMA HORA',
      demoBannerText:
        'Modo Demostración activo: mostrando catálogo editorial curado. Configura NEWSDATA_API_KEY en tu archivo .env para conectar noticias en vivo.',
      editionTitle: 'Edición Global',
      refreshBtn: '↻ Actualizar edición',
      dispatches: 'despachos editoriales',
      readMore: 'Leer más',
      minRead: 'min de lectura',
      prevPage: '← Anterior',
      nextPage: 'Siguiente →',
      noResults: 'No se encontraron noticias para los filtros seleccionados.',
      justNow: 'Hace unos segundos',
      minutesAgo: (m) => `Hace ${m} min`,
      hoursAgo: (h) => `Hace ${h} h`,
      yesterday: 'Ayer',
      daysAgo: (d) => `Hace ${d} días`,
      tabFull: '📰 Noticia Completa',
      tabWeb: '🌐 Vista Web',
      goOfficialSource: 'Ir a la fuente oficial ↗',
      closeBtn: '✕ Cerrar',
      ttsReady: 'Narración por voz lista',
      ttsSpeaking: 'Narrando artículo...',
      ttsPaused: 'Narración en pausa',
      ttsEnded: 'Lectura finalizada',
      ttsUnsupported: 'Tu navegador no soporta síntesis de voz',
      ttsListen: '▶ Escuchar',
      ttsPause: '⏸ Pausar',
      ttsResume: '⏯ Reanudar',
      ttsStop: '⏹ Detener',
      keyTakeawaysTitle: '✦ Puntos Clave · Key Takeaways',
      shareNative: 'Compartir',
      copyLink: 'Copiar enlace',
      copiedLink: '¡Enlace copiado!',
      reloadWeb: '↻ Recargar',
      webviewBlockedTitle: 'Este medio restringe la vista incrustada',
      webviewBlockedDesc:
        'Por políticas de seguridad (X-Frame-Options o CSP) del portal de origen, la vista WebView no puede mostrarse dentro de un marco. Puedes leer el artículo completo en nuestra vista editorial o abrir el sitio oficial.',
      backToFullReading: '📰 Volver a lectura completa',
      sourceLabel: 'Fuente',
      authorLabel: 'Autor',
      dateLabel: 'Fecha',
      wordsLabel: 'Palabras',
      readTimeLabel: 'Lectura',
      staffWriter: 'Redacción Editorial',
      loadingFullArticle: 'Extrayendo texto editorial completo desde la fuente...',
      translatedFrom: (orig, target) =>
        `Lectura y narración adaptadas automáticamente del idioma original (${orig.toUpperCase()}) a ${target.toUpperCase()}.`,
      authorEyebrow: 'AUTORÍA OFICIAL & ARQUITECTURA DE SOFTWARE',
      authorBio:
        'Ingeniero en Sistemas y Computación (Universidad O&M), con Postgrado en Ingeniería de Software y Maestría en Sistemas Mención Gerencial. Con más de 15 años de experiencia en tecnología, docencia universitaria, analítica de datos e innovación digital, y creador de la comunidad tecnológica @JuancitoDevV.',
      techEcosystemTitle: 'Ecosistema Tecnológico & Stack de Ingeniería',
      techDataTitle: 'Datos & BI',
      techAiTitle: 'IA & Despliegue',
      ytCardTitle: 'Aprende Desarrollo Full-Stack, Datos e IA en @JuancitoDevV',
      ytCardDesc:
        'Tutoriales prácticos, arquitectura de APIs, analítica avanzada con Power BI, SQL y proyectos reales paso a paso.',
      ytCardBtn: '▶ Ir al Canal Oficial',
      footerCopy:
        '© 2026 Ing. Juancito Peña Vizcaíno · Todos los derechos reservados · Accesibilidad WCAG 2.2 AAA',
      backToTop: '↑ Volver arriba'
    },
    en: {
      searchPlaceholder: 'Search news, topics or sources...',
      filterCountry: 'Country',
      countryAll: '🌎 All countries',
      filterLang: 'News language',
      langAll: '🌐 All',
      withPhoto: 'With Photo',
      catTop: 'Top Stories',
      catBusiness: 'Business',
      catTechnology: 'Technology',
      catScience: 'Science',
      catHealth: 'Health',
      catSports: 'Sports',
      catEntertainment: 'Entertainment',
      catWorld: 'World',
      savedTab: 'Saved',
      savedEditionTitle: 'Saved Articles',
      saveBtn: '☆ Save',
      savedBtn: '★ Saved',
      savedEmpty: 'You have no saved articles yet. Click "Save" on any article to read it later.',
      breakingLabel: 'BREAKING NEWS',
      demoBannerText:
        'Demo Mode active: displaying curated editorial catalog. Set NEWSDATA_API_KEY in your .env file to connect live news.',
      editionTitle: 'Global Edition',
      refreshBtn: '↻ Refresh edition',
      dispatches: 'editorial dispatches',
      readMore: 'Read more',
      minRead: 'min read',
      prevPage: '← Previous',
      nextPage: 'Next →',
      noResults: 'No news articles matched the selected filters.',
      justNow: 'Just now',
      minutesAgo: (m) => `${m}m ago`,
      hoursAgo: (h) => `${h}h ago`,
      yesterday: 'Yesterday',
      daysAgo: (d) => `${d}d ago`,
      tabFull: '📰 Full Article',
      tabWeb: '🌐 Web View',
      goOfficialSource: 'Go to official source ↗',
      closeBtn: '✕ Close',
      ttsReady: 'Voice narration ready',
      ttsSpeaking: 'Narrating article...',
      ttsPaused: 'Narration paused',
      ttsEnded: 'Narration finished',
      ttsUnsupported: 'Your browser does not support speech synthesis',
      ttsListen: '▶ Listen',
      ttsPause: '⏸ Pause',
      ttsResume: '⏯ Resume',
      ttsStop: '⏹ Stop',
      keyTakeawaysTitle: '✦ Key Takeaways',
      shareNative: 'Share',
      copyLink: 'Copy link',
      copiedLink: 'Link copied!',
      reloadWeb: '↻ Reload',
      webviewBlockedTitle: 'This publisher restricts embedded viewing',
      webviewBlockedDesc:
        'Due to origin security policies (X-Frame-Options or CSP), the WebView cannot be rendered inside a frame. You can read the full article in our editorial view or open the official site.',
      backToFullReading: '📰 Back to full article',
      sourceLabel: 'Source',
      authorLabel: 'Author',
      dateLabel: 'Date',
      wordsLabel: 'Words',
      readTimeLabel: 'Read time',
      staffWriter: 'Editorial Desk',
      loadingFullArticle: 'Extracting full editorial text from the source...',
      translatedFrom: (orig, target) =>
        `Article reading and voice narration automatically adapted from ${orig.toUpperCase()} to ${target.toUpperCase()}.`,
      authorEyebrow: 'OFFICIAL AUTHORSHIP & SOFTWARE ARCHITECTURE',
      authorBio:
        'Systems and Computer Engineer (O&M University), Postgraduate in Software Engineering and Master in Management Systems. Over 15 years of experience in technology, university teaching, data analytics and digital innovation, and creator of @JuancitoDevV.',
      techEcosystemTitle: 'Technology Ecosystem & Engineering Stack',
      techDataTitle: 'Data & BI',
      techAiTitle: 'AI & Deployment',
      ytCardTitle: 'Learn Full-Stack Development, Data & AI at @JuancitoDevV',
      ytCardDesc:
        'Hands-on tutorials, API architecture, advanced analytics with Power BI, SQL and real-world projects step by step.',
      ytCardBtn: '▶ Visit Official Channel',
      footerCopy:
        '© 2026 Eng. Juancito Peña Vizcaíno · All rights reserved · WCAG 2.2 AAA Accessibility',
      backToTop: '↑ Back to top'
    },
    fr: {
      searchPlaceholder: 'Rechercher des actualités, sujets ou sources...',
      filterCountry: 'Pays',
      countryAll: '🌎 Tous les pays',
      filterLang: 'Langue des articles',
      langAll: '🌐 Toutes',
      withPhoto: 'Avec Photo',
      catTop: 'À la une',
      catBusiness: 'Économie',
      catTechnology: 'Technologie',
      catScience: 'Sciences',
      catHealth: 'Santé',
      catSports: 'Sports',
      catEntertainment: 'Culture',
      catWorld: 'Monde',
      savedTab: 'Enregistrés',
      savedEditionTitle: 'Articles Enregistrés',
      saveBtn: '☆ Enregistrer',
      savedBtn: '★ Enregistré',
      savedEmpty: "Vous n'avez aucun article enregistré. Cliquez sur « Enregistrer » pour le lire plus tard.",
      breakingLabel: 'DERNIÈRE HEURE',
      demoBannerText:
        'Mode Démonstration actif : affichage du catalogue éditorial. Configurez NEWSDATA_API_KEY dans votre fichier .env pour les actualités en direct.',
      editionTitle: 'Édition Mondiale',
      refreshBtn: '↻ Actualiser',
      dispatches: 'dépêches éditoriales',
      readMore: 'Lire la suite',
      minRead: 'min de lecture',
      prevPage: '← Précédent',
      nextPage: 'Suivant →',
      noResults: 'Aucun article trouvé pour les filtres sélectionnés.',
      justNow: "À l'instant",
      minutesAgo: (m) => `Il y a ${m} min`,
      hoursAgo: (h) => `Il y a ${h} h`,
      yesterday: 'Hier',
      daysAgo: (d) => `Il y a ${d} j`,
      tabFull: '📰 Article Complet',
      tabWeb: '🌐 Vue Web',
      goOfficialSource: 'Aller à la source officielle ↗',
      closeBtn: '✕ Fermer',
      ttsReady: 'Narration vocale prête',
      ttsSpeaking: 'Lecture en cours...',
      ttsPaused: 'Narration en pause',
      ttsEnded: 'Lecture terminée',
      ttsUnsupported: 'Votre navigateur ne prend pas en charge la synthèse vocale',
      ttsListen: '▶ Écouter',
      ttsPause: '⏸ Pause',
      ttsResume: '⏯ Reprendre',
      ttsStop: '⏹ Arrêter',
      keyTakeawaysTitle: '✦ Points Clés',
      shareNative: 'Partager',
      copyLink: 'Copier le lien',
      copiedLink: 'Lien copié !',
      reloadWeb: '↻ Recharger',
      webviewBlockedTitle: 'Ce média restreint la vue intégrée',
      webviewBlockedDesc:
        'En raison des politiques de sécurité (X-Frame-Options ou CSP) du site d’origine, la vue Web ne peut pas être affichée ici. Lisez l’article complet dans notre vue éditoriale ou ouvrez le site officiel.',
      backToFullReading: '📰 Retour à la lecture complète',
      sourceLabel: 'Source',
      authorLabel: 'Auteur',
      dateLabel: 'Date',
      wordsLabel: 'Mots',
      readTimeLabel: 'Lecture',
      staffWriter: 'Rédaction Éditoriale',
      loadingFullArticle: 'Extraction du texte complet depuis la source...',
      translatedFrom: (orig, target) =>
        `Lecture et narration vocale adaptées automatiquement de ${orig.toUpperCase()} vers ${target.toUpperCase()}.`,
      authorEyebrow: 'AUTEUR OFFICIEL & ARCHITECTURE LOGICIELLE',
      authorBio:
        'Ingénieur en Systèmes et Informatique (Université O&M), diplômé en Génie Logiciel et Master en Systèmes de Gestion. Plus de 15 ans d’expérience en technologie, enseignement universitaire, analyse de données et innovation numérique, créateur de @JuancitoDevV.',
      techEcosystemTitle: 'Écosystème Technologique & Stack d’Ingénierie',
      techDataTitle: 'Données & BI',
      techAiTitle: 'IA & Déploiement',
      ytCardTitle: 'Apprenez le Développement Full-Stack, Données et IA sur @JuancitoDevV',
      ytCardDesc:
        'Tutoriels pratiques, architecture d’API, analytique avancée avec Power BI, SQL et projets réels étape par étape.',
      ytCardBtn: '▶ Voir la Chaîne Officielle',
      footerCopy:
        '© 2026 Ing. Juancito Peña Vizcaíno · Tous droits réservés · Accessibilité WCAG 2.2 AAA',
      backToTop: '↑ Haut de page'
    }
  };

  function loadSavedArticlesFromStorage() {
    try {
      const raw = localStorage.getItem('aurum_saved_articles');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  const state = {
    uiLang: localStorage.getItem('aurum_ui_lang') || 'es',
    theme: localStorage.getItem('aurum_theme') || 'dark',
    viewMode: 'feed',
    category: 'top',
    q: '',
    country: 'all',
    language: 'all',
    image: false,
    currentPage: 1,
    articles: [],
    savedArticles: loadSavedArticlesFromStorage(),
    hasMore: false,
    activeArticle: null,
    activeParagraphs: [],
    activeTranslatedTitle: '',
    ttsVolume: 0.9,
    ttsChunks: [],
    ttsChunkIndex: 0,
    ttsSpeaking: false,
    ttsPaused: false,
    translationCache: new Map()
  };

  // DOM Elements
  const els = {
    searchInput: document.getElementById('search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    countrySelect: document.getElementById('country-select'),
    apiLangSelect: document.getElementById('api-lang-select'),
    imageOnlySwitch: document.getElementById('image-only-switch'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    headerControls: document.getElementById('header-controls'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIconSun: document.getElementById('theme-icon-sun'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    categoriesBar: document.getElementById('categories-bar'),
    savedViewBtn: document.getElementById('saved-view-btn'),
    savedCountBadge: document.getElementById('saved-count-badge'),
    tickerTrack: document.getElementById('ticker-track'),
    cacheStatusText: document.getElementById('cache-status-text'),
    demoBanner: document.getElementById('demo-banner'),
    sectionHeading: document.getElementById('section-heading'),
    resultsMeta: document.getElementById('results-meta'),
    refreshBtn: document.getElementById('refresh-btn'),
    statusAlert: document.getElementById('status-alert'),
    newsGrid: document.getElementById('news-grid'),
    paginationNav: document.getElementById('pagination-nav'),
    // Modal
    modalOverlay: document.getElementById('article-modal-overlay'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    tabFullArticle: document.getElementById('tab-full-article'),
    tabWebview: document.getElementById('tab-webview'),
    panelFullArticle: document.getElementById('panel-full-article'),
    panelWebview: document.getElementById('panel-webview'),
    modalHeroImg: document.getElementById('modal-hero-img'),
    modalCategoryBadge: document.getElementById('modal-category-badge'),
    modalTranslationNotice: document.getElementById('modal-translation-notice'),
    modalArticleTitle: document.getElementById('modal-article-title'),
    metaSource: document.getElementById('meta-source'),
    metaAuthor: document.getElementById('meta-author'),
    metaDate: document.getElementById('meta-date'),
    metaWords: document.getElementById('meta-words'),
    metaReadtime: document.getElementById('meta-readtime'),
    modalTakeawaysList: document.getElementById('modal-takeaways-list'),
    modalParagraphsContainer: document.getElementById('modal-paragraphs-container'),
    modalOfficialTop: document.getElementById('modal-official-source-top'),
    modalOfficialBottom: document.getElementById('modal-official-source-bottom'),
    modalSaveBtn: document.getElementById('modal-save-btn'),
    shareWhatsapp: document.getElementById('share-whatsapp'),
    shareX: document.getElementById('share-x'),
    shareNative: document.getElementById('share-native'),
    shareCopy: document.getElementById('share-copy'),
    // WebView
    webviewUrlDisplay: document.getElementById('webview-url-display'),
    webviewReloadBtn: document.getElementById('webview-reload-btn'),
    webviewOfficialLink: document.getElementById('webview-official-link'),
    webviewIframe: document.getElementById('webview-iframe'),
    webviewBlockedCard: document.getElementById('webview-blocked-card'),
    webviewBackToFull: document.getElementById('webview-back-to-full'),
    webviewBlockedOfficial: document.getElementById('webview-blocked-official'),
    // TTS
    ttsWaveDot: document.getElementById('tts-wave-dot'),
    ttsStatusLabel: document.getElementById('tts-status-label'),
    ttsEqualizer: document.getElementById('tts-equalizer'),
    ttsLangBadge: document.getElementById('tts-lang-badge'),
    ttsPlayBtn: document.getElementById('tts-play-btn'),
    ttsPauseBtn: document.getElementById('tts-pause-btn'),
    ttsResumeBtn: document.getElementById('tts-resume-btn'),
    ttsStopBtn: document.getElementById('tts-stop-btn'),
    ttsVolIcon: document.getElementById('tts-volume-icon'),
    ttsVolDown: document.getElementById('tts-vol-down'),
    ttsVolSlider: document.getElementById('tts-vol-slider'),
    ttsVolUp: document.getElementById('tts-vol-up'),
    ttsVolBadge: document.getElementById('tts-vol-badge')
  };

  function t(key) {
    const dict = I18N[state.uiLang] || I18N.es;
    return dict[key] !== undefined ? dict[key] : I18N.es[key] || key;
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('aurum_theme', state.theme);
    els.themeIconSun.classList.toggle('hidden', state.theme === 'dark');
    els.themeIconMoon.classList.toggle('hidden', state.theme === 'light');
  }

  function applyUiLanguage(lang) {
    state.uiLang = ['es', 'en', 'fr'].includes(lang) ? lang : 'es';
    localStorage.setItem('aurum_ui_lang', state.uiLang);
    document.documentElement.lang = state.uiLang;

    document.querySelectorAll('.ui-lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.uiLang);
    });

    els.searchInput.placeholder = t('searchPlaceholder');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') {
        node.textContent = val;
      }
    });

    els.ttsLangBadge.textContent = state.uiLang.toUpperCase();
    if (state.viewMode === 'saved') {
      els.sectionHeading.textContent = t('savedEditionTitle');
    }
    updateModalSaveButton();
  }

  function getArticleUid(article) {
    if (!article) return '';
    return article.article_id || article.link || article.title || '';
  }

  function isApiWrapperUrl(urlStr) {
    if (!urlStr || typeof urlStr !== 'string') return false;
    try {
      const parsed = new URL(urlStr.trim());
      if (!['http:', 'https:'].includes(parsed.protocol)) return false;
      const host = parsed.hostname.toLowerCase();
      return (
        host === 'newsdata.io' ||
        host.endsWith('.newsdata.io') ||
        host === 'newsapi.org' ||
        host.endsWith('.newsapi.org')
      );
    } catch {
      return false;
    }
  }

  function getValidHttpUrl(urlStr) {
    if (!urlStr || typeof urlStr !== 'string') return null;
    try {
      const parsed = new URL(urlStr.trim());
      if (['http:', 'https:'].includes(parsed.protocol)) {
        return parsed.toString();
      }
    } catch {
      // URL inválida
    }
    return null;
  }

  function getOfficialArticleUrl(article) {
    if (!article) return '#';

    const directLink = getValidHttpUrl(article.link);
    if (directLink) {
      if (!isApiWrapperUrl(directLink)) {
        return directLink;
      }
      try {
        const parsed = new URL(directLink);
        for (const key of ['url', 'u', 'link', 'target']) {
          const nested = getValidHttpUrl(parsed.searchParams.get(key));
          if (nested && !isApiWrapperUrl(nested)) {
            return nested;
          }
        }
      } catch {
        // Ignorar
      }
    }

    const sourceUrl = getValidHttpUrl(article.source_url);
    if (sourceUrl && !isApiWrapperUrl(sourceUrl)) {
      return sourceUrl;
    }

    if (article.source_id && typeof article.source_id === 'string') {
      const candidate = article.source_id.trim();
      if (candidate.includes('.') && !candidate.includes(' ')) {
        const domainUrl = getValidHttpUrl(`https://${candidate}`);
        if (domainUrl && !isApiWrapperUrl(domainUrl)) {
          return domainUrl;
        }
      }
    }

    return '#';
  }

  function isArticleSaved(article) {
    const uid = getArticleUid(article);
    return Boolean(uid && state.savedArticles.some((item) => getArticleUid(item) === uid));
  }

  function updateSavedCountUI() {
    els.savedCountBadge.textContent = String(state.savedArticles.length);
  }

  function updateModalSaveButton() {
    if (!els.modalSaveBtn) return;
    const saved = isArticleSaved(state.activeArticle);
    els.modalSaveBtn.textContent = saved ? t('savedBtn') : t('saveBtn');
    els.modalSaveBtn.classList.toggle('is-saved', saved);
  }

  function toggleSaveArticle(article) {
    const uid = getArticleUid(article);
    if (!uid) return;
    const idx = state.savedArticles.findIndex((item) => getArticleUid(item) === uid);
    if (idx >= 0) {
      state.savedArticles.splice(idx, 1);
    } else {
      state.savedArticles.unshift(article);
    }
    try {
      localStorage.setItem('aurum_saved_articles', JSON.stringify(state.savedArticles));
    } catch {
      // Ignorar si localStorage está lleno
    }
    updateSavedCountUI();
    updateModalSaveButton();
  }

  function formatRelativeDate(dateStr) {
    if (!dateStr) return t('justNow');
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return t('justNow');
    const diffMs = Date.now() - parsed.getTime();
    const mins = Math.max(0, Math.floor(diffMs / 60000));
    if (mins < 2) return t('justNow');
    if (mins < 60) return t('minutesAgo')(mins);
    const hours = Math.floor(mins / 60);
    if (hours < 24) return t('hoursAgo')(hours);
    const days = Math.floor(hours / 24);
    if (days === 1) return t('yesterday');
    return t('daysAgo')(days);
  }

  function estimateReadTime(text) {
    const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    return `${mins} ${t('minRead')}`;
  }

  function detectArticleLang(article) {
    const raw = (article.language || 'es').toLowerCase();
    if (raw.startsWith('en') || raw === 'english') return 'en';
    if (raw.startsWith('fr') || raw === 'french') return 'fr';
    if (raw.startsWith('es') || raw === 'spanish') return 'es';
    return 'es';
  }

  /**
   * Traducción fluida integrada con caché en memoria para lectura y TTS en ES/EN/FR.
   */
  async function translateText(text, sourceLang, targetLang) {
    if (!text || !text.trim() || sourceLang === targetLang) return text;
    const key = `${sourceLang}|${targetLang}|${text.slice(0, 120)}|${text.length}`;
    if (state.translationCache.has(key)) {
      return state.translationCache.get(key);
    }

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
        sourceLang
      )}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text.slice(0, 1800))}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map((part) => part[0]).join('');
          if (translated && translated.trim()) {
            state.translationCache.set(key, translated);
            return translated;
          }
        }
      }
    } catch {
      // Fallback silencioso al texto original si no hay red externa
    }
    return text;
  }

  function renderSkeletons() {
    const fragments = [];
    for (let i = 0; i < 16; i += 1) {
      fragments.push(`
        <div class="skeleton-card" aria-hidden="true">
          <div class="skeleton-pulse skeleton-img"></div>
          <div class="skeleton-lines">
            <div class="skeleton-pulse skeleton-line" style="width: 45%"></div>
            <div class="skeleton-pulse skeleton-line" style="width: 92%; height: 18px"></div>
            <div class="skeleton-pulse skeleton-line" style="width: 85%; height: 18px"></div>
            <div class="skeleton-pulse skeleton-line" style="width: 75%"></div>
            <div class="skeleton-pulse skeleton-line" style="width: 60%; margin-top: auto"></div>
          </div>
        </div>
      `);
    }
    els.newsGrid.innerHTML = fragments.join('');
  }

  function updateTicker(articles) {
    if (!articles || articles.length === 0) return;
    const headlines = articles.slice(0, 8).map((a) => `✦ ${a.title}`);
    const joined = headlines.join('   •   ');
    els.tickerTrack.textContent = `${joined}   •   ${joined}`;
  }

  const TOPIC_FALLBACK_IMAGES = {
    business: '/assets/articles/aurum-mock-01.jpg',
    technology: '/assets/articles/aurum-mock-05.jpg',
    science: '/assets/articles/aurum-mock-03.jpg',
    health: '/assets/articles/aurum-mock-02.jpg',
    sports: '/assets/articles/aurum-mock-06.jpg',
    entertainment: '/assets/articles/aurum-mock-07.jpg',
    world: '/assets/articles/aurum-mock-04.jpg',
    top: '/assets/articles/aurum-mock-09.jpg'
  };

  function getTopicFallbackImage(article) {
    const cats = Array.isArray(article?.category)
      ? article.category
      : [article?.category || state.category];
    const specific = cats.find((c) => c && c !== 'top' && TOPIC_FALLBACK_IMAGES[c]);
    const key = specific || cats[0] || state.category;
    return TOPIC_FALLBACK_IMAGES[key] || TOPIC_FALLBACK_IMAGES.top;
  }

  async function renderCards(articles) {
    if (!articles || articles.length === 0) {
      const emptyMsg = state.viewMode === 'saved' ? t('savedEmpty') : t('noResults');
      els.newsGrid.innerHTML = `<p class="status-alert">${emptyMsg}</p>`;
      return;
    }

    const cardsHtml = await Promise.all(
      articles.map(async (article, idx) => {
        const origLang = detectArticleLang(article);
        let displayTitle = article.title || '';
        let rawDesc = article.description || article.content || article.title || '';

        if (origLang !== state.uiLang) {
          [displayTitle, rawDesc] = await Promise.all([
            translateText(displayTitle, origLang, state.uiLang),
            translateText(rawDesc, origLang, state.uiLang)
          ]);
        }

        const summary20 = window.NewsCacheManager.truncateToWords(rawDesc, 20);
        const category = Array.isArray(article.category)
          ? article.category[0] || state.category
          : article.category || state.category;
        const source = article.source_id || article.source_name || 'Aurum';
        const dateLabel = formatRelativeDate(article.pubDate);
        const readTime = estimateReadTime(article.content || article.description || displayTitle);
        const fallbackImg = getTopicFallbackImage(article);
        const imgUrl = article.image_url || fallbackImg;

        return `
          <article class="news-card" data-index="${idx}">
            <div class="news-card-inner">
              <div class="card-media">
                <img
                  src="${imgUrl}"
                  alt="${displayTitle.replace(/"/g, '&quot;')}"
                  loading="lazy"
                  onerror="this.onerror=null;this.src='${fallbackImg}';"
                />
              </div>
              <div class="card-body">
                <div class="card-badges-row">
                  <div class="card-badge-group">
                    <span class="card-cat-badge">${category}</span>
                    <span class="card-source-badge" title="${source}">${source}</span>
                  </div>
                  <span class="card-date">${dateLabel}</span>
                </div>
                <h2 class="card-title">${displayTitle}</h2>
                <p class="card-summary">${summary20}</p>
                <div class="card-footer">
                  <span class="card-read-time">⏱ ${readTime}</span>
                  <div class="card-footer-actions">
                    <button type="button" class="card-save-btn ${
                      isArticleSaved(article) ? 'is-saved' : ''
                    }" data-save-index="${idx}">
                      ${isArticleSaved(article) ? t('savedBtn') : t('saveBtn')}
                    </button>
                    <button type="button" class="card-action-btn" data-open-index="${idx}">
                      ${t('readMore')} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
    );

    els.newsGrid.innerHTML = cardsHtml.join('');

    els.newsGrid.querySelectorAll('[data-save-index]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const index = Number(btn.getAttribute('data-save-index'));
        const targetArticle = state.articles[index];
        toggleSaveArticle(targetArticle);
        if (state.viewMode === 'saved') {
          await loadNews();
        } else {
          const saved = isArticleSaved(targetArticle);
          btn.textContent = saved ? t('savedBtn') : t('saveBtn');
          btn.classList.toggle('is-saved', saved);
        }
      });
    });

    els.newsGrid.querySelectorAll('[data-open-index]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = Number(btn.getAttribute('data-open-index'));
        openArticleModal(state.articles[index]);
      });
    });

    els.newsGrid.querySelectorAll('.news-card').forEach((card) => {
      card.addEventListener('click', () => {
        const index = Number(card.getAttribute('data-index'));
        openArticleModal(state.articles[index]);
      });
    });
  }

  function renderPagination() {
    const pages = [];
    const totalVisible = state.hasMore ? state.currentPage + 1 : state.currentPage;

    pages.push(
      `<button type="button" class="page-btn" ${
        state.currentPage <= 1 ? 'disabled' : ''
      } data-page="${state.currentPage - 1}">${t('prevPage')}</button>`
    );

    for (let p = 1; p <= Math.max(1, totalVisible); p += 1) {
      pages.push(
        `<button type="button" class="page-btn ${
          p === state.currentPage ? 'active' : ''
        }" data-page="${p}">${p}</button>`
      );
    }

    pages.push(
      `<button type="button" class="page-btn" ${
        !state.hasMore ? 'disabled' : ''
      } data-page="${state.currentPage + 1}">${t('nextPage')}</button>`
    );

    els.paginationNav.innerHTML = pages.join('');
    els.paginationNav.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-page'));
        if (target >= 1 && target !== state.currentPage) {
          state.currentPage = target;
          loadNews();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  function updateResultsMeta() {
    els.resultsMeta.textContent = `${state.articles.length} ${t('dispatches')} · ${state.uiLang.toUpperCase()}`;
  }

  async function loadNews() {
    renderSkeletons();
    els.statusAlert.classList.add('hidden');

    if (state.viewMode === 'saved') {
      const pageSize = cacheManager.PAGE_SIZE;
      const totalPages = Math.max(1, Math.ceil(state.savedArticles.length / pageSize));
      if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
      }
      const start = (state.currentPage - 1) * pageSize;
      const end = state.currentPage * pageSize;
      state.articles = state.savedArticles.slice(start, end);
      state.hasMore = state.savedArticles.length > end;
      els.sectionHeading.textContent = t('savedEditionTitle');
      els.cacheStatusText.textContent = 'SAVED';
      updateResultsMeta();
      await renderCards(state.articles);
      renderPagination();
      return;
    }

    els.sectionHeading.textContent = t('editionTitle');

    const filters = {
      category: state.category,
      q: state.q,
      country: state.country,
      language: state.language,
      image: state.image
    };

    const result = await cacheManager.getPage(filters, state.currentPage, state.uiLang);
    state.articles = result.articles;
    state.hasMore = result.hasMore;

    els.demoBanner.classList.toggle('hidden', !result.demoMode);
    els.cacheStatusText.textContent = result.demoMode
      ? 'DEMO'
      : result.fromCache
      ? 'CACHE HIT'
      : 'LIVE API';

    if (result.errorMessage) {
      els.statusAlert.textContent = result.errorMessage;
      els.statusAlert.classList.remove('hidden');
    }

    updateResultsMeta();

    updateTicker(state.articles);
    await renderCards(state.articles);
    renderPagination();
  }

  // ==========================================================================
  // MODAL DUAL + EXTRACTOR + WEBVIEW
  // ==========================================================================
  function switchModalTab(tab) {
    const isFull = tab === 'full';
    els.tabFullArticle.classList.toggle('active', isFull);
    els.tabWebview.classList.toggle('active', !isFull);
    els.tabFullArticle.setAttribute('aria-selected', String(isFull));
    els.tabWebview.setAttribute('aria-selected', String(!isFull));
    els.panelFullArticle.classList.toggle('hidden', !isFull);
    els.panelWebview.classList.toggle('hidden', isFull);

    if (!isFull) {
      stopTTS();
      loadWebView(getOfficialArticleUrl(state.activeArticle));
    }
  }

  function loadWebView(url) {
    els.webviewBlockedCard.classList.add('hidden');
    if (!url || url === '#') {
      els.webviewBlockedCard.classList.remove('hidden');
      return;
    }
    els.webviewUrlDisplay.textContent = url;
    els.webviewIframe.onerror = () => {
      els.webviewBlockedCard.classList.remove('hidden');
    };
    els.webviewIframe.src = url;
  }

  async function openArticleModal(article) {
    if (!article) return;
    stopTTS();
    state.activeArticle = article;
    updateModalSaveButton();
    switchModalTab('full');

    els.modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const origLang = detectArticleLang(article);
    const officialUrl = getOfficialArticleUrl(article);
    const hasOfficialUrl = officialUrl !== '#';

    [
      els.modalOfficialTop,
      els.modalOfficialBottom,
      els.webviewOfficialLink,
      els.webviewBlockedOfficial
    ].forEach((linkEl) => {
      if (!linkEl) return;
      linkEl.href = officialUrl;
      linkEl.classList.toggle('hidden', !hasOfficialUrl);
    });

    const fallbackImg = getTopicFallbackImage(article);
    els.modalHeroImg.src = article.image_url || fallbackImg;
    els.modalHeroImg.onerror = () => {
      els.modalHeroImg.onerror = null;
      els.modalHeroImg.src = fallbackImg;
    };

    const cat = Array.isArray(article.category)
      ? article.category[0] || state.category
      : article.category || state.category;
    els.modalCategoryBadge.textContent = String(cat).toUpperCase();

    els.modalParagraphsContainer.innerHTML = `<p>${t('loadingFullArticle')}</p>`;

    // Extraer texto completo desde el backend
    let extractedParagraphs = [];
    let extractedAuthor = null;

    if (hasOfficialUrl && !isApiWrapperUrl(officialUrl)) {
      try {
        const res = await fetch(`/api/article-full?url=${encodeURIComponent(officialUrl)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.ok && Array.isArray(data.paragraphs) && data.paragraphs.length > 0) {
            extractedParagraphs = data.paragraphs;
          }
          if (data.author) extractedAuthor = data.author;
        }
      } catch {
        // Usar contenido base del artículo
      }
    }

    if (extractedParagraphs.length === 0) {
      const rawBody = article.content || article.description || article.title || '';
      extractedParagraphs = rawBody
        .split(/\n+/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
      if (extractedParagraphs.length === 0 && article.description) {
        extractedParagraphs = [article.description];
      }
    }

    let finalTitle = article.title || '';
    let finalParagraphs = extractedParagraphs;

    if (origLang !== state.uiLang) {
      els.modalTranslationNotice.textContent = t('translatedFrom')(origLang, state.uiLang);
      els.modalTranslationNotice.classList.remove('hidden');

      finalTitle = await translateText(finalTitle, origLang, state.uiLang);
      finalParagraphs = await Promise.all(
        extractedParagraphs.slice(0, 14).map((p) => translateText(p, origLang, state.uiLang))
      );
    } else {
      els.modalTranslationNotice.classList.add('hidden');
    }

    state.activeTranslatedTitle = finalTitle;
    state.activeParagraphs = finalParagraphs;

    els.modalArticleTitle.textContent = finalTitle;

    const fullText = finalParagraphs.join(' ');
    const wordCount = fullText.trim().split(/\s+/).filter(Boolean).length;
    const authorName =
      extractedAuthor ||
      (Array.isArray(article.creator) && article.creator[0]) ||
      t('staffWriter');
    const sourceName = article.source_id || article.source_name || 'Aurum News';
    const fullDate = article.pubDate
      ? new Date(article.pubDate).toLocaleString(state.uiLang)
      : '—';

    els.metaSource.textContent = `${t('sourceLabel')}: ${sourceName}`;
    els.metaAuthor.textContent = `${t('authorLabel')}: ${authorName}`;
    els.metaDate.textContent = `${t('dateLabel')}: ${fullDate}`;
    els.metaWords.textContent = `${t('wordsLabel')}: ${wordCount}`;
    els.metaReadtime.textContent = `${t('readTimeLabel')}: ${estimateReadTime(fullText)}`;

    // Puntos clave
    const takeaways = [
      finalParagraphs[0] ? window.NewsCacheManager.truncateToWords(finalParagraphs[0], 24) : finalTitle,
      `${t('sourceLabel')}: ${sourceName} · ${authorName}`,
      finalParagraphs[1]
        ? window.NewsCacheManager.truncateToWords(finalParagraphs[1], 24)
        : formatRelativeDate(article.pubDate)
    ];
    els.modalTakeawaysList.innerHTML = takeaways.map((item) => `<li>${item}</li>`).join('');

    els.modalParagraphsContainer.innerHTML = finalParagraphs.map((p) => `<p>${p}</p>`).join('');

    // Enlaces de difusión
    const shareText = encodeURIComponent(`${finalTitle} — AURUM NEWS`);
    const shareTarget = hasOfficialUrl ? officialUrl : window.location.href;
    const shareUrl = encodeURIComponent(shareTarget);
    els.shareWhatsapp.href = `https://wa.me/?text=${shareText}%20${shareUrl}`;
    els.shareX.href = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;
  }

  function closeModal() {
    stopTTS();
    els.modalOverlay.classList.add('hidden');
    els.webviewIframe.src = 'about:blank';
    document.body.style.overflow = '';
    state.activeArticle = null;
  }

  // ==========================================================================
  // MOTOR TTS MULTIIDIOMA (ESTÁNDAR JPV PRO)
  // ==========================================================================
  function updateTTSUI(mode) {
    els.ttsWaveDot.classList.toggle('speaking', mode === 'speaking');
    els.ttsEqualizer.classList.toggle('active', mode === 'speaking');

    if (mode === 'speaking') {
      els.ttsStatusLabel.textContent = t('ttsSpeaking');
      els.ttsPlayBtn.disabled = true;
      els.ttsPauseBtn.disabled = false;
      els.ttsResumeBtn.disabled = true;
      els.ttsStopBtn.disabled = false;
    } else if (mode === 'paused') {
      els.ttsStatusLabel.textContent = t('ttsPaused');
      els.ttsPlayBtn.disabled = true;
      els.ttsPauseBtn.disabled = true;
      els.ttsResumeBtn.disabled = false;
      els.ttsStopBtn.disabled = false;
    } else {
      els.ttsStatusLabel.textContent = mode === 'ended' ? t('ttsEnded') : t('ttsReady');
      els.ttsPlayBtn.disabled = false;
      els.ttsPauseBtn.disabled = true;
      els.ttsResumeBtn.disabled = true;
      els.ttsStopBtn.disabled = true;
    }
  }

  function updateVolumeUI() {
    const pct = Math.round(state.ttsVolume * 100);
    els.ttsVolSlider.value = String(pct);
    els.ttsVolBadge.textContent = `${pct}%`;
    els.ttsVolIcon.textContent = pct === 0 ? '🔇' : pct < 45 ? '🔉' : '🔊';
  }

  function selectVoiceForLang(lang) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    const preferredMap = {
      es: ['es-ES', 'es-MX', 'es-US', 'es'],
      en: ['en-US', 'en-GB', 'en'],
      fr: ['fr-FR', 'fr-CA', 'fr']
    };
    const targets = preferredMap[lang] || ['es-ES', 'es'];

    for (const prefix of targets) {
      const found = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix.toLowerCase()));
      if (found) return found;
    }
    return voices[0];
  }

  function splitIntoSpeechChunks(text, maxLen = 200) {
    const sentences = text.split(/(?<=[.!?])\s+/);
    const chunks = [];
    let current = '';

    for (const s of sentences) {
      if ((current + ' ' + s).trim().length <= maxLen) {
        current = `${current} ${s}`.trim();
      } else {
        if (current) chunks.push(current);
        current = s;
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  function speakNextChunk() {
    if (!state.ttsSpeaking || state.ttsChunkIndex >= state.ttsChunks.length) {
      state.ttsSpeaking = false;
      state.ttsPaused = false;
      updateTTSUI('ended');
      return;
    }

    const chunkText = state.ttsChunks[state.ttsChunkIndex];
    const utterance = new SpeechSynthesisUtterance(chunkText);
    const langTagMap = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
    utterance.lang = langTagMap[state.uiLang] || 'es-ES';
    utterance.volume = state.ttsVolume;
    utterance.rate = 1.0;

    const voice = selectVoiceForLang(state.uiLang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (!state.ttsSpeaking) return;
      state.ttsChunkIndex += 1;
      speakNextChunk();
    };

    utterance.onerror = () => {
      state.ttsSpeaking = false;
      updateTTSUI('ready');
    };

    window.speechSynthesis.speak(utterance);
  }

  function startTTS() {
    if (!('speechSynthesis' in window)) {
      els.ttsStatusLabel.textContent = t('ttsUnsupported');
      return;
    }
    stopTTS();
    const fullSpeechText = [state.activeTranslatedTitle, ...state.activeParagraphs].join('. ');
    if (!fullSpeechText.trim()) return;

    state.ttsChunks = splitIntoSpeechChunks(fullSpeechText, 210);
    state.ttsChunkIndex = 0;
    state.ttsSpeaking = true;
    state.ttsPaused = false;
    updateTTSUI('speaking');
    speakNextChunk();
  }

  function pauseTTS() {
    if ('speechSynthesis' in window && state.ttsSpeaking) {
      window.speechSynthesis.pause();
      state.ttsPaused = true;
      updateTTSUI('paused');
    }
  }

  function resumeTTS() {
    if ('speechSynthesis' in window && state.ttsPaused) {
      window.speechSynthesis.resume();
      state.ttsPaused = false;
      updateTTSUI('speaking');
    }
  }

  function stopTTS() {
    state.ttsSpeaking = false;
    state.ttsPaused = false;
    state.ttsChunkIndex = 0;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateTTSUI('ready');
  }

  // ==========================================================================
  // EVENT LISTENERS
  // ==========================================================================
  let searchTimer = null;
  els.searchInput.addEventListener('input', () => {
    const val = els.searchInput.value;
    els.searchClearBtn.classList.toggle('hidden', val.length === 0);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = val.trim();
      state.currentPage = 1;
      loadNews();
    }, 400);
  });

  els.searchClearBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    state.q = '';
    state.currentPage = 1;
    loadNews();
  });

  els.countrySelect.addEventListener('change', () => {
    state.country = els.countrySelect.value;
    state.currentPage = 1;
    loadNews();
  });

  els.apiLangSelect.addEventListener('change', () => {
    state.language = els.apiLangSelect.value;
    state.currentPage = 1;
    loadNews();
  });

  els.imageOnlySwitch.addEventListener('change', () => {
    state.image = els.imageOnlySwitch.checked;
    state.currentPage = 1;
    loadNews();
  });

  document.querySelectorAll('.ui-lang-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      stopTTS();
      applyUiLanguage(btn.dataset.lang);
      updateResultsMeta();
      await renderCards(state.articles);
      renderPagination();
      if (state.activeArticle && !els.modalOverlay.classList.contains('hidden')) {
        openArticleModal(state.activeArticle);
      }
    });
  });

  els.themeToggleBtn.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  els.mobileMenuToggle.addEventListener('click', () => {
    const isOpen = els.headerControls.classList.toggle('open');
    els.mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  els.categoriesBar.querySelectorAll('.cat-btn[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.categoriesBar.querySelectorAll('.cat-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.viewMode = 'feed';
      state.category = btn.dataset.category;
      state.currentPage = 1;
      loadNews();
    });
  });

  els.savedViewBtn.addEventListener('click', () => {
    els.categoriesBar.querySelectorAll('.cat-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    els.savedViewBtn.classList.add('active');
    els.savedViewBtn.setAttribute('aria-selected', 'true');
    state.viewMode = 'saved';
    state.currentPage = 1;
    loadNews();
  });

  els.modalSaveBtn.addEventListener('click', async () => {
    if (!state.activeArticle) return;
    toggleSaveArticle(state.activeArticle);
    if (state.viewMode === 'saved') {
      await loadNews();
    } else {
      await renderCards(state.articles);
    }
  });

  els.refreshBtn.addEventListener('click', () => {
    cacheManager.clearAll();
    state.currentPage = 1;
    loadNews();
  });

  // Modal & WebView listeners
  els.modalCloseBtn.addEventListener('click', closeModal);
  els.modalOverlay.addEventListener('click', (e) => {
    if (e.target === els.modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.modalOverlay.classList.contains('hidden')) {
      closeModal();
    }
  });

  els.tabFullArticle.addEventListener('click', () => switchModalTab('full'));
  els.tabWebview.addEventListener('click', () => switchModalTab('web'));
  els.webviewReloadBtn.addEventListener('click', () => {
    if (state.activeArticle) loadWebView(getOfficialArticleUrl(state.activeArticle));
  });
  els.webviewBackToFull.addEventListener('click', () => switchModalTab('full'));

  els.shareNative.addEventListener('click', async () => {
    if (!state.activeArticle) return;
    const officialUrl = getOfficialArticleUrl(state.activeArticle);
    const shareLink = officialUrl !== '#' ? officialUrl : window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: state.activeTranslatedTitle || state.activeArticle.title,
          url: shareLink
        });
      } catch {
        // Cancelado por el usuario
      }
    } else {
      navigator.clipboard?.writeText(shareLink);
      els.shareNative.textContent = t('copiedLink');
      setTimeout(() => {
        els.shareNative.textContent = t('shareNative');
      }, 1800);
    }
  });

  els.shareCopy.addEventListener('click', async () => {
    const officialUrl = getOfficialArticleUrl(state.activeArticle);
    const link = officialUrl !== '#' ? officialUrl : window.location.href;
    try {
      await navigator.clipboard.writeText(link);
      els.shareCopy.textContent = t('copiedLink');
      setTimeout(() => {
        els.shareCopy.textContent = t('copyLink');
      }, 1800);
    } catch {
      // Ignorar si clipboard no está permitido
    }
  });

  // TTS listeners
  els.ttsPlayBtn.addEventListener('click', startTTS);
  els.ttsPauseBtn.addEventListener('click', pauseTTS);
  els.ttsResumeBtn.addEventListener('click', resumeTTS);
  els.ttsStopBtn.addEventListener('click', stopTTS);

  els.ttsVolSlider.addEventListener('input', () => {
    state.ttsVolume = Number(els.ttsVolSlider.value) / 100;
    updateVolumeUI();
  });
  els.ttsVolDown.addEventListener('click', () => {
    state.ttsVolume = Math.max(0, Number((state.ttsVolume - 0.1).toFixed(2)));
    updateVolumeUI();
  });
  els.ttsVolUp.addEventListener('click', () => {
    state.ttsVolume = Math.min(1, Number((state.ttsVolume + 0.1).toFixed(2)));
    updateVolumeUI();
  });

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  // Inicialización
  applyTheme(state.theme);
  applyUiLanguage(state.uiLang);
  updateSavedCountUI();
  updateVolumeUI();
  loadNews();
})();
