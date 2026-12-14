// node scripts/mobile.mjs <dossier> [largeur] [url] — captures mobile section par section + menu ouvert
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const [dir = 'shots-m', W = 390, url = 'http://localhost:5197/'] = process.argv.slice(2)
fs.mkdirSync(dir, { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' })
const p = await b.newPage()
await p.setViewport({ width: +W, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
const errs = []
p.on('pageerror', (e) => errs.push(e.message))
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
await p.goto(url, { waitUntil: 'networkidle0' })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
await wait(3200)
await p.screenshot({ path: `${dir}/00-hero.png` })
const stops = ['apropos', 'apropos+700', 'galerie', 'galerie+760', 'galerie+1400', 'experiences', 'experiences+760', 'menu', 'menu+500', 'citation', 'citation+640', 'avis', 'actualites', 'actualites+900', 'faq', 'cta', 'footer', 'footer+760']
let i = 1
for (const s of stops) {
  await p.evaluate(async (s) => {
    const [n, extra] = s.split('+')
    const el = n === 'cta' ? document.querySelector('main > section:last-of-type') : n === 'footer' ? document.querySelector('footer') : document.getElementById(n)
    const y = el.getBoundingClientRect().top + scrollY + (+extra || 0) - 60
    const from = scrollY
    for (let k = 1; k <= 10; k++) { window.scrollTo(0, from + ((y - from) * k) / 10); await new Promise((r) => setTimeout(r, 50)) }
  }, s)
  await wait(2300)
  await p.screenshot({ path: `${dir}/${String(i++).padStart(2, '0')}-${s.replace('+', '_')}.png` })
}
await p.evaluate(() => window.scrollTo(0, 0)); await wait(800)
await p.evaluate(() => document.querySelectorAll('[aria-label="Ouvrir le menu"]')[1].click()); await wait(1500)
await p.screenshot({ path: `${dir}/99-menu.png` })
const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
console.log('débordement horizontal :', over, 'px')
console.log(errs.length ? errs.join('\n') : 'aucune erreur console')
await b.close()
