/* Version mobile (≤ 1023 px). Maquette de référence : 390 px de large,
   1 unité Tailwind = 1 px de cette maquette. Mêmes textes, photos et
   vocabulaire de mouvement que l'ordinateur (dépôt, rideau, masque, écriture). */
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { BookOpen, CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin, Menu, Phone, Star, Utensils, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { COLLAGE, COLS, ROWS, type Tile } from '../sections/About'
import { FAQ, Item, NAV, SOCIAL } from '../sections/Closing'
import { TEL } from '../sections/Hero'
import { AUTOPLAY, DISHES } from '../sections/Selection'
import { AVIS, EVENTS, QUOTE } from '../sections/Social'
import { Btn, CountUp, EASE_IO, EASE_OUT, MaskTitle, Photo, Reveal, Script, VIEW, drop, goTo, useU } from '../ui'

type Lenis = { stop: () => void; start: () => void }
const lenis = () => (window as unknown as { lenis?: Lenis }).lenis

/* ── En-tête de section mobile ─────────────────────────────── */
function Head({ script, lines, text, action }: { script: string; lines: string[]; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6">
      <Script className="fs-26 text-or">{script}</Script>
      <MaskTitle lines={lines} delay={0.12} className="fs-44 lh-47 text-encre" />
      {text && (
        <Reveal delay={0.3} className="mt-10 fs-14 lh-22 text-gris">
          {text}
        </Reveal>
      )}
      {action && (
        <Reveal delay={0.4} className="mt-12">
          {action}
        </Reveal>
      )}
    </div>
  )
}

/* ═════════════ Menu plein écran ═════════════ */
function MenuSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) lenis()?.stop()
    else lenis()?.start()
  }, [open])
  const go = (id: string) => {
    onClose()
    setTimeout(() => goTo(id), 380)
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.6, ease: EASE_IO } }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.4, ease: EASE_IO } }}
          className="fixed inset-0 z-[60] flex flex-col bg-brun px-20 pt-12 pb-28 text-creme"
        >
          <div className="flex h-52 items-center justify-between">
            <img src="/img/logo-white.png" alt="AfroPolitain" className="h-28 w-32 object-contain" />
            <button onClick={onClose} aria-label="Fermer le menu" className="grid h-44 w-44 place-items-center border-[1.5px] border-creme/60 active:scale-95">
              <X className="h-20 w-20" strokeWidth={1.8} />
            </button>
          </div>
          <motion.nav
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
            className="mt-36 flex flex-col"
          >
            {NAV.map(([l, id], i) => (
              <button key={id} onClick={() => go(id)} className="flex items-baseline gap-14 overflow-hidden border-b border-creme/10 py-10 text-left">
                <motion.span variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE_OUT } } }} className="flex items-baseline gap-14">
                  <span className="w-22 font-script fs-18 text-or-doux">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display fs-38 lh-44">{l}</span>
                </motion.span>
              </button>
            ))}
          </motion.nav>
          <div className="flex-1" />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.6, ease: EASE_OUT } }} className="flex flex-col gap-16">
            <div className="flex flex-col gap-4 fs-13 text-creme/70">
              <span>203 Moossou, Grand-Bassam</span>
              <span>Ouvert 7j/7 · 12h-2h</span>
            </div>
            <Btn label="Réserver une table" icon={CalendarDays} href={TEL} className="w-full justify-between" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Burger({ onClick, dark = false }: { onClick: () => void; dark?: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label="Ouvrir le menu"
      className={`grid h-40 w-40 place-items-center border-[1.5px] transition-transform duration-150 active:scale-95 ${dark ? 'border-encre text-encre' : 'border-white text-white'}`}
    >
      <Menu className="h-18 w-18" strokeWidth={1.8} />
    </button>
  )
}

