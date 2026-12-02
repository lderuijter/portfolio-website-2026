# Portfolio Website

Persoonlijke portfolio van Lucas de Ruijter, gebouwd met Vue 3, Vite en Tailwind CSS 4. De styling staat als Tailwind-utilityclasses in de Vue-componenten en -pagina's. De site is volledig frontend en te hosten op Vercel.

## Starten

```bash
npm install
npm run dev
```

## Bouwen

```bash
npm run build
npm run preview
```

## Structuur

- `public/assets/` – afbeeldingen en cv (bereikbaar via `/assets/...`)
- `public/favicon.svg` – favicon
- `src/components/` – NavBar, LogoBadge, ThemeSlider, FooterBar
- `src/views/` – Home, Projects, NotFound (404 fallback)
- `src/composables/useTheme.js` – dark/light thema, opgeslagen onder de localStorage-sleutel `theme`
- `src/data/projects.json` – de projecten die op de projectenpagina staan
- `vite.config.js` – Vite-configuratie met de Vue- en Tailwind CSS-plugins
- `vercel.json` – zorgt dat alle URL's naar `index.html` gaan (vue-router)

## Thema en styling

Tailwind CSS 4 wordt via `@tailwindcss/vite` geladen. Dark mode wordt geactiveerd met de `dark`-class op `body`; de bestaande themaschakelaar bewaart de keuze in localStorage en herstelt die bij het laden van de pagina.

## Projecten aanpassen

Pas `src/data/projects.json` aan. Velden: `id`, `title`, `description`, `skills` (lijst) en `image` (bijv. `/assets/images/naam.png`, of `null` voor de standaardafbeelding).

## Deployen op Vercel

Importeer de GitHub-repo in Vercel. Framework Preset: Vite (wordt automatisch herkend), build command `npm run build`, output directory `dist`.
