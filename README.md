# CodePet Web

Sitio oficial de CodePet en [Vercel](https://codepet-web.vercel.app/).

## Incluye

- Landing responsive y página de privacidad.
- Portada y privacidad en español e inglés, con URL independientes. Blanco, Oscuro y Pocket Pixel.
- Consola ilustrada: la cruceta recorre las cinco evoluciones originales de `ProgrammerCatArt.kt`; B alimenta, A juega y Codey responde al toque.
- Reto interactivo y galería de 20 vistas en celular y tablet (`CodePet/docs/temas`, convertidas a WebP). La demo no altera las partidas.
- Tipografías Outfit y Press Start 2P con sus licencias OFL en `assets/`.
- `build.mjs` genera HTML independiente del navegador, etiquetas canónicas, `hreflang`, datos estructurados, tarjetas sociales, `robots.txt` y `sitemap.xml`.

## Desarrollo y publicación

Ejecuta `node build.mjs` y luego `python -m http.server 8187 --directory dist`.
El proyecto `codepet-web` de Vercel despliega `main` con la configuración de `vercel.json`.
Edita la portada en `index.html` (los textos ingleses están en `data-en`) y las políticas en `privacy.html` y `privacy.en.html`.
GitHub Pages solo publica las redirecciones de `legacy.mjs` para mantener los enlaces anteriores.
Conserva el `app-ads.txt` de ambos dominios actualizado con las entradas de Start.io.
