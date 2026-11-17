# Portafolio · Mateo Castro

Portafolio personal de Mateo Castro, **Desarrollador Full Stack**. Muestra el perfil, el stack por capas, los proyectos (con caso de estudio) y un formulario de contacto. El sitio está solo en español.

- Producción: Vercel (rama `main`).
- Plan de trabajo por fases: [docs/PLAN_KIRO.md](docs/PLAN_KIRO.md).
- Reglas para agentes (Kiro): [AGENTS.md](AGENTS.md) y [.kiro/steering/portafolio.md](.kiro/steering/portafolio.md).

## Stack

| Capa | Tecnología |
| --- | --- |
| Interfaz | React 19, React Router 7 |
| Build | Vite 6 |
| Estilos | Tailwind CSS 3 (tokens y modo claro/oscuro desde la Fase 4) |
| Backend | Función serverless propia `api/contact` en Vercel, con Resend y validación zod compartida |
| Calidad | ESLint 9; CI en GitHub Actions (Fase 2b); Vitest (Fase 7a) |
| Despliegue | Vercel |

## Requisitos

- Node.js 20 o superior (`node -v`).
- npm 10 o superior.
- Opcional desde la Fase 6: Vercel CLI (`npm i -g vercel`) para probar `api/contact` en local.

## Instalación y uso

```bash
git clone https://github.com/Mateperry/Portafolio.git
cd Portafolio
npm ci
npm run dev        # http://localhost:5173
```

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build en local |
| `npm run lint` | ESLint sobre todo el repo |
| `npm run typecheck` | Verificación de tipos de TypeScript (sin generar archivos) |
| `npm run og` | Regenera `public/og.png` (imagen para compartir, 1200×630) |
| `npm run sitemap` | Regenera `public/sitemap.xml` con las rutas y los slugs de proyectos |
| `npm test` | Pruebas con Vitest (una corrida) |
| `npm run test:watch` | Pruebas en modo observación |

| `npm run images:optimize -- <entrada> <salida>` | Convierte imágenes a WebP (máx. 1600 px, calidad 80) |

## Imágenes nuevas

Ninguna imagen del sitio debe pesar más de 300 KB. Para agregar una:

1. Pon el original en una carpeta temporal fuera de `src/` (por ejemplo `originales/`, que no se sube).
2. Corre `npm run images:optimize -- originales src/assets/images`. Genera `<nombre>.webp` de máximo 1600 px de ancho e imprime el peso antes y después.
3. Importa el `.webp` en el componente y agrega `width`, `height`, `loading="lazy"` y `decoding="async"` si la imagen no está en la primera pantalla.

Para imágenes responsive agrega `--widths=640,1280` y se generan también `<nombre>-640.webp` y `<nombre>-1280.webp`.

## Variables de entorno

La función `api/contact` necesita tres variables (ver [.env.example](.env.example)):

| Variable | Qué es |
| --- | --- |
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Correo donde llegan los mensajes |
| `CONTACT_FROM_EMAIL` | Remitente verificado en Resend (para pruebas: `onboarding@resend.dev`) |

- En Vercel: *Settings → Environment Variables*, marcadas para **Production** y **Preview**.
- En local: en `.env.local`, que Git ignora.
- **Nunca** uses el prefijo `VITE_` para secretos: Vite incluye esas variables en el código que descarga el navegador.

## API de contacto

El formulario envía a una función serverless propia en Vercel, sin servicios de formularios de terceros:

```text
Navegador (ContactForm)
   │  POST /api/contact  (JSON: name, email, message, website, startedAt)
   ▼
api/contact.ts  ── valida con el mismo esquema zod del navegador
   │            ── anti-spam: campo trampa "website" y mínimo 3 s desde que se abrió el formulario
   ▼
Resend  ──►  correo a CONTACT_TO_EMAIL (texto plano, Reply-To = visitante)
```

Respuestas: `200` enviado (o spam descartado en silencio), `400` errores por campo, `405` método no permitido, `415` sin JSON, `500` faltan variables, `502` falló Resend.

**Probar en local:** `npm run dev` (Vite) no sirve `/api`. Usa Vercel CLI:

```bash
npm i -g vercel
vercel login
vercel link          # una vez, para asociar la carpeta al proyecto
vercel env pull .env.local
vercel dev           # sirve el sitio y /api/contact en http://localhost:3000
```

## Estructura de carpetas

Organizada por features desde la Fase 3a (detalle en [AGENTS.md](AGENTS.md)):

```text
src/
 ├── app/                # App y rutas
 ├── pages/              # una página por ruta
 ├── components/ui/      # sistema de diseño
 ├── components/layout/  # Header, Footer, ScrollToTop, ErrorBoundary
 ├── features/           # projects, skills, contact, legal
 ├── data/               # projects, technologies, profile
 ├── lib/                # utilidades y hooks genéricos
 ├── assets/images/
 └── styles/
api/
 └── contact.js          # función serverless (Fase 6a)
```

## Flujo de ramas

```text
feature/* · fix/* · style/* · refactor/* · chore/* · docs/*
        │  PR
        ▼
       dev   ── integración (preview de Vercel)
        │  PR de fase
        ▼
       test  ── QA (preview de Vercel)
        │  QA aprobado
        ▼
       main  ── producción
```

- Toda rama sale de `dev` actualizado. Una rama = una tarea = un PR hacia `dev`.
- Nombres de rama en minúsculas, español y con guiones (ej. `fix/errores-y-contenido-urgente`).
- Commits: `tipo: Descripción en español` (`feat`, `fix`, `refactor`, `style`, `docs`, `chore`; promociones con `release`).
- `main`, `test` y `dev` están protegidas en GitHub: PR obligatorio, sin force push, sin borrado y sin bypass.
- **El check `ci` debe estar en verde para hacer merge.** Lo corre GitHub Actions (`.github/workflows/ci.yml`) en cada PR hacia `dev`, `test` o `main` y en cada push a `dev`, con la versión de Node de `.nvmrc`.
- Las ramas de trabajo se borran solo cuando su cambio llegó a `main`. Nunca se borran `dev`, `test` ni `main`.

Los PR usan la plantilla [.github/pull_request_template.md](.github/pull_request_template.md).

## SEO y dominio

El dominio público está en `src/data/site.ts` (`SITE_URL`). Si cambia, actualízalo también en `index.html` (canonical, Open Graph y JSON-LD) y en `public/robots.txt`, y corre `npm run sitemap`. Cada página define su título y descripción con el componente `PageMeta`.

## Medición

`@vercel/analytics` (visitas) y `@vercel/speed-insights` (Core Web Vitals reales) están en `src/app/App.tsx`. No usan cookies. Para que registren datos hay que activarlos en Vercel → *Project → Analytics* y *Speed Insights*. En local sus scripts dan 404 en la consola; es normal, solo existen en Vercel.

## Despliegue en Vercel

- *Project → Settings → Git*: *Production Branch* = `main`.
- `dev`, `test` y cada PR generan un *preview* automático.
- `vercel.json` reescribe todas las rutas a `index.html` para que recargar una URL interna (`/proyectos`) funcione. En la Fase 6a se ajusta para no capturar `/api`.