function StickyBar({ onMenu }: { onMenu: () => void }) {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.88))
  return (
    <motion.header
      initial={false}
      animate={{ y: show ? '0%' : '-100%' }}
      transition={{ duration: show ? 0.45 : 0.25, ease: EASE_OUT }}
      className="fixed inset-x-0 top-0 z-50 flex h-60 items-center gap-10 border-b border-ligne/70 bg-creme/90 px-20 backdrop-blur-md"
    >
      <button onClick={() => goTo('accueil')} aria-label="Retour en haut">
        <img src="/img/logo-dark.png" alt="AfroPolitain" className="h-26 w-30 object-contain" />
      </button>
      <div className="flex-1" />
      <a href={TEL} aria-label="Appeler" className="grid h-40 w-40 place-items-center bg-orange text-white active:scale-95">
        <Phone className="h-16 w-16" strokeWidth={1.8} />
      </a>
      <Burger onClick={onMenu} dark />
    </motion.header>
  )
}

/* ═════════════ Hero ═════════════ */
function Hero({ onMenu }: { onMenu: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -90])
  const textO = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  return (
    <section ref={ref} id="accueil" className="h-svh min-h-560 bg-creme p-8">
      <div className="relative h-full overflow-hidden bg-brun">
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <motion.img
            src="/img/photo-0.jpg"
            alt="La paillote de l'AfroPolitain Lounge"
            className="h-full w-full object-cover object-[50%_50%]"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: 2.8, ease: EASE_OUT }, opacity: { duration: 1.2 } }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#1B110999_0%,#1B110966_40%,#1B1109D9_100%)]" />

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.5 }}
          className="absolute inset-x-0 top-0 z-10 flex h-64 items-center gap-10 px-14"
        >
          <img src="/img/logo-white.png" alt="AfroPolitain" className="h-28 w-32 object-contain" />
          <div className="flex-1" />
          <a href={TEL} aria-label="Appeler" className="grid h-40 w-40 place-items-center bg-orange text-white active:scale-95">
            <Phone className="h-16 w-16" strokeWidth={1.8} />
          </a>
          <Burger onClick={onMenu} />
        </motion.div>

        <div className="absolute inset-0 flex flex-col items-center justify-center pb-40">
          <motion.div style={{ y: textY, opacity: textO }} className="flex flex-col items-center gap-2 text-center">
            <Script now delay={0.7} className="fs-30 text-or-doux">
              L'âme de Grand-Bassam
            </Script>
            <MaskTitle now as="h1" delay={0.85} lines={['AFROPOLITAIN', 'LOUNGE']} className="fs-62 lh-66 text-white" />
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-16 flex flex-col gap-18 px-16">
          <Reveal now delay={1.4} className="fs-14 lh-22 text-white/90">
            Saveurs ivoiriennes, antillaises & européennes. Un espace chaleureux au cœur de Grand-Bassam.
          </Reveal>
          <Reveal now delay={1.55} className="flex flex-col gap-10">
            <Btn label="Réserver une table" icon={CalendarDays} href={TEL} className="w-full justify-between" />
            <Btn label="Voir la carte" icon={Utensils} variant="light" onClick={() => goTo('menu')} className="w-full justify-between" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Bandeau() {
  const item = (k: number) => (
    <div key={k} className="flex shrink-0 items-center gap-10 pr-40">
      <Star className="h-14 w-14 text-encre" strokeWidth={1.8} />
      <span className="fs-13 text-encre">Soirée Grill & Chill chaque vendredi</span>
      <span className="font-display fs-14 text-encre underline underline-offset-3">Réservez</span>
    </div>
  )
  const half = (h: number) => (
    <div key={h} className="flex shrink-0">
      {[0, 1, 2, 3].map(item)}
    </div>
  )
  return (
    <button onClick={() => goTo('actualites')} className="bandeau flex h-44 w-full items-center overflow-hidden bg-or">
      <div className="marquee flex w-max">{[0, 1].map(half)}</div>
    </button>
  )
}

