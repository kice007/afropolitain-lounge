import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { BookOpen, Flame, MapPin, Martini, Music, Phone, Umbrella } from 'lucide-react'
import { useRef } from 'react'
import { Btn, EASE_OUT, MaskTitle, Photo, Reveal, Script, SectionHead, VIEW, drop, goTo } from '../ui'

/* ═════════════ À propos ═════════════ */
export function About() {
  return (
    <section id="apropos" className="flex items-end gap-48 px-80 py-120">
      <div className="flex w-460 flex-col gap-24 self-stretch">
        <Script className="fs-30 text-or">À Propos de Nous</Script>
        <MaskTitle lines={["L'AFROPOLITAIN LOUNGE"]} delay={0.15} className="fs-52 lh-55 text-encre" />
        <Reveal delay={0.3} className="fs-16 lh-28 text-texte">
          L'Afropolitain Lounge est un espace cosy et chaleureux au cœur de Grand-Bassam, conçu pour les couples, les familles et les groupes qui souhaitent vivre une
          expérience gastronomique unique.
        </Reveal>
        <Reveal delay={0.4} className="fs-16 lh-28 text-texte">
          Nos saveurs ivoiriennes, antillaises et européennes se rencontrent dans une ambiance conviviale et animée, ouverte 7 jours sur 7 de 12 h à 2 h du matin.
        </Reveal>
        <Reveal delay={0.5}>
          <Btn label="Notre histoire" icon={BookOpen} onClick={() => goTo('citation')} />
        </Reveal>
      </div>
      <Photo src="/img/photo-1.jpg" alt="La salle sous les lampes en osier" parallax={8} className="h-640 w-470 shrink-0" />
      <div className="flex flex-1 flex-col gap-10">
        <Reveal delay={0.5} y={12} className="flex items-start gap-10">
          <MapPin className="mt-3 h-16 w-16 text-orange" strokeWidth={1.8} />
          <span className="fs-14 lh-22 text-gris">
            203 Moossou, Grand-Bassam
            <br />
            Côte d'Ivoire
          </span>
        </Reveal>
        <Reveal delay={0.6} y={12}>
          <a href="tel:+2250707740740" className="flex items-center gap-10 fs-14 text-gris transition-colors duration-200 hover:text-orange">
            <Phone className="h-16 w-16 text-orange" strokeWidth={1.8} />
            +225 07 07 74 07 40
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ═════════════ Pour chaque occasion : la mosaïque ═════════════
   Chaque photo « se dépose » sur la table : elle arrive d'un peu plus haut,
   légèrement tournée et agrandie, l'ombre portée encore large, puis se pose
   avec un ressort doux. L'ordre suit les colonnes de gauche à droite,
   ligne par ligne, comme une main qui distribue des tirages. */
export type Tile = { kind: 'full' | 'pol'; src: number; label: string; rot: number }
export const COLS: { offset: boolean; tiles: Tile[] }[] = [
  { offset: false, tiles: [{ kind: 'full', src: 4, label: 'Dîner à deux', rot: 0 }, { kind: 'pol', src: 5, label: 'Groupes', rot: 1 }] },
  { offset: true, tiles: [{ kind: 'pol', src: 6, label: 'Brunch', rot: -1 }, { kind: 'full', src: 7, label: 'Buffet', rot: 0 }] },
  { offset: false, tiles: [{ kind: 'full', src: 8, label: 'Soirée', rot: 0 }, { kind: 'pol', src: 9, label: 'Famille', rot: 1 }] },
  { offset: true, tiles: [{ kind: 'pol', src: 10, label: 'Cocktails', rot: -1 }, { kind: 'full', src: 11, label: 'BBQ de nuit', rot: 0 }] },
  { offset: false, tiles: [{ kind: 'full', src: 12, label: 'Au calme', rot: 0 }, { kind: 'pol', src: 13, label: 'Cocktails du bar', rot: 1 }] },
]

function MosaicTile({ t, col, row }: { t: Tile; col: number; row: number }) {
  const delay = col * 0.11 + row * 0.04
  const tilt = (col + row) % 2 ? -6 : 6
  const shadow = {
    hidden: { boxShadow: '0px 46px 60px rgba(27,17,9,0.32)' },
    show: { boxShadow: '0px 10px 22px rgba(27,17,9,0.10)', transition: { duration: 1.4, ease: EASE_OUT, delay } },
  }
  if (t.kind === 'pol')
    return (
      <motion.figure
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        variants={drop(t.rot, delay, tilt)}
        whileHover={{ rotate: 0, scale: 1.03, y: -6, transition: { type: 'spring', duration: 0.5, bounce: 0.2 } }}
        className="group relative z-0 w-full hover:z-10"
      >
        <motion.div variants={shadow} className="flex flex-col items-center gap-8 bg-white px-12 pt-12 pb-10">
          <div className="h-230 w-full overflow-hidden">
            <img src={`/img/photo-${t.src}.jpg`} alt={t.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          </div>
          <figcaption className="font-script fs-24 text-gris">{t.label}</figcaption>
        </motion.div>
      </motion.figure>
    )
  return (
    <motion.figure
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={drop(0, delay, tilt * 0.6)}
      className="group relative h-420 w-full overflow-hidden"
    >
      <motion.img
        src={`/img/photo-${t.src}.jpg`}
        alt={t.label}
        loading="lazy"
        variants={{ hidden: { scale: 1.2 }, show: { scale: 1, transition: { duration: 1.8, ease: EASE_OUT, delay } } }}
        className="h-full w-full object-cover"
      />
      {/* légende au survol */}
      <div className="absolute inset-0 bg-gradient-to-t from-brun/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <figcaption className="absolute bottom-16 left-18 translate-y-8 font-script fs-28 text-creme opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
        {t.label}
      </figcaption>
    </motion.figure>
  )
}

function MosaicCol({ c, i, progress }: { c: (typeof COLS)[number]; i: number; progress: MotionValue<number> }) {
  // les colonnes glissent à des vitesses opposées : profondeur discrète
  const dir = i % 2 ? -1 : 1
  const y = useTransform(progress, [0, 1], [dir * 34, dir * -34])
  return (
    <motion.div style={{ y }} className={`flex flex-1 flex-col gap-20 ${c.offset ? 'pt-40' : ''}`}>
      {c.tiles.map((t, r) => (
        <MosaicTile key={t.src} t={t} col={i} row={c.offset ? 1 - r : r} />
      ))}
    </motion.div>
  )
}

export function Occasions() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section id="galerie" className="flex flex-col gap-56 px-80 py-120">
      <SectionHead
        script="Pour chaque occasion"
        lines={['Un Lounge pensé', 'pour vous']}
        text="Que vous soyez en couple, en famille ou entre amis, l'Afropolitain Lounge offre l'ambiance parfaite pour chaque moment."
      />
      <div ref={ref} className="flex w-full items-start gap-20 px-6 py-8">
        {COLS.map((c, i) => (
          <MosaicCol key={i} c={c} i={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

/* ═════════════ Vivez l'expérience ═════════════ */
export const ROWS = [
  { icon: Martini, n: '01', t: 'Bar & Cocktails', d: 'Des créations maison aux saveurs tropicales et africaines, à siroter en terrasse ou au comptoir.' },
  { icon: Flame, n: '02', t: 'Cuisine ivoirienne', d: 'Kedjenou, alloco, poulet boucané : des recettes authentiques servies avec fierté.' },
  { icon: Umbrella, n: '03', t: 'Terrasse & Ambiance', d: 'Un cadre chaleureux en plein air, idéal pour se retrouver entre amis ou en famille.' },
  { icon: Music, n: '04', t: 'Événements & Soirées', d: "Grill & Chill, soirées à thème, concerts : l'Afropolitain s'anime pour vous." },
]
export const COLLAGE = [
  { src: 14, l: 12, t: 28, w: 230, h: 280, r: 4, depth: 1.3, alt: 'Cocktails pastèque' },
  { src: 15, l: 210, t: 60, w: 230, h: 300, r: -3, depth: 0.6, alt: 'Le barman' },
  { src: 16, l: 20, t: 330, w: 220, h: 260, r: -2, depth: 0.9, alt: 'La tireuse' },
  { src: 17, l: 228, t: 352, w: 220, h: 250, r: 3, depth: 1.6, alt: 'Cocktail à l’orange' },
]

function CollagePhoto({ p, i, mx, my }: { p: (typeof COLLAGE)[number]; i: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * p.depth * 26)
  const y = useTransform(my, (v) => v * p.depth * 20)
  return (
    <motion.div style={{ x, y, left: `calc(var(--u)*${p.l})`, top: `calc(var(--u)*${p.t})` }} className="absolute hover:z-10">
      <motion.div
        variants={drop(p.r, 0.2 + i * 0.16, i % 2 ? -8 : 8)}
        whileHover={{ rotate: 0, scale: 1.05, transition: { type: 'spring', duration: 0.5, bounce: 0.2 } }}
        style={{ width: `calc(var(--u)*${p.w})`, height: `calc(var(--u)*${p.h})`, transformOrigin: 'top left' }}
        className="overflow-hidden border-6 border-white shadow-[0px_12px_28px_#1B110933]"
      >
        <img src={`/img/photo-${p.src}.jpg`} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  )
}

export function Experience() {
  // parallaxe à la souris, amortie par un ressort (décoratif)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const mx = useSpring(rx, { stiffness: 60, damping: 18 })
  const my = useSpring(ry, { stiffness: 60, damping: 18 })
  return (
    <section id="experiences" className="flex items-center gap-40 px-80 py-120">
      <div className="flex w-760 flex-col gap-36">
        <div className="flex flex-col gap-6">
          <Script className="fs-30 text-or">Ce qu'on propose</Script>
          <MaskTitle lines={["Vivez l'Expérience"]} delay={0.15} className="fs-68 lh-71 text-encre" />
        </div>
        <motion.ul initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }} className="w-full">
          {ROWS.map(({ icon: I, n, t, d }) => (
            <motion.li
              key={n}
              variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }}
              className="group relative flex items-center gap-28 py-26"
            >
              {/* filet qui se trace de gauche à droite */}
              <motion.span
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: EASE_OUT, delay: 0.15 } } }}
                className="absolute inset-x-0 bottom-0 h-px origin-left bg-ligne"
              />
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-orange transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <I className="h-28 w-28 shrink-0 text-encre transition-colors duration-300 group-hover:text-orange" strokeWidth={1.5} />
              <div className="flex w-240 flex-col gap-2 transition-transform duration-300 ease-out group-hover:translate-x-6">
                <span className="font-script fs-22 text-gris transition-colors duration-300 group-hover:text-orange">{n}</span>
                <span className="font-display fs-26 lh-25 text-encre">{t}</span>
              </div>
              <p className="flex-1 fs-14 lh-22 text-gris">{d}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          rx.set((e.clientX - b.left) / b.width - 0.5)
          ry.set((e.clientY - b.top) / b.height - 0.5)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
        className="relative h-640 flex-1"
      >
        {COLLAGE.map((p, i) => (
          <CollagePhoto key={p.src} p={p} i={i} mx={mx} my={my} />
        ))}
      </motion.div>
    </section>
  )
}
