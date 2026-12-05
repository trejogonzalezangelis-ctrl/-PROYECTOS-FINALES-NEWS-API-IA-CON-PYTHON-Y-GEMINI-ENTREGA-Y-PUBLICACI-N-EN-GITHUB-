# ✨ AURUM NEWS — The Gold Standard in Global Journalism

Portal de Noticias **Gold Editorial** de grado industrial conectado a **NewsData.io API**, con backend híbrido (**Node.js / Express** local + **Vercel Serverless Functions**), sistema de caché inteligente de 16 noticias por página, internacionalización completa (**ES / EN / FR**), extractor de lectura editorial completa, WebView seguro y motor de narración por voz humana (**TTS — Web Speech API · Estándar JPV Pro**).

- **Autoría Oficial:** Ing. Juancito Peña Vizcaíno (Data Analyst, Full Stack Dev & I+D+i)
- **Arquitectura:** Node.js / Express + Vercel Serverless Functions + Vanilla JS ES6+ Modular

---

## 1. Enlaces Oficiales y de Instalación

| Recurso | Enlace Oficial |
| :--- | :--- |
| **NewsData.io (Inicio)** | https://newsdata.io/ |
| **NewsData.io (Panel / API Key)** | https://newsdata.io/dashboard |
| **Node.js (Descarga LTS)** | https://nodejs.org/ |
| **Express.js** | https://expressjs.com/ |
| **Git** | https://git-scm.com/ |
| **GitHub** | https://github.com/ |
| **Vercel** | https://vercel.com/ |
| **Documentación de Vercel** | https://vercel.com/docs |
| **Visual Studio Code** | https://code.visualstudio.com/ |

---

## 2. Requisitos Previos

Antes de iniciar, verifica en tu terminal (CMD, PowerShell o terminal integrada de VS Code) que tienes instaladas las herramientas base:

```bash
node -v
npm -v
git --version
```

- **Node.js:** Se recomienda versión **LTS (18.x o superior)** para soporte nativo de `fetch` y `AbortController`.
- **Cuenta en NewsData.io:** Regístrate en https://newsdata.io/dashboard para obtener tu `NEWSDATA_API_KEY`.
- **Cuentas en GitHub y Vercel:** Para control de versiones y despliegue en producción.

---

## 3. Instalación Paso a Paso (Local)

1. **Ubícate en la carpeta del proyecto:**
   ```bash
   cd portal-noticias-gold
   ```

2. **Inicializa el proyecto (si no existiera `package.json`) e instala dependencias:**
   ```bash
   npm init -y
   npm install express dotenv
   ```
   *(Si `package.json` ya existe en el repositorio, simplemente ejecuta `npm install`)*

3. **Configura las variables de entorno:**
   Copia `.env.example` a `.env` y coloca tu API Key real:
   ```env
   NEWSDATA_API_KEY=tu_clave_real_de_newsdata
   PORT=3000
   ```
   > **Nota:** Si no configuras una API Key válida, el portal funcionará automáticamente en **Modo Demostración** usando el catálogo editorial curado (`public/js/mockData.js`) y mostrando el banner informativo de cortesía.

4. **Verifica `.gitignore`:**
   Asegúrate de que `.env` y `node_modules/` estén incluidos en `.gitignore` para no exponer secretos en GitHub.

---

## 4. Variables de Entorno

| Variable | Descripción | Valor por Defecto | Obligatoria |
| :--- | :--- | :--- | :--- |
| `NEWSDATA_API_KEY` | Clave privada de NewsData.io (`/api/1/latest`) | `tu_clave_aqui` | Sí (para noticias en vivo) |
| `PORT` | Puerto HTTP del servidor local Express | `3000` | No (default `3000`) |

> Si modificas `.env` mientras el servidor local está encendido, reinicia `node server.js` para aplicar los cambios.

---

## 5. Ejecución y Pruebas Locales

### Opción A: Terminal
```bash
node server.js
```

### Opción B: Windows 1-Clic
Haz doble clic en **`INICIAR_PORTAL_NOTICIAS.bat`**. El script verifica Node.js, instala dependencias si faltan, abre `http://localhost:3000` y arranca el servidor.

### Checklist de Verificación
1. **Salud del backend:** Abre `http://localhost:3000/api/health` y verifica `{ "ok": true }`.
2. **Proxy seguro de noticias:** Abre `http://localhost:3000/api/news?category=top` para confirmar que responde JSON sin exponer `NEWSDATA_API_KEY`.
3. **Portal principal (`http://localhost:3000`):**
   - Se renderizan **16 tarjetas por página** con bordes dorados animados, resumen estricto de **20 palabras** y botones inferiores alineados al piso.
   - La paginación y el cambio de categorías usan `NewsCacheManager` (TTL de 15 minutos) para evitar consumo innecesario de créditos.
   - El cambio entre **ES**, **EN** y **FR** actualiza interfaz, fechas relativas, lectura del artículo y voz **TTS**.
   - El modal dual permite leer la noticia completa, usar la **Vista Web (WebView)**, alinear el botón **Ir a la fuente oficial** y cerrar con botón, clic exterior o tecla `ESC`.