/* ═════════════ À propos ═════════════ */
function About() {
  return (
    <section id="apropos" className="flex flex-col gap-20 px-20 py-72">
      <Script className="fs-26 text-or">À Propos de Nous</Script>
      <MaskTitle lines={["L'AFROPOLITAIN", 'LOUNGE']} delay={0.12} className="-mt-8 fs-44 lh-47 text-encre" />
      <Reveal delay={0.25} className="fs-15 lh-25 text-texte">
        L'Afropolitain Lounge est un espace cosy et chaleureux au cœur de Grand-Bassam, conçu pour les couples, les familles et les groupes qui souhaitent vivre une
        expérience gastronomique unique.
      </Reveal>
      <Photo src="/img/photo-1.jpg" alt="La salle sous les lampes en osier" parallax={8} className="my-8 h-440 w-full" />
      <Reveal className="fs-15 lh-25 text-texte">
        Nos saveurs ivoiriennes, antillaises et européennes se rencontrent dans une ambiance conviviale et animée, ouverte 7 jours sur 7 de 12 h à 2 h du matin.
      </Reveal>
      <Reveal delay={0.1} className="flex flex-col gap-10 border-y border-ligne py-16">
        <span className="flex items-start gap-10 fs-14 lh-22 text-gris">
          <MapPin className="mt-3 h-16 w-16 shrink-0 text-orange" strokeWidth={1.8} />
          203 Moossou, Grand-Bassam, Côte d'Ivoire
        </span>
        <a href={TEL} className="flex items-center gap-10 fs-14 text-gris">
          <Phone className="h-16 w-16 text-orange" strokeWidth={1.8} />
          +225 07 07 74 07 40
        </a>
      </Reveal>
      <Reveal delay={0.15}>
        <Btn label="Notre histoire" icon={BookOpen} onClick={() => goTo('citation')} />
      </Reveal>
    </section>
  )
}

/* ═════════════ Mosaïque (2 colonnes décalées) ═════════════
   Même « dépôt » que sur ordinateur : chaque photo arrive d'en haut,
   tournée, ombre large, et se pose. Colonne de droite un temps après. */
const TILES = COLS.flatMap((c) => c.tiles)
const MCOLS = [TILES.filter((_, i) => i % 2 === 0), TILES.filter((_, i) => i % 2 === 1)]

function MTile({ t, col }: { t: Tile; col: number }) {
  const delay = col * 0.14
  const tilt = col ? -6 : 6
  if (t.kind === 'pol')
    return (
      <motion.figure initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} variants={drop(t.rot * 1.5, delay, tilt)} className="w-full">
        <motion.div
          variants={{
            hidden: { boxShadow: '0px 40px 50px rgba(27,17,9,0.30)' },
            show: { boxShadow: '0px 8px 18px rgba(27,17,9,0.10)', transition: { duration: 1.4, ease: EASE_OUT, delay } },
          }}
          className="flex flex-col items-center gap-4 bg-white px-8 pt-8 pb-6"
        >
          <img src={`/img/photo-${t.src}.jpg`} alt={t.label} loading="lazy" className="h-140 w-full object-cover" />
          <figcaption className="font-script fs-19 text-gris">{t.label}</figcaption>
        </motion.div>
      </motion.figure>
    )
  return (
    <motion.figure initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={drop(0, delay, tilt * 0.6)} className="relative h-230 w-full overflow-hidden">
      <motion.img
        src={`/img/photo-${t.src}.jpg`}
        alt={t.label}
        loading="lazy"
        variants={{ hidden: { scale: 1.2 }, show: { scale: 1, transition: { duration: 1.8, ease: EASE_OUT, delay } } }}
        className="h-full w-full object-cover"
      />
      <figcaption className="absolute bottom-0 left-0 bg-gradient-to-t from-brun/70 to-transparent px-12 pt-24 pb-8 font-script fs-20 text-creme">{t.label}</figcaption>
    </motion.figure>
  )
}

function MCol({ tiles, i, p }: { tiles: Tile[]; i: number; p: MotionValue<number> }) {
  const y = useTransform(p, [0, 1], i ? [-24, 24] : [24, -24])
  return (
    <motion.div style={{ y }} className={`flex flex-1 flex-col gap-12 ${i ? 'pt-48' : ''}`}>
      {tiles.map((t) => (
        <MTile key={t.src} t={t} col={i} />
      ))}
    </motion.div>
  )
}

