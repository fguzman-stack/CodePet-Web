import { mkdirSync, writeFileSync } from 'node:fs'

// GitHub Pages cannot return custom HTTP 301s. An immediate refresh works
// without JS; location.replace also keeps old section links and query strings.
const root = 'https://codepet-web.vercel.app'
mkdirSync('legacy', {recursive:true})
for (const [name, path] of Object.entries({'index.html':'/', 'privacy.html':'/privacidad/', '404.html':'/'})) {
  const url = root + path
  writeFileSync(`legacy/${name}`, `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>CodePet</title>
  <link rel="canonical" href="${url}">
  <script>location.replace("${url}" + location.search + location.hash)</script>
  <meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><a href="${url}">Continuar a CodePet</a></body>
</html>`)
}
