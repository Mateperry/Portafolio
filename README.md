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
| Contacto | Formspree hoy; función serverless propia `api/contact` con Resend y zod desde la Fase 6 |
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

| `npm run images:optimize -- <entrada> <salida>` | Convierte imágenes a WebP (máx. 1600 px, calidad 80) |

## Imágenes nuevas

Ninguna imagen del sitio debe pesar más de 300 KB. Para agregar una:

1. Pon el original en una carpeta temporal fuera de `src/` (por ejemplo `originales/`, que no se sube).
2. Corre `npm run images:optimize -- originales src/assets/images`. Genera `<nombre>.webp` de máximo 1600 px de ancho e imprime el peso antes y después.
3. Importa el `.webp` en el componente y agrega `width`, `height`, `loading="lazy"` y `decoding="async"` si la imagen no está en la primera pantalla.

Para imágenes responsive agrega `--widths=640,1280` y se generan también `<nombre>-640.webp` y `<nombre>-1280.webp`.

## Variables de entorno

Hoy el proyecto no necesita variables. En la Fase 6 se agregan `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` (ver [.env.example](.env.example)):

- Se configuran en Vercel → *Settings → Environment Variables* para *Preview* y *Production*.
- En local van en `.env.local`, que Git ignora.
- **Nunca** uses el prefijo `VITE_` para secretos: Vite incluye esas variables en el código que descarga el navegador.

## Estructura de carpetas

Actual:

```text
src/
 ├── App.jsx, main.jsx, index.css
 ├── Components/   # Header, Footer, Contact, modales, ScrollToTop
 ├── Seccion/      # Inicio, Proyectos, Sobremi, Contacto, Creando
 ├── Images/       # imágenes
 └── assets/
public/            # archivos estáticos
```

Objetivo (Fase 3a, detalle en [AGENTS.md](AGENTS.md)):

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

## Despliegue en Vercel

- *Project → Settings → Git*: *Production Branch* = `main`.
- `dev`, `test` y cada PR generan un *preview* automático.
- `vercel.json` reescribe todas las rutas a `index.html` para que recargar una URL interna (`/proyectos`) funcione. En la Fase 6a se ajusta para no capturar `/api`.
