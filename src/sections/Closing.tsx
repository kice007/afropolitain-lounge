import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { CalendarDays, ChevronDown, Music2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { Btn, EASE_IO, EASE_OUT, FacebookIcon, InstagramIcon, MaskTitle, Reveal, Script, SectionHead, VIEW, goTo } from '../ui'
import { TEL } from './Hero'

/* ═════════════ FAQ ═════════════
   Seule la 1re réponse vient de la maquette ; les autres sont proposées
   d'après les infos connues du lieu (à valider par le client). */
export const FAQ = [
  ["Peut-on réserver une table à l'avance ?", 'Oui, nous acceptons les réservations par téléphone ou WhatsApp au +225 07 07 74 07 40. Conseillé le week-end.'],
  ["Quels sont les horaires d'ouverture ?", 'Nous sommes ouverts 7 jours sur 7, de 12 h à 2 h du matin.'],
  ['Proposez-vous des menus pour les groupes ?', 'Oui. Pour les groupes, les entreprises et les fêtes de famille, nous composons un menu avec vous : appelez-nous pour en parler.'],
  ['Y a-t-il un parking sur place ?', "Oui, un espace de stationnement est disponible à proximité de l'établissement."],
  ['Les événements sont-ils payants ?', "La plupart de nos soirées sont en entrée libre ; certains événements spéciaux se font sur réservation. Le détail est annoncé sur nos réseaux."],
  ['Acceptez-vous les paiements par carte ?', 'Oui, nous acceptons les cartes bancaires et le paiement mobile, en plus des espèces.'],
  ['Servez-vous des plats végétariens ?', 'Oui, plusieurs entrées et accompagnements sont végétariens, et la cuisine peut adapter certains plats sur demande.'],
  ['Peut-on organiser un anniversaire ?', 'Avec plaisir ! Décoration, gâteau, musique : prévenez-nous à la réservation et nous préparons tout.'],
  ['Le Wi-Fi est-il disponible ?', 'Oui, le Wi-Fi est gratuit pour nos clients.'],
  ["Comment se rendre à l'Afropolitain ?", 'Nous sommes au 203 Moossou, à Grand-Bassam. Besoin d’indications ? Appelez-nous au +225 07 07 74 07 40.'],
]

export function Item({ i, open, setOpen }: { i: number; open: boolean; setOpen: (i: number) => void }) {
  const [q, a] = FAQ[i]
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } } }}
      className={`w-full border-[1.5px] border-encre transition-colors duration-300 ${open ? 'bg-creme-fonce' : 'bg-transparent hover:bg-creme-fonce/50'}`}
    >
      <button onClick={() => setOpen(open ? -1 : i)} aria-expanded={open} className="flex w-full cursor-pointer items-center gap-16 px-22 py-18 text-left">
        <span className="flex-1 fs-15 text-encre">{q.replace(' ?', '\u00a0?')}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT }}>
          <ChevronDown className="h-16 w-16 text-encre" strokeWidth={1.8} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: { height: { duration: 0.4, ease: EASE_OUT }, opacity: { duration: 0.3, delay: 0.08 } } }}
            exit={{ height: 0, opacity: 0, transition: { height: { duration: 0.28, ease: EASE_OUT }, opacity: { duration: 0.15 } } }}
            className="overflow-hidden"
          >
            <p className="px-22 pb-18 fs-14 lh-22 text-gris">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  const col = (ids: number[]) => (
    <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }} className="flex flex-1 flex-col gap-14">
      {ids.map((i) => (
        <Item key={i} i={i} open={open === i} setOpen={setOpen} />
      ))}
    </motion.div>
  )
  return (
    <section id="faq" className="flex flex-col gap-56 px-80 py-120">
      <SectionHead script="Avant de venir" lines={['Questions', 'Fréquentes']} text="Tout ce que vous devez savoir avant de réserver ou de venir nous rendre visite à Grand-Bassam." />
      <div className="flex w-full items-start gap-32">
        {col([0, 1, 2, 3, 4])}
        {col([5, 6, 7, 8, 9])}
      </div>
    </section>
  )
}

/* ═════════════ Appel final ═════════════
   Le cadre s'ouvre en grand à mesure qu'on descend, la photo se pose. */
