// Images intermédiaires des animations : mosaïque (dépôt) et carrousel (changement de plat)
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const dir = process.argv[2] || 'frames'
fs.mkdirSync(dir, { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' })
const p = await b.newPage()
await p.setViewport({ width: 1440, height: 900 })
await p.goto('http://localhost:4197/', { waitUntil: 'networkidle0' })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const jump = (sel, off = 0) => p.evaluate((sel, off) => { const el = document.querySelector(sel); window.scrollTo(0, el.getBoundingClientRect().top + scrollY + off) }, sel, off)
await jump('#galerie', 380); 
for (const t of [150, 450, 800, 1600]) { await wait(t === 150 ? 150 : t - [150, 450, 800, 1600][[150, 450, 800, 1600].indexOf(t) - 1]); await p.screenshot({ path: `${dir}/mosaic-${t}.png` }) }
await jump('#menu', 330); await wait(2500)
await p.click('[aria-label="Plat suivant"]')
for (const t of [300, 700, 1500]) { await wait(t === 300 ? 300 : t - [300, 700, 1500][[300, 700, 1500].indexOf(t) - 1]); await p.screenshot({ path: `${dir}/carousel-${t}.png` }) }
await b.close()
