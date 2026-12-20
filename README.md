# benjaesteban.com

Sitio personal de Benjamín Rodríguez, construido con [Astro](https://astro.build).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

Requiere Node 22.23.4 o superior.

## Estructura

- `src/i18n/` — todo el contenido del sitio: `es.ts` (español, idioma por defecto), `en.ts` (inglés, en `/en/`) y `site.ts` (correo, enlaces y CV).
- `src/components/` — una sección por componente (Hero, Metrics, About, Experience, Stack, Projects, Contact).
- `src/scripts/motion.ts` — animaciones e interacciones (aparición al hacer scroll, contadores, acordeón, filtros del stack). Respetan la opción del sistema "reducir movimiento".
- `public/` — archivos estáticos: imágenes, CV, favicon y `CNAME`.

## Despliegue

Al hacer push a `main`:

- **GitHub Pages**: `.github/workflows/deploy-pages.yml` construye y publica `dist/`. En *Settings → Pages* la fuente debe ser **GitHub Actions**.
- **Azure Static Web Apps**: `.github/workflows/azure-static-web-apps-*.yml` construye y sube `dist/`.