export function Cta() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const clip = useTransform(scrollYProgress, [0, 0.85], ['inset(9% 7% 9% 7%)', 'inset(0% 0% 0% 0%)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.22, 1])
  return (
    <section ref={ref} className="h-680 bg-creme p-12">
      <motion.div style={{ clipPath: clip }} className="relative h-full overflow-hidden bg-brun">
        <motion.img style={{ scale }} src="/img/photo-2.jpg" alt="La paillote de nuit" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#1B110999]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-24 text-center">
          <MaskTitle lines={['Prêt pour', "l'Expérience ?"]} className="fs-96 lh-101 text-white" />
          <Reveal delay={0.3} className="fs-18 lh-29 text-creme">
            Réservez votre table, renseignez-vous sur nos événements
            <br />
            et venez vivre la vraie saveur de Grand-Bassam.
          </Reveal>
          <Reveal delay={0.45}>
            <Btn label="Réserver une table" icon={CalendarDays} href={TEL} />
          </Reveal>
        </div>
      </motion.div>
    </section>
  )
}

/* ═════════════ Pied de page ═════════════ */
export const NAV = [
  ['Accueil', 'accueil'],
  ['À propos', 'apropos'],
  ['Expériences', 'experiences'],
  ['Menu & Carte', 'menu'],
  ['Galerie', 'galerie'],
  ['Actualités', 'actualites'],
  ['FAQ', 'faq'],
]
export const SOCIAL = [
  { n: 'Instagram', h: '@afropolitainlounge', I: InstagramIcon, href: 'https://www.instagram.com/afropolitainlounge/' },
  { n: 'Facebook', h: '@afropolitainlounge', I: FacebookIcon, href: '#' },
  { n: 'TikTok', h: '@afropolitain.lounge', I: Music2, href: '#' },
]

export function Footer() {
  const letters = 'AFROPOLITAIN'.split('')
  const frame = 'flex w-full flex-col gap-12 border border-creme/50 px-18 py-16'
  const head = 'fs-13 tracking-[1.5px] text-gris'
  return (
    <footer className="flex flex-col gap-72 bg-brun px-80 pt-100">
      {/* Logo écrit : les lettres montent une à une, puis « Lounge » s'écrit */}
      <div className="flex w-full flex-col items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEW}
          variants={{ show: { transition: { staggerChildren: 0.045 } } }}
          className="-mt-[0.12em] flex overflow-hidden pt-[0.12em] font-display fs-120 lh-126 text-or"
          aria-label="AFROPOLITAIN"
        >
          {letters.map((l, i) => (
            <motion.span key={i} variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE_OUT } } }} className="inline-block">
              {l}
            </motion.span>
          ))}
        </motion.div>
        <div className="flex w-640 justify-end">
          <Script delay={0.75} className="fs-56 text-sable">
            Lounge
          </Script>
        </div>
      </div>

      <div className="flex w-full items-start gap-40">
        <motion.img
          src="/img/logo-white.png"
          alt=""
          initial={{ opacity: 0, rotate: -14, scale: 0.88 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={VIEW}
          transition={{ duration: 1.6, ease: EASE_IO }}
          className="h-437 w-389 object-contain object-top"
        />
        <div className="flex-1" />
        <motion.nav initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }} className="flex w-240 flex-col items-start gap-20">
          <span className={head}>Navigation</span>
          {NAV.map(([l, id]) => (
            <motion.button
              key={id}
              variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } } }}
              onClick={() => goTo(id)}
              className="group flex cursor-pointer items-center gap-10"
            >
              <span className="h-px w-8 bg-gris transition-[width,background-color] duration-300 ease-out group-hover:w-20 group-hover:bg-or-doux" />
              <span className="font-display fs-17 lh-16 text-creme transition-colors duration-300 group-hover:text-or-doux">{l}</span>
            </motion.button>
          ))}
        </motion.nav>
        <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }} className="flex w-300 flex-col gap-20">
          {[
            <div className={frame} key="c">
              <span className={head}>Contact</span>
              <a href={TEL} className="font-display fs-16 lh-15 text-creme hover:text-or-doux">+225 07 07 74 07 40</a>
              <a href="mailto:reservation@afropolitain.ci" className="font-display fs-16 lh-15 text-creme hover:text-or-doux">reservation@afropolitain.ci</a>
              <span className="font-display fs-16 lh-15 text-creme">Ouvert 7j/7 · 12h-2h</span>
            </div>,
            <div className={frame} key="l">
              <span className={head}>Localisation</span>
              <span className="font-display fs-16 lh-21 text-creme">
                203 Moossou, Grand-Bassam
                <br />
                Côte d'Ivoire
              </span>
            </div>,
            <div className={frame} key="s">
              <span className={head}>Nous suivre</span>
              {SOCIAL.map(({ n, h, I, href }) => (
                <a key={n} href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-12">
                  <span className="grid h-32 w-32 place-items-center rounded-full bg-creme text-brun transition-[background-color,transform] duration-300 ease-out group-hover:scale-110 group-hover:bg-or-doux">
                    <I className="h-16 w-16" />
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="font-display fs-15 lh-14 text-creme">{n}</span>
                    <span className="fs-11 text-gris">{h}</span>
                  </span>
                </a>
              ))}
            </div>,
          ].map((el, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }}>
              {el}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="flex w-full items-center border-t border-creme/10 py-24 fs-12 text-gris">
        <span>© 2026 Afropolitain Lounge · Grand-Bassam, Côte d'Ivoire</span>
        <span className="flex-1" />
        <span className="flex gap-20">
          <a href="#" className="hover:text-creme">Mentions légales</a>
          <a href="#" className="hover:text-creme">Confidentialité</a>
        </span>
      </div>
    </footer>
  )
}