function Occasions() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section id="galerie" className="flex flex-col gap-36 px-20 py-72">
      <Head
        script="Pour chaque occasion"
        lines={['Un Lounge pensé', 'pour vous']}
        text="Que vous soyez en couple, en famille ou entre amis, l'Afropolitain Lounge offre l'ambiance parfaite pour chaque moment."
      />
      <div ref={ref} className="flex items-start gap-12">
        {MCOLS.map((tiles, i) => (
          <MCol key={i} tiles={tiles} i={i} p={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

/* ═════════════ Vivez l'expérience ═════════════ */
const K = 0.72 // collage réduit
function MCollagePhoto({ p, i, prog }: { p: (typeof COLLAGE)[number]; i: number; prog: MotionValue<number> }) {
  const y = useTransform(prog, [0, 1], [p.depth * 22, p.depth * -22])
  return (
    <motion.div style={{ y, left: `calc(var(--u)*${p.l * K + 14})`, top: `calc(var(--u)*${p.t * K})` }} className="absolute">
      <motion.div
        variants={drop(p.r, 0.15 + i * 0.16, i % 2 ? -8 : 8)}
        style={{ width: `calc(var(--u)*${p.w * K})`, height: `calc(var(--u)*${p.h * K})`, transformOrigin: 'top left' }}
        className="overflow-hidden border-4 border-white shadow-[0px_10px_22px_#1B110933]"
      >
        <img src={`/img/photo-${p.src}.jpg`} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  )
}

function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section id="experiences" className="flex flex-col gap-28 px-20 py-72">
      <Head script="Ce qu'on propose" lines={["Vivez", "l'Expérience"]} />
      <motion.ul initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}>
        {ROWS.map(({ icon: I, n, t, d }) => (
          <motion.li
            key={n}
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }}
            className="relative flex gap-16 py-20"
          >
            <motion.span
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: EASE_OUT, delay: 0.15 } } }}
              className="absolute inset-x-0 bottom-0 h-px origin-left bg-ligne"
            />
            <I className="mt-4 h-24 w-24 shrink-0 text-encre" strokeWidth={1.5} />
            <div className="flex flex-col gap-4">
              <span className="font-script fs-19 lh-19 text-gris">{n}</span>
              <span className="font-display fs-22 lh-24 text-encre">{t}</span>
              <p className="mt-2 fs-13 lh-21 text-gris">{d}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
      <motion.div ref={ref} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="relative h-450 w-full">
        {COLLAGE.map((p, i) => (
          <MCollagePhoto key={p.src} p={p} i={i} prog={scrollYProgress} />
        ))}
      </motion.div>
    </section>
  )
}

/* ═════════════ Notre sélection : carrousel mobile ═════════════
   Carte principale au centre, les voisines dépassent sur les bords ;
   on glisse du doigt. L'encart se pose en bas de la carte active. */
const N = DISHES.length
const SLOTS: Record<number, { l: number; t: number; w: number; h: number; o: number }> = {
  [-2]: { l: -650, t: 18, w: 310, h: 440, o: 0 },
  [-1]: { l: -296, t: 18, w: 310, h: 440, o: 0.5 },
  0: { l: 30, t: 0, w: 330, h: 476, o: 1 },
  1: { l: 376, t: 18, w: 310, h: 440, o: 0.5 },
  2: { l: 720, t: 18, w: 310, h: 440, o: 0 },
}
const slotOf = (i: number, a: number) => ((i - a + N + 2) % N) - 2

