const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const page = document.documentElement
const icons = {
  white: ['Blanco','White','<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'],
  dark: ['Oscuro','Dark','<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'],
  pixel: ['Pocket Pixel','Pocket Pixel','<path d="M8 6h8q4 0 5 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-6 5-6ZM6 11h4m-2-2v4m7-1h.1m2.5-2h.1"/>']
}
$('.themes').setAttribute('role','group')
for (const [mode, [es,en,path]] of Object.entries(icons)) {
  const key = document.createElement('button')
  key.dataset.mode = mode
  key.dataset.label = en
  key.setAttribute('aria-label',es)
  key.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24">${path}</svg>`
  key.onclick = () => { setTheme(mode); preferences.save('theme',mode) }
  $('.themes').append(key)
}
setTheme(page.dataset.theme)
$('.themes').setAttribute('aria-label','Tema')

if ($('.hero')) initHome()

function initHome() {
  let english = preferences.read('lang') === 'en'
  const tr = (es,en) => english ? en : es
  const menu = $('.menu')
  function toggleMenu(open) {
    $('#nav').classList.toggle('open',open)
    menu.setAttribute('aria-expanded',open)
    if (open) $('#nav a').focus({preventScroll:true})
  }
  menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
  document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false) })
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.bar') && $('#nav').classList.contains('open')) toggleMenu(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
      toggleMenu(false)
      menu.focus()
    }
  })

  // The demo never writes pet progress or rewards to the Android app.
  let stage = 2, xp = 65, clearMessage
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function react(message, move) {
    $('output').textContent = message
    clearTimeout(clearMessage)
    clearMessage = setTimeout(() => $('output').textContent = '', 2000)
    xp = (xp + 10) % 100 || 100
    $('.progress').style.setProperty('--xp', xp + '%')
    if (!reduced.matches) $('.cat img').animate({transform:['none',move,'none']}, {duration:420,easing:'ease-out'})
  }
  $('.cat').onclick = () => react('Purrr… ♥','rotate(-6deg) scale(1.06)')
  $('#feed').onclick = () => react(tr('¡Ñam!','Yum!'),'scale(.91)')
  $('#jump').onclick = () => react('+10 XP','translateY(-12%)')
  $('#evolve').onclick = () => {
    stage = (stage + 1) % 5
    $('.cat img').src = `assets/codey-${stage}.svg`
    $('#level').textContent = 'LV.' + [1,5,10,25,50][stage]
    react(tr('Etapa ','Stage ') + (stage+1) + '/5','scale(.8)')
  }
  let choice
  function feedback() {
    $('.answer p').textContent = choice === undefined ? '' : choice === 0 ?
      tr('¡Correcto! El saldo es 5. Codey tiene su merienda.','Correct! The balance is 5. Codey gets a snack.') :
      tr('Prueba otra vez. El símbolo >= significa «mayor o igual que».','Try again. The >= symbol means “greater than or equal to”.')
  }
  const answers = $$('.answer button')
  answers.forEach((button,i) => button.onclick = () => {
    choice = i
    answers.forEach(b => b.setAttribute('aria-pressed',b===button))
    feedback()
  })

  const themes = [
    ['pocket','Pocket Pixel'],['forest','Ruta del bosque','Forest Trail'],['tea','Jardín de té','Tea Garden'],
    ['arcade','Arcade Club'],['ocean','Burbuja azul','Blue Bubble'],['desktop','Mini OS'],['egg','Huevo pop','Pop Egg'],
    ['sakura','Sakura'],['tv','Canal Codey','Codey TV'],['night','Buenas noches','Good Night'],
    ['matrix','Matrix Green'],['volcanic','Volcánico','Volcanic'],['aurora','Aurora'],['galaxy','Galáctico','Galactic'],
    ['minimal','Minimalista','Minimalist'],['neon','Neón','Neon'],['nocturne','Nocturno','Nocturne'],
    ['classic','Clásico claro','Classic Light'],['dark','Clásico oscuro','Classic Dark'],['astral','Carta astral','Astral Card']
  ]
  const strip = $('.strip'), dialog = $('dialog')
  const devices = $$('.device button')
  const [left,right] = $$('.scroll button')
  const [close,prev,next] = $$('dialog button')
  let tablet = new URLSearchParams(location.search).get('device') === 'tablet'
  let active = 0
  function updateArrows() {
    left.disabled = strip.scrollLeft < 2
    right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2
  }
  function picture(i) {
    active = (i+themes.length) % themes.length
    const item = strip.children[active]
    $('#name').textContent = item.textContent
    $('dialog img').src = item.firstChild.src
    $('dialog img').alt = item.textContent
    $('dialog span').textContent = `${active+1} / ${themes.length}`
    if (!dialog.open) dialog.showModal()
  }
  function renderStrip(){
    strip.classList.toggle('tablet',tablet)
    devices.forEach((b,i)=> b.setAttribute('aria-pressed', Boolean(i)===tablet))
    strip.replaceChildren(...themes.map(([key,es,en],i)=>{
      const button = document.createElement('button')
      const img = new Image(tablet ? 533 : 411,tablet ? 853 : 891)
      img.alt = ''
      img.loading = 'lazy'
      img.src = `assets/themes/${tablet?'tablet':'celular'}-${key}.webp`
      button.append(img,tr(es,en||es))
      button.onclick = () => picture(i)
      return button
    }))
    updateArrows()
  }
  strip.onscroll = updateArrows
  window.addEventListener('resize',updateArrows)
  left.onclick = () => strip.scrollBy({left:-strip.clientWidth*.86,behavior:reduced.matches?'instant':'smooth'})
  right.onclick = () => strip.scrollBy({left:strip.clientWidth*.86,behavior:reduced.matches?'instant':'smooth'})
  devices.forEach((button,i) => button.onclick = () => {
    tablet = Boolean(i)
    const url = new URL(location.href)
    url.searchParams.set('device', tablet?'tablet':'phone')
    history.replaceState(null,'',url)
    renderStrip()
  })
  close.onclick = () => dialog.close()
  prev.onclick = () => picture(active-1)
  next.onclick = () => picture(active+1)
  dialog.onkeydown = e => {
    if(e.key==='ArrowRight') next.click()
    if(e.key==='ArrowLeft') prev.click()
  }
  dialog.onclick = e => { if(e.target===dialog) dialog.close() }

  function translate(){
    page.lang = tr('es','en')
    document.title = tr('CodePet · Aprende a programar con Codey','CodePet · Learn to code with Codey')
    $('.lang').textContent = page.lang.toUpperCase()
    $('.lang').setAttribute('aria-label',tr('Switch to English','Cambiar a español'))
    $('.themes').setAttribute('aria-label',tr('Tema','Theme'))
    menu.setAttribute('aria-label',tr('Menú','Menu'))
    $$('[data-en]').forEach(el => {
      el.dataset.es ??= el.textContent
      el.textContent = tr(el.dataset.es,el.dataset.en)
    })
    $$('[data-label]').forEach(el => {
      el.dataset.original ??= el.getAttribute('aria-label')
      el.setAttribute('aria-label',tr(el.dataset.original,el.dataset.label))
    })
    feedback()
    renderStrip()
  }
  $('.lang').onclick = () => {
    english = !english
    translate()
    preferences.save('lang',page.lang)
  }
  translate()
}
