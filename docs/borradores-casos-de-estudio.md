# Borradores de casos de estudio (pendientes de aprobación)

> **BORRADOR.** Estos textos NO están publicados en el sitio. Salen solo de la información que ya hay en los repositorios y en las descripciones actuales de cada proyecto. Mateo los revisa, corrige lo que no sea exacto y, cuando los apruebe, se copian a los campos `problem`, `solution` y `challenges` de `src/data/projects.ts`.
>
> Si un campo queda vacío, la sección no aparece en el detalle del proyecto.

## Crochet Studio (`crochet-studio`)

- **Problema:** una tienda de amigurumis necesitaba mostrar su catálogo en línea, dejar que el cliente arme un pedido y que la dueña gestione los productos sin tocar código.
- **Solución:** tienda en React con catálogo por categorías y carrito, más un panel de administración. Los datos viven en Supabase (PostgreSQL con RLS), con autenticación para el panel y Storage para las imágenes.
- **Retos:**
  - Proteger el panel con políticas RLS para que solo el rol administrador pueda escribir.
  - Agrupar operaciones de varias tablas en funciones RPC en lugar de varias llamadas desde el navegador.
  - Manejar estados de carga, vacío y error de los datos remotos con React Query.
- **Pendiente:** URL de la demo e imagen (captura) del proyecto.

## Este portafolio (`portafolio`)

- **Problema:** el portafolio anterior presentaba un perfil Front-End, repetía los datos de los proyectos en tres archivos y enviaba el formulario a un servicio externo.
- **Solución:** rediseño con sistema de diseño propio (tokens, vidrio, tema claro y oscuro), datos en una sola fuente, TypeScript estricto y una función serverless propia para el contacto.
- **Retos:**
  - Compartir el mismo esquema de validación entre el navegador y la función de Vercel.
  - Filtrar spam sin dar pistas al bot (campo trampa y tiempo mínimo de llenado).
  - Mantener contraste AA en claro y oscuro con superficies de vidrio.
- **Pendiente:** imagen (captura) del proyecto; `demoUrl` es el dominio de producción en Vercel.

## Comparador de móviles (`comparador-moviles`)

- **Problema:** comparar especificaciones de varios teléfonos antes de comprar es lento cuando la información está dispersa.
- **Solución:** aplicación React que permite elegir hasta 4 modelos y ver sus especificaciones lado a lado, con una API REST en Node.js que consulta una base de datos MySQL propia.
- **Retos:**
  - Separar la lógica de presentación del acceso a datos (arquitectura cliente-servidor).
  - Mostrar varias columnas de especificaciones de forma legible en móvil.

## Página de películas (`peliculas`)

- **Problema:** practicar el consumo de una API externa grande con búsqueda y paginación.
- **Solución:** catálogo en React conectado a la API de The Movie DB, con categorías, búsqueda dinámica y paginación automática.
- **Retos:**
  - Manejar los estados de carga y error de la API.
  - Paginación automática sin recargar la página.

## Página de deportes (`deportes`)

- **Problema:** centralizar información de varios deportes (fútbol, baloncesto, F1) en un solo sitio.
- **Solución:** aplicación React que consume API-FOOTBALL y presenta los datos en tablas, tarjetas y secciones por categoría.
- **Retos:**
  - Organizar datos de varias disciplinas con componentes reutilizables.
  - Diseño Mobile First para tablas con muchos datos.

## Titular y resumen del perfil (`src/data/profile.ts`)

- **Titular actual:** "Desarrollador Full Stack".
- **Resumen propuesto (ya aplicado, pendiente de aprobación):** "Construyo aplicaciones web completas: interfaces en React y TypeScript, APIs serverless y bases de datos como PostgreSQL (Supabase) y MySQL."
- **Resumen anterior:** "Apasionado por crear experiencias interactivas con tecnologías modernas. Me encanta construir interfaces intuitivas, limpias y potentes."