function MCard({ i, active, u, onPick }: { i: number; active: number; u: number; onPick: (i: number) => void }) {
  const slot = slotOf(i, active)
  const prev = useRef(slot)
  const jump = Math.abs(slot - prev.current) > 1
  useEffect(() => {
    prev.current = slot
  }, [slot])
  const s = SLOTS[slot]
  const main = slot === 0
  const d = DISHES[i]
  return (
    <motion.div
      initial={false}
      animate={{ left: s.l * u, top: s.t * u, width: s.w * u, height: s.h * u, opacity: s.o, padding: 7 * u, borderColor: main ? 'rgba(22,16,7,1)' : 'rgba(22,16,7,0)' }}
      transition={jump ? { duration: 0 } : { duration: 0.85, ease: EASE_IO }}
      onClick={() => !main && onPick(i)}
      style={{ zIndex: main ? 3 : 1 }}
      className="absolute flex border-[1.5px] bg-creme"
    >
      <div className="relative flex-1 overflow-hidden">
        <motion.img src={`/img/photo-${d.src}.jpg`} alt={d.t} draggable={false} initial={false} animate={{ scale: main ? 1 : 1.12 }} transition={{ duration: 1, ease: EASE_IO }} className="h-full w-full object-cover" />
        <AnimatePresence>
          {main && (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE_OUT, delay: 0.5 } }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.18 } }}
              className="absolute inset-x-8 bottom-8 flex flex-col items-start gap-8 bg-white p-14 shadow-[0px_12px_26px_#1B110933]"
            >
              <h3 className="font-display fs-19 lh-19 text-encre uppercase">{d.t}</h3>
              <p className="fs-12 lh-18 text-gris">{d.d}</p>
              <span className="h-px w-full bg-ligne" />
              <div className="flex w-full flex-wrap items-center gap-x-14 gap-y-4 fs-11 text-gris">
                <span className="flex items-center gap-5">
                  <Utensils className="h-12 w-12" strokeWidth={1.8} />
                  {d.a}
                </span>
                <span className="flex items-center gap-5">
                  <Clock className="h-12 w-12" strokeWidth={1.8} />
                  {d.b}
                </span>
              </div>
              <Btn label="Découvrir" icon={Utensils} href={TEL} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function Selection() {
  const u = useU()
  const [active, setActive] = useState(0)
  const [touching, setTouching] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { margin: '-20% 0px -20% 0px' })
  const running = inView && !touching
  const go = useCallback((d: number) => setActive((a) => (a + d + N) % N), [])
  return (
    <section id="menu" className="flex flex-col gap-32 overflow-x-clip py-72">
      <div className="px-20">
        <Head
          script="À la carte"
          lines={['Notre', 'Sélection']}
          text="Choisissez parmi nos entrées, plats signatures, desserts et cocktails maison."
          action={<Btn label="Voir la carte" icon={Utensils} href={TEL} />}
        />
      </div>
      <motion.div
        ref={stage}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE_OUT }}
        onPanStart={() => setTouching(true)}
        onPanEnd={(_, info) => {
          setTouching(false)
          if (info.offset.x < -40 || info.velocity.x < -300) go(1)
          else if (info.offset.x > 40 || info.velocity.x > 300) go(-1)
        }}
        style={{ touchAction: 'pan-y' }}
        className="relative h-476 w-full select-none"
      >
        {DISHES.map((_, i) => (
          <MCard key={i} i={i} active={active} u={u} onPick={setActive} />
        ))}
      </motion.div>
      <div className="flex items-center justify-center gap-20">
        <button onClick={() => go(-1)} aria-label="Plat précédent" className="grid h-40 w-40 place-items-center border-[1.5px] border-encre text-encre active:scale-95">
          <ChevronLeft className="h-16 w-16" strokeWidth={1.8} />
        </button>
        <div className="flex items-center gap-8">
          {DISHES.map((d, i) => (
            <motion.button key={i} onClick={() => setActive(i)} aria-label={d.t} initial={false} animate={{ width: (i === active ? 32 : 8) * u }} transition={{ duration: 0.5, ease: EASE_IO }} className="relative h-8 overflow-hidden bg-ligne">
              {i === active && (
                <motion.span
                  key={`${active}-${running}`}
                  className="absolute inset-0 origin-left bg-encre"
                  initial={{ scaleX: running ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={running ? { duration: AUTOPLAY, ease: 'linear' } : { duration: 0 }}
                  onAnimationComplete={() => running && go(1)}
                />
              )}
            </motion.button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Plat suivant" className="grid h-40 w-40 place-items-center border-[1.5px] border-encre text-encre active:scale-95">
          <ChevronRight className="h-16 w-16" strokeWidth={1.8} />
        </button>
      </div>
    </section>
  )
}

/* ═════════════ Citation et chiffres ═════════════ */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = (i / n) * 0.75
  const opacity = useTransform(p, [start, start + 0.25], [0.16, 1])
  return <motion.span style={{ opacity }}>{w} </motion.span>
}

function Citation() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] })
  const words = QUOTE.split(' ')
  const stats = [
    { v: <><CountUp to={5} />/5</>, l: 'Note TripAdvisor' },
    { v: <><CountUp to={7} />j/7</>, l: 'Ouvert toute la semaine' },
    { v: <><CountUp to={12} />h-2h</>, l: "Horaires d'ouverture" },
  ]
  return (
    <section id="citation" className="flex flex-col gap-28 bg-brun px-20 py-72">
      <span className="font-display fs-64 lh-40 text-or-doux">“</span>
      <p ref={ref} className="fs-21 lh-32 text-creme">
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
        ))}
      </p>
      <div className="-mt-8 flex flex-col items-end">
        <Script delay={0.4} className="fs-30 text-or-doux">
          Koffi Houman
        </Script>
        <span className="fs-12 text-gris">Fondateur, Afropolitain Lounge</span>
      </div>
      <Photo src="/img/photo-3.jpg" alt="Le salon lounge" parallax={10} className="h-280 w-full" />
      <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.12 } } }} className="grid grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <motion.div key={i} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }} className="bg-creme p-4">
            <div className="flex h-full flex-col items-center gap-4 border-[1.5px] border-encre px-6 py-12 text-center">
              <span className="font-display fs-28 lh-30 text-encre">{s.v}</span>
              <span className="fs-10 lh-13 text-gris">{s.l}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ═════════════ Avis : rail de post-it ═════════════
   Chaque post-it tombe quand il entre à l'écran, y compris en glissant le rail. */
