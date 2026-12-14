import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react'
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'

/* ── Courbes (emil-design-eng) ─────────────────────────────── */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const // entrées
export const EASE_IO = [0.77, 0, 0.175, 1] as const // mouvements à l'écran
export const VIEW = { once: true, margin: '0px 0px -12% 0px' } as const

/* Largeur d'1 px maquette, en px réels : maquette 1440 sur ordinateur,
   390 sur mobile (plafonnée à 560 px pour les tablettes) */
export const MOBILE_MAX = 1023
export const uOf = (w: number) => (w > MOBILE_MAX ? w / 1440 : Math.min(w, 560) / 390)
export function useU() {
  const get = () => uOf(document.documentElement.clientWidth)
  const [u, setU] = useState(get)
  useEffect(() => {
    const f = () => setU(get())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return u
}

/* Bascule ordinateur / mobile */
export function useIsMobile() {
  const q = `(max-width: ${MOBILE_MAX}px)`
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [q])
  return m
}

/* Défilement doux vers une ancre (Lenis si présent) */
export function goTo(id: string) {
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: string, o?: object) => void } }).lenis
  if (lenis) lenis.scrollTo(`#${id}`, { offset: id === 'accueil' ? 0 : -72, duration: 1.4 })
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/* ── Bouton (jamais de flèche : icône seule dans le carré) ─── */
type Icon = ComponentType<{ className?: string; strokeWidth?: number }>
export function Btn({
  label,
  icon: I,
  variant = 'primary',
  href,
  onClick,
  className = '',
}: {
  label: string
  icon: Icon
  variant?: 'primary' | 'light' | 'dark'
  href?: string
  onClick?: () => void
  className?: string
}) {
  const box = {
    primary: 'bg-orange text-white hover:bg-orange-fonce',
    light: 'border-[1.5px] border-white text-white hover:bg-white/10',
    dark: 'border-[1.5px] border-encre text-encre hover:bg-encre/[0.04]',
  }[variant]
  const sq = {
    primary: 'bg-white text-orange',
    light: 'border-[1.5px] border-white text-white',
    dark: 'border-[1.5px] border-encre text-encre',
  }[variant]
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`group inline-flex cursor-pointer items-center gap-16 py-6 pr-6 pl-20 font-display fs-17 tracking-[0.3px] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out select-none active:scale-[0.97] ${box} ${className}`}
    >
      {label}
      <span className={`grid h-34 w-34 place-items-center ${sq}`}>
        <I className="h-16 w-16 transition-transform duration-300 ease-out group-hover:scale-115 group-hover:-rotate-6" strokeWidth={1.8} />
      </span>
    </Tag>
  )
}

/* ── Accroche manuscrite : « écrite » de gauche à droite ───── */
export function Script({ children, className = '', delay = 0, now = false }: { children: ReactNode; className?: string; delay?: number; now?: boolean }) {
  const trigger = now ? { animate: 'show' } : { whileInView: 'show', viewport: VIEW }
  return (
    <motion.span initial="hidden" {...trigger} className={`block ${className}`}>
      <motion.span
        className="inline-block pr-[0.15em] font-script"
        variants={{
          hidden: { clipPath: 'inset(0 100% 0 0)' },
          show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 1.2, ease: EASE_IO, delay } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

/* ── Titre display : chaque ligne monte depuis un masque ───── */
export function MaskTitle({
  lines,
  className = '',
  delay = 0,
  now = false,
  as = 'h2',
}: {
  lines: string[]
  className?: string
  delay?: number
  now?: boolean
  as?: 'h1' | 'h2' | 'h3'
}) {
  const Tag = motion[as]
  const trigger = now ? { animate: 'show' } : { whileInView: 'show', viewport: VIEW }
  return (
    <Tag
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: delay } } }}
      className={`font-display ${className}`}
    >
      {lines.map((l, i) => (
        // marge haute pour les accents (É, À) que le masque couperait
        <span key={i} className="-mt-[0.16em] -mb-[0.06em] block overflow-hidden pt-[0.16em] pb-[0.06em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '115%' },
              show: { y: '0%', transition: { duration: 1.05, ease: EASE_OUT } },
            }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* ── Apparition simple (fondu + légère montée) ─────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
  now = false,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  now?: boolean
}) {
  const trigger = now ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: VIEW }
  return (
    <motion.div initial={{ opacity: 0, y }} {...trigger} transition={{ duration: 0.9, ease: EASE_OUT, delay }} className={className}>
      {children}
    </motion.div>
  )
}

/* ── Photo : rideau qui se lève + zoom qui se pose + parallaxe ─ */
export function Photo({
  src,
  alt = '',
  className = '',
  parallax = 0,
  delay = 0,
  children,
}: {
  src: string
  alt?: string
  className?: string
  parallax?: number
  delay?: number
  children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`])
  return (
    <motion.div ref={ref} initial="hidden" whileInView="show" viewport={VIEW} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.25, ease: EASE_IO, delay } },
        }}
      >
        <motion.div className="absolute inset-x-0" style={{ y, top: `${-parallax}%`, bottom: `${-parallax}%` }}>
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
            variants={{
              hidden: { scale: 1.25 },
              show: { scale: 1, transition: { duration: 1.8, ease: EASE_OUT, delay } },
            }}
          />
        </motion.div>
      </motion.div>
      {children}
    </motion.div>
  )
}

/* ── En-tête de section commun ─────────────────────────────── */
export function SectionHead({ script, lines, text, action }: { script: string; lines: string[]; text?: string; action?: ReactNode }) {
  return (
    <div className="flex w-full items-end gap-40">
      <div className="flex flex-col gap-6">
        <Script className="fs-30 text-or">{script}</Script>
        <MaskTitle lines={lines} delay={0.15} className="fs-68 lh-71 text-encre" />
      </div>
      <div className="flex-1" />
      {text && (
        <Reveal delay={0.35} className="w-340 fs-15 lh-25 text-gris">
          {text}
        </Reveal>
      )}
      {action && <Reveal delay={0.45}>{action}</Reveal>}
    </div>
  )
}

/* ── Compteur (chiffres clés) ──────────────────────────────── */
export function CountUp({ to, duration = 1.4 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease: EASE_OUT, onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, duration])
  return (
    <span ref={ref} className="tabular-nums">
      {v}
    </span>
  )
}

/* ── « Dépôt » d'une photo sur la table (mosaïque, collage, post-it) ─ */
export function drop(rot: number, delay: number, tilt = 7): Variants {
  return {
    hidden: { opacity: 0, y: -70, rotate: rot + tilt, scale: 1.08 },
    show: {
      opacity: 1,
      y: 0,
      rotate: rot,
      scale: 1,
      transition: {
        type: 'spring',
        duration: 1.3,
        bounce: 0.18,
        delay,
        opacity: { duration: 0.55, ease: EASE_OUT, delay },
      },
    },
  }
}

/* ── Icônes de marque (absentes de lucide) ─────────────────── */
export const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
export const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
  </svg>
)
