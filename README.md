# CodePet Web

Web dedicada de CodePet, preparada para publicarse en GitHub Pages.

## Incluye

- Landing responsive y página de privacidad.
- Portada en español e inglés. Blanco, Oscuro y Pocket Pixel, con preferencias locales.
- Consola ilustrada: la cruceta recorre las cinco evoluciones originales de `ProgrammerCatArt.kt`; B alimenta, A juega y Codey responde al toque.
- Reto interactivo y galería de 20 vistas en celular y tablet (`CodePet/docs/temas`, convertidas a WebP). La demo no altera las partidas.
- Tipografías Outfit y Press Start 2P con sus licencias OFL en `assets/`.
- Workflow `.github/workflows/pages.yml` para despliegue automático.

## Desarrollo y publicación

Sitio estático sin dependencias. Ejecuta `python -m http.server 8187` desde la raíz.
Al subir cambios a `main`, GitHub Actions despliega https://fguzman-stack.github.io/CodePet-Web/.
