const preferences = {
  read(key) {
    try { return localStorage.getItem('codepet-' + key) } catch { return null }
  },
  save(key, value) {
    try { localStorage.setItem('codepet-' + key, value) } catch { /* session only */ }
  }
}
const colors = {white:'#ffffff', dark:'#17152d', pixel:'#eae3ff'}
function setTheme(mode) {
  document.documentElement.dataset.theme = mode
  document.querySelector('meta[name=theme-color]').content = colors[mode]
  document.querySelectorAll('[data-mode]').forEach(el => el.setAttribute('aria-pressed', el.dataset.mode === mode))
}
const saved = preferences.read('theme')
setTheme(Object.hasOwn(colors, saved) ? saved : saved === 'light' ? 'white' : 'pixel')