function Avis() {
  return (
    <section id="avis" className="flex flex-col gap-24 py-72">
      <div className="px-20">
        <Head script="Vos retours" lines={['Ce que nos', 'clients disent']} text="Découvrez ce que couples, familles et groupes pensent de leur expérience à l'Afropolitain Lounge." />
      </div>
      <div className="flex snap-x snap-mandatory gap-16 overflow-x-auto px-20 pt-20 pb-36 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {AVIS.map((a, i) => (
          <motion.figure
            key={a.n}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={drop(i % 2 ? -2 : 2, 0.05 + Math.min(i, 1) * 0.15, i % 2 ? -9 : 9)}
            className={`flex w-264 shrink-0 snap-center flex-col gap-14 px-22 py-24 shadow-[0px_10px_20px_#1B110926] ${a.bg}`}
          >
            <span className="font-display fs-32 lh-28 text-encre">“</span>
            <blockquote className="flex-1 fs-14 lh-22 text-encre">{a.q}</blockquote>
            <figcaption className="flex items-end">
              <span className="font-script fs-23 text-encre">{a.n}</span>
              <span className="flex-1" />
              <span className="fs-10 text-gris">{a.s}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <Reveal className="-mt-12 px-20 text-center font-script fs-20 text-gris">Glissez pour lire les autres avis</Reveal>
    </section>
  )
}

/* ═════════════ Événements ═════════════ */
function Events() {
  return (
    <section id="actualites" className="flex flex-col gap-32 px-20 py-72">
      <Head script="Dernières nouvelles" lines={['Actualités et', 'Événements']} text="Restez connectés pour ne rien manquer de nos soirées, promotions et événements spéciaux." />
      <div className="flex flex-col gap-20">
        {EVENTS.map((e) => (
          <motion.article
            key={e.t}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="flex flex-col border-2 border-orange p-2"
          >
            <Photo src={`/img/photo-${e.src}.jpg`} alt={e.t} delay={0.1} className="h-240 w-full" />
            <div className="flex flex-col items-start gap-8 px-16 pt-16 pb-20">
              <div className="flex items-center gap-10">
                <span className={`px-8 py-3 fs-10 tracking-[1px] text-white ${e.tagBg}`}>{e.tag}</span>
                <span className="fs-12 text-gris">{e.when}</span>
              </div>
              <h3 className="font-display fs-26 lh-26 text-encre">{e.t}</h3>
              <p className="fs-13 lh-21 text-gris">{e.d}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <Reveal>
        <Btn label="Tout voir" icon={CalendarDays} variant="dark" className="w-full justify-between" />
      </Reveal>
    </section>
  )
}

/* ═════════════ FAQ ═════════════ */
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="flex flex-col gap-32 px-20 py-72">
      <Head script="Avant de venir" lines={['Questions', 'Fréquentes']} text="Tout ce que vous devez savoir avant de réserver ou de venir nous rendre visite à Grand-Bassam." />
      <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }} className="flex flex-col gap-10">
        {FAQ.map((_, i) => (
          <Item key={i} i={i} open={open === i} setOpen={setOpen} />
        ))}
      </motion.div>
    </section>
  )
}

