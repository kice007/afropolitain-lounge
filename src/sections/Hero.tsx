import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { CalendarDays, Phone, Star, Utensils } from 'lucide-react'
import { useRef, useState } from 'react'
import { Btn, EASE_OUT, MaskTitle, Reveal, Script, goTo } from '../ui'

export const LINKS_L = [
  ['Accueil', 'accueil'],
  ['À propos', 'apropos'],
  ['Expériences', 'experiences'],
  ['Menu', 'menu'],
] as const
export const LINKS_R = [
  ['Actualités', 'actualites'],
  ['FAQ', 'faq'],
] as const
export const TEL = 'tel:+2250707740740'

function NavLink({ label, id, dark = false }: { label: string; id: string; dark?: boolean }) {
  return (
    <button
      onClick={() => goTo(id)}
      className={`relative cursor-pointer font-display fs-15 tracking-[0.5px] ${dark ? 'text-encre' : 'text-white'} after:absolute after:-bottom-4 after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:origin-left hover:after:scale-x-100 ${dark ? 'after:bg-orange' : 'after:bg-or-doux'}`}
    >
      {label}
    </button>
  )
}

/* Barre compacte qui descend une fois le hero passé */
export function StickyNav() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.92))
  return (
    <motion.header
      initial={false}
      animate={{ y: show ? '0%' : '-100%' }}
      transition={{ duration: show ? 0.45 : 0.25, ease: EASE_OUT }}
      className="fixed inset-x-0 top-0 z-50 flex h-72 items-center border-b border-ligne/70 bg-creme/85 px-80 backdrop-blur-md"
    >
      <div className="flex flex-1 items-center gap-36">
        {LINKS_L.map(([l, id]) => (
          <NavLink key={id} label={l} id={id} dark />
        ))}
      </div>
      <button onClick={() => goTo('accueil')} className="cursor-pointer" aria-label="Retour en haut">
        <img src="/img/logo-dark.png" alt="AfroPolitain" className="h-30 w-36 object-contain" />
      </button>
      <div className="flex flex-1 items-center justify-end gap-36">
        {LINKS_R.map(([l, id]) => (
          <NavLink key={id} label={l} id={id} dark />
        ))}
        <Btn label="Réserver" icon={CalendarDays} href={TEL} />
      </div>
    </motion.header>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -140])
  const textO = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section ref={ref} id="accueil" className="h-svh min-h-[calc(var(--u)*640)] bg-creme p-12">
      <div className="relative h-full overflow-hidden bg-brun">
        {/* Photo : se pose lentement (zoom arrière) puis glisse en parallaxe */}
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <motion.img
            src="/img/photo-0.jpg"
            alt="La paillote de l'AfroPolitain Lounge"
            className="h-full w-full object-cover"
            initial={{ scale: 1.18, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: 2.8, ease: EASE_OUT }, opacity: { duration: 1.2, ease: 'easeOut' } }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#1B110980_0%,#1B110973_45%,#1B1109C0_100%)]" />

        {/* Menu */}
        <motion.nav
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.5 } } }}
          className="absolute inset-x-0 top-0 z-10 flex h-88 items-center px-44"
        >
          <div className="flex flex-1 items-center gap-36">
            {LINKS_L.map(([l, id]) => (
              <motion.div key={id} variants={{ hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } } }}>
                <NavLink label={l} id={id} />
              </motion.div>
            ))}
          </div>
          <motion.img
            variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE_OUT } } }}
            src="/img/logo-white.png"
            alt="AfroPolitain"
            className="h-29 w-34 object-contain"
          />
          <div className="flex flex-1 items-center justify-end gap-36">
            {LINKS_R.map(([l, id]) => (
              <motion.div key={id} variants={{ hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } } }}>
                <NavLink label={l} id={id} />
              </motion.div>
            ))}
            <motion.div variants={{ hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } } }}>
              <Btn label="Appeler" icon={Phone} href={TEL} />
            </motion.div>
          </div>
        </motion.nav>

        {/* Centre */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-104">
          <motion.div style={{ y: textY, opacity: textO }} className="flex flex-col items-center gap-4 text-center">
            <Script now delay={0.7} className="fs-44 text-or-doux">
              L'âme de Grand-Bassam
            </Script>
            <MaskTitle now as="h1" delay={0.85} lines={['AFROPOLITAIN', 'LOUNGE']} className="fs-150 lh-158 text-white" />
          </motion.div>
        </div>

        {/* Bas */}
        <div className="absolute inset-x-0 bottom-44 flex items-end px-52">
          <Reveal now delay={1.45} className="fs-18 lh-28 text-white">
            Saveurs ivoiriennes, antillaises & européennes.
            <br />
            Un espace chaleureux au cœur de Grand-Bassam.
          </Reveal>
          <div className="flex-1" />
          <Reveal now delay={1.6} className="flex gap-16">
            <Btn label="Réserver une table" icon={CalendarDays} href={TEL} />
            <Btn label="Voir la carte" icon={Utensils} variant="light" onClick={() => goTo('menu')} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* Bandeau or : annonce qui défile en continu (pause au survol) */
export function Bandeau() {
  const item = (k: number) => (
    <div key={k} className="flex shrink-0 items-center gap-14 pr-72">
      <Star className="h-16 w-16 text-encre" strokeWidth={1.8} />
      <span className="fs-15 text-encre">Soirée Grill & Chill chaque vendredi — Réservez votre table dès maintenant</span>
      <button onClick={() => goTo('actualites')} className="cursor-pointer font-display fs-17 text-encre underline decoration-1 underline-offset-4 hover:text-brun">
        En savoir plus
      </button>
    </div>
  )
  const half = (h: number) => (
    <div key={h} className="flex shrink-0">
      {[0, 1, 2, 3].map(item)}
    </div>
  )
  return (
    <div className="bandeau flex h-52 items-center overflow-hidden bg-or">
      <div className="marquee flex w-max">{[0, 1].map(half)}</div>
    </div>
  )
}
