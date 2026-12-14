// node scripts/shots.mjs <dossier> [largeur] [hauteur]  — captures après défilement réel
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const [dir = 'shots', W = 1440, H = 900] = process.argv.slice(2)
fs.mkdirSync(dir, { recursive: true })
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' })
const page = await browser.newPage()
await page.setViewport({ width: +W, height: +H })
const errs = []
page.on('pageerror', (e) => errs.push(e.message))
page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
await page.goto('http://localhost:4197/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 3200))
await page.screenshot({ path: `${dir}/00-hero.png` })
const ids = ['apropos', 'galerie', 'galerie+900', 'experiences', 'menu', 'citation', 'avis', 'actualites', 'faq', 'cta', 'footer']
let i = 1
for (const id of ids) {
  await page.evaluate(async (id) => {
    const [name, extra] = id.split('+')
    const el = name === 'cta' ? document.querySelector('main > section:last-of-type') : name === 'footer' ? document.querySelector('footer') : document.getElementById(name)
    const y = el.getBoundingClientRect().top + window.scrollY + (+extra || 0) - 72
    // défilement progressif pour déclencher les apparitions
    const from = window.scrollY
    for (let k = 1; k <= 12; k++) { window.scrollTo(0, from + ((y - from) * k) / 12); await new Promise((r) => setTimeout(r, 60)) }
  }, id)
  await new Promise((r) => setTimeout(r, 2600))
  await page.screenshot({ path: `${dir}/${String(i++).padStart(2, '0')}-${id.replace('+', '_')}.png` })
}
console.log(errs.length ? errs.join('\n') : 'aucune erreur console')
await browser.close()
