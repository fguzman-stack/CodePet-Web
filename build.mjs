import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const origin = 'https://codepet-web.vercel.app'
const download = 'https://codepet-code-tamagotchi.en.uptodown.com/android'
const routes = {
  home: { es: '/', en: '/en/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' }
}
const descriptions = {
  home: {
    es: ['CodePet: juego de programación con mascota virtual para Android',
      'Aprende a programar jugando con Codey, tu gato virtual. Resuelve retos de código, gana Bytes y cuida a tu mascota. Gratis para Android, sin cuenta y sin conexión.'],
    en: ['CodePet: Learn to Code with a Virtual Pet | Android Coding Game',
      'Learn programming with Codey, your virtual cat. Solve coding challenges, earn Bytes and care for your pet. A free offline coding game for Android. No account needed.']
  },
  privacy: {
    es: ['Política de privacidad de CodePet', 'Consulta cómo CodePet guarda tu progreso en Android, qué datos puede procesar Start.io y cómo retirar el permiso para anuncios.'],
    en: ['CodePet privacy policy', 'Learn how CodePet stores your Android game progress, what data Start.io may process and how to withdraw permission for ads.']
  }
}
const read = path => readFileSync(path, 'utf8')
function write(file, text) {
  mkdirSync(dirname(file), {recursive:true})
  writeFileSync(file, text)
}
const targets = paths => ({...paths,'x-default':paths.es})
function head(kind,lang) {
  const home = kind === 'home'
  const paths = routes[kind]
  const url = origin + paths[lang]
  const [title, description] = descriptions[kind][lang]
  const image = `${origin}/assets/share-${lang}.png`
  const alt = lang === 'es' ? 'Codey en su consola Pocket Pixel' : 'Codey in the Pocket Pixel console'
  const schema = {
    '@context':'https://schema.org',
    '@type': home ? 'MobileApplication' : 'WebPage',
    name: home ? 'CodePet' : title, url, description, image,
    inLanguage:home ? ['es','en'] : lang,
    ...(home && {
      applicationCategory:'EducationalApplication', operatingSystem:'Android 7.0+',
      isAccessibleForFree:true, offers:{'@type':'Offer', price:'0', priceCurrency:'USD',url:download},
      downloadUrl:download, screenshot:`${origin}/assets/themes/celular-pocket.webp`,
      author:{'@type':'Person',name:'Francisco Guzmán'}
    })
  }
  return `<title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  ${Object.entries(targets(paths)).map(([l,path])=>`<link rel="alternate" hreflang="${l}" href="${origin+path}">`).join('\n  ')}
  <meta property="og:site_name" content="CodePet">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${lang==='es'?'es_CL':'en_US'}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${alt}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>`
}

function render(kind,lang) {
  const english = lang === 'en'
  const file = kind === 'home' ? 'index.html' : 'privacy.html'
  let html = read(file).replace(/<title>.*?<\/title>|<meta name="description".*?>|<link rel="canonical".*?>/g,'')
  if (english) {
    if (kind==='privacy') {
      html = html.replace(/<main[\s\S]*?<\/main>/,read('privacy.en.html'))
        .replace('Saltar al contenido','Skip to content').replace('Volver al inicio','Back to home').replace('Contacto','Contact')
    }
    html = html.replace('<html lang="es"','<html lang="en"')
      .replace(/ data-en="([^"]+)"([^>]*)>[^<]*/g,'$2>$1')
      .replace(/aria-label="[^"]*" data-label="([^"]*)"/g,'aria-label="$1"')
      .replace('aria-label="Menú"','aria-label="Menu"')
      .replace(/<a class="lang".*?<\/a>/,`<a class="lang" href="${routes[kind].es}" hreflang="es" aria-label="Cambiar a español">EN</a>`)
  }
  html = html.replace(/ data-(?:label|en)="[^"]*"/g,'')
    .replaceAll('href="index.html"',`href="${routes.home[lang]}"`)
    .replaceAll('href="privacy.html"',`href="${routes.privacy[lang]}"`)
    .replace(/(src|href)="(assets\/|styles\.css|script\.js|theme\.js)/g,'$1="/$2')
    .replace('</head>',`  ${head(kind,lang)}\n</head>`)
  write(join('dist',routes[kind][lang],'index.html'),html)
}

mkdirSync('dist',{recursive:true})
for (const file of ['styles.css','theme.js','script.js','app-ads.txt','googlefb5a7dcf0ca8b6ab.html','assets']) {
  cpSync(file,`dist/${file}`,{recursive:true})
}
const urls = []
for (const [kind,paths] of Object.entries(routes)) {
  for (const [lang,path] of Object.entries(paths)) {
    render(kind,lang)
    urls.push(`  <url>
    <loc>${origin+path}</loc>
    ${Object.entries(targets(paths)).map(([l,p])=>`<xhtml:link rel="alternate" hreflang="${l}" href="${origin+p}"/>`).join('\n    ')}
  </url>`)
  }
}
write('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>\n`)
write('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
write('dist/404.html',`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 · CodePet</title><link rel="stylesheet" href="/styles.css"><main class="legal"><h1>404</h1><p><a href="/">Volver a CodePet</a> · <a href="/en/" lang="en">Back to CodePet</a></p></main></html>`)