---

## 6. Documentación de API y Endpoints

### `GET /api/health`
Comprueba el estado del servidor local y si `NEWSDATA_API_KEY` está configurada.
- **Respuesta 200:**
  ```json
  {
    "ok": true,
    "service": "AURUM NEWS — The Gold Standard in Global Journalism",
    "version": "1.0.0",
    "hasApiKey": true,
    "mode": "live",
    "timestamp": "2026-12-04T23:00:00.000Z"
  }
  ```

### `GET /api/news`
Proxy seguro hacia `https://newsdata.io/api/1/latest` con caché en memoria (15 min TTL) y cabeceras Vercel Edge Cache (`s-maxage=600, stale-while-revalidate=300`).
- **Query Params soportados:**
  - `category`: `top`, `business`, `technology`, `science`, `health`, `sports`, `entertainment`, `world`
  - `q`: texto de búsqueda libre
  - `country`: `es`, `mx`, `us`, `co`, `ar`, `all`
  - `language`: `es`, `en`, `fr`, `all`
  - `image`: `1` para filtrar solo noticias con fotografía
  - `page`: cursor `nextPage` de NewsData.io
  - `uiLang`: `es`, `en`, `fr` (para mensajes de error localizados)
- **Códigos HTTP manejados:** `200`, `401`, `403`, `422`, `429` (activa respaldo curado), `500`, `504`.

### `GET /api/article-full?url=<URL_ENCODED>`
Extractor editorial del lado del servidor con timeout (`AbortController`), caché de 15 minutos (`s-maxage=900` en Vercel) y sanitización HTML (elimina `<script>`, `<style>`, `<nav>`, `<footer>`, `<aside>` y avisos de cookies).
- **Respuesta 200:**
  ```json
  {
    "ok": true,
    "author": "Nombre del Autor",
    "paragraphs": ["Párrafo 1...", "Párrafo 2..."],
    "cached": false
  }
  ```

---

## 7. Estructura del Proyecto

```text
portal-noticias-gold/
├── .env                        # Variables locales (NEWSDATA_API_KEY, PORT)
├── .env.example                # Plantilla pública sin secretos
├── .gitignore                  # Protección de .env y node_modules
├── INICIAR_PORTAL_NOTICIAS.bat # Script 1-clic para arrancar en Windows
├── package.json                # Dependencias (express, dotenv)
├── README.md                   # Documentación técnica completa
├── server.js                   # Servidor Express y proxy local
├── vercel.json                 # Configuración de despliegue y rewrites para Vercel
├── api/
│   ├── news.js                 # Serverless Function: Proxy NewsData.io en Vercel
│   └── article-full.js         # Serverless Function: Extractor de artículo completo
└── public/
    ├── index.html              # Frontend semántico, modal dual, i18n y footer JPV
    ├── assets/
    │   ├── favicon.svg         # Favicon monograma dorado
    │   ├── logo.svg            # Emblema institucional AURUM NEWS
    │   └── fallback-news.svg   # Imagen vectorial de respaldo
    ├── css/
    │   └── styles.css          # Design System Gold Editorial, Bordes Animados, Simetría Cards, Modal y Controles TTS
    └── js/
        ├── app.js              # Controlador principal, DOM, i18n (ES/EN/FR), extractor y motor TTS multiidioma
        ├── cacheManager.js     # Gestor de caché y paginador de 16 noticias
        └── mockData.js         # Catálogo curado de noticias para modo demo
```

---

## 8. Despliegue en GitHub y Vercel

1. **Subir a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: AURUM NEWS Portal Gold Editorial"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/portal-noticias-gold.git
   git push -u origin main
   ```

2. **Importar en Vercel:**
   - Ingresa a https://vercel.com/ y haz clic en **Add New Project**.
   - Selecciona tu repositorio `portal-noticias-gold`.
   - En **Environment Variables**, agrega:
     - `NEWSDATA_API_KEY` = `tu_clave_real`
   - Haz clic en **Deploy**. `vercel.json` enrutará automáticamente `/api/news` y `/api/article-full` a las funciones serverless y el resto al directorio `/public/`.
   - Si cambias la variable de entorno más adelante, ejecuta un **Redeploy** en Vercel para que tome el nuevo valor.