/* ═════════════ Appel final ═════════════ */
function Cta() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const clip = useTransform(scrollYProgress, [0, 0.85], ['inset(7% 6% 7% 6%)', 'inset(0% 0% 0% 0%)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])
  return (
    <section ref={ref} className="h-560 bg-creme p-8">
      <motion.div style={{ clipPath: clip }} className="relative h-full overflow-hidden bg-brun">
        <motion.img style={{ scale }} src="/img/photo-2.jpg" alt="La paillote de nuit" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#1B1109A6]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-20 px-24 text-center">
          <MaskTitle lines={['Prêt pour', "l'Expérience ?"]} className="fs-50 lh-54 text-white" />
          <Reveal delay={0.3} className="fs-15 lh-24 text-creme">
            Réservez votre table, renseignez-vous sur nos événements et venez vivre la vraie saveur de Grand-Bassam.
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
function Footer() {
  const frame = 'flex w-full flex-col gap-10 border border-creme/50 px-16 py-14'
  const head = 'fs-12 tracking-[1.5px] text-gris'
  return (
    <footer className="flex flex-col gap-44 bg-brun px-20 pt-64">
      <div className="flex flex-col items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEW}
          variants={{ show: { transition: { staggerChildren: 0.045 } } }}
          className="-mt-[0.12em] flex overflow-hidden pt-[0.12em] font-display fs-58 lh-62 text-or"
          aria-label="AFROPOLITAIN"
        >
          {'AFROPOLITAIN'.split('').map((l, i) => (
            <motion.span key={i} variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE_OUT } } }} className="inline-block">
              {l}
            </motion.span>
          ))}
        </motion.div>
        <div className="flex w-full justify-end pr-28">
          <Script delay={0.7} className="-mt-4 fs-34 text-sable">
            Lounge
          </Script>
        </div>
      </div>

      <div className="flex items-start gap-24">
        <motion.img
          src="/img/logo-white.png"
          alt=""
          initial={{ opacity: 0, rotate: -14, scale: 0.88 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={VIEW}
          transition={{ duration: 1.6, ease: EASE_IO }}
          className="h-150 w-124 object-contain object-top"
        />
        <nav className="grid flex-1 grid-cols-1 gap-14">
          <span className={head}>Navigation</span>
          {NAV.map(([l, id]) => (
            <button key={id} onClick={() => goTo(id)} className="flex items-center gap-8 text-left">
              <span className="h-px w-8 bg-gris" />
              <span className="font-display fs-16 lh-16 text-creme">{l}</span>
            </button>
          ))}
        </nav>
      </div>

      <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.12 } } }} className="flex flex-col gap-14">
        {[
          <div className={frame} key="c">
            <span className={head}>Contact</span>
            <a href={TEL} className="font-display fs-16 lh-18 text-creme">+225 07 07 74 07 40</a>
            <a href="mailto:reservation@afropolitain.ci" className="font-display fs-16 lh-18 text-creme">reservation@afropolitain.ci</a>
            <span className="font-display fs-16 lh-18 text-creme">Ouvert 7j/7 · 12h-2h</span>
          </div>,
          <div className={frame} key="l">
            <span className={head}>Localisation</span>
            <span className="font-display fs-16 lh-21 text-creme">203 Moossou, Grand-Bassam, Côte d'Ivoire</span>
          </div>,
          <div className={frame} key="s">
            <span className={head}>Nous suivre</span>
            {SOCIAL.map(({ n, h, I, href }) => (
              <a key={n} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-12">
                <span className="grid h-32 w-32 place-items-center rounded-full bg-creme text-brun">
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

      <div className="flex flex-col gap-8 border-t border-creme/10 py-20 fs-11 text-gris">
        <span>© 2026 Afropolitain Lounge · Grand-Bassam, Côte d'Ivoire</span>
        <span className="flex gap-16">
          <a href="#">Mentions légales</a>
          <a href="#">Confidentialité</a>
        </span>
      </div>
    </footer>
  )
}

export default function MobileApp() {
  const [menu, setMenu] = useState(false)
  const open = () => setMenu(true)
  return (
    <>
      <StickyBar onMenu={open} />
      <MenuSheet open={menu} onClose={() => setMenu(false)} />
      <main>
        <Hero onMenu={open} />
        <Bandeau />
        <About />
        <Occasions />
        <Experience />
        <Selection />
        <Citation />
        <Avis />
        <Events />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
