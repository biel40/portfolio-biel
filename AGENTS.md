# AGENTS.md

Guía de contexto y convenciones para agentes de IA que trabajen en **portfolio-biel**.

## 1. Descripción del proyecto

Portafolio personal de **Gabriel Borràs Serra** ("Biel"), desarrollado con **Astro** como sitio estático (`output: "static"`). El idioma principal de la interfaz y el contenido es **español**.

## 2. Stack y dependencias

- **Framework:** Astro `^7.5.2` (`astro.config.mjs`)
- **Integraciones:** `@astrojs/mdx`, `@astrojs/sitemap`, `@vercel/speed-insights`
- **Lenguaje:** TypeScript `^5.3.3` (`tsconfig.json` extiende `astro/tsconfigs/strict` con `strictNullChecks: true`)
- **Estilos:** CSS nativo con variables CSS en `src/styles/global.css` y estilos scoped en componentes/páginas `.astro` (no se usa Tailwind ni preprocesadores)
- **Tipografía:** Fuente local `Atkinson` (`/fonts/atkinson-regular.woff` y `/fonts/atkinson-bold.woff`)

## 3. Comandos principales

```bash
npm run dev       # Servidor de desarrollo local (astro dev)
npm run build     # Verificación de tipos + build estático (astro check && astro build)
npm run preview   # Previsualizar el build de producción (astro preview)
```

> **Regla de verificación:** Antes de dar por terminada cualquier tarea que modifique código o estilos, ejecutar `npm run build` y confirmar 0 errores en `astro check` y `astro build`.

## 4. Estructura del repositorio

```text
├── public/
│   ├── fonts/          # Fuentes Atkinson (regular, bold)
│   ├── img/            # Imágenes estáticas (me3.jpg, smart.webp)
│   ├── pdf/            # CV descargable (cvBiel2024.pdf)
│   └── favicon.svg
├── src/
│   ├── components/     # Componentes reutilizables (.astro)
│   │   ├── BaseHead.astro      # Meta tags, preload de fuentes, inicialización de tema y SpeedInsights
│   │   ├── Footer.astro        # Pie de página con enlaces sociales
│   │   ├── FormattedDate.astro # Formateo de fechas
│   │   ├── Header.astro        # Barra de navegación sticky, menú móvil y toggle de tema
│   │   ├── HeaderLink.astro    # Enlace de navegación con indicador de ruta activa
│   │   ├── JobCard.astro       # Tarjetas de experiencia laboral
│   │   ├── Projects.astro      # Tarjetas de proyectos destacados
│   │   └── ThemeToggle.astro   # Selector animado día / noche
│   ├── content.config.ts   # Configuración de Content Collections (actualmente vacío)
│   ├── layouts/
│   │   └── Layout.astro        # Layout base para páginas internas (about, experience, technologies, contact)
│   ├── pages/                  # Rutas del sitio
│   │   ├── index.astro         # Portada (usa BaseHead + Header + Footer directamente)
│   │   ├── about.astro         # Sobre mí
│   │   ├── experience.astro    # Experiencia laboral
│   │   ├── technologies.astro  # Stack tecnológico con filtros por categoría
│   │   └── contact.astro       # Contacto y redes
│   ├── styles/
│   │   ├── global.css          # Variables de tema (claro/oscuro), tipografía y estilos base
│   │   └── main.css            # Animación de entrada de portada
│   └── consts.ts               # Constantes globales (SITE_TITLE, SITE_DESCRIPTION)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 5. Convenciones de código y diseño

### Arquitectura de temas (Modo Claro / Modo Noche)
- El estado del tema se controla mediante el atributo `data-theme="light" | "dark"` en `<html>` (`document.documentElement`) y se persiste en `localStorage` bajo la clave `theme`.
- `BaseHead.astro` incluye un script inline bloqueante (`is:inline`) para aplicar el tema guardado (o `prefers-color-scheme: dark`) antes del primer pintado y evitar parpadeos (FOUC).
- **Siempre usar variables CSS** definidas en `src/styles/global.css` (`--bg-page`, `--bg-surface`, `--bg-card`, `--text-primary`, `--text-secondary`, `--accent`, `--border-color`, `--box-shadow`, etc.) en lugar de colores fijos como `#fff`, `#FBF9F1` o `#2c3e50`.
- Si se añaden estilos propios para modo oscuro en un componente `.astro` con `<style>` scoped, usar `:global(html[data-theme="dark"]) .tu-clase` para que Astro no encapsule el selector de `html`.
- Respetar `@media (prefers-reduced-motion: reduce)` en animaciones y transiciones de tema.

### Estilos en Astro
- `Layout.astro` envuelve las páginas internas (`about`, `experience`, `technologies`, `contact`), mientras que `index.astro` monta `BaseHead`, `Header` y `Footer` directamente. Cualquier script o estilo global necesario en todas las rutas debe vivir en `BaseHead.astro`, `global.css` o `Header.astro`.
- Mantener el CSS ligero, sin añadir librerías pesadas si se puede resolver con CSS/SVG nativo y View Transitions API.

### Idioma y tono
- Todo el texto visible para el usuario (etiquetas `aria-label`, títulos, descripciones, botones) debe estar en **español**.
- Código, nombres de archivos, componentes, variables y commits siguen convenciones estándar en inglés.

## 6. Reglas para agentes

- No eliminar comentarios ni datos personales existentes (enlaces sociales, CV, textos biográficos) salvo petición explícita.
- No introducir dependencias npm innecesarias para funcionalidades que Astro o la plataforma web resuelven de forma nativa.
- Comprobar siempre que tanto el modo claro como el modo oscuro mantienen buen contraste y legibilidad en todas las páginas (`index`, `about`, `experience`, `technologies`, `contact`).
