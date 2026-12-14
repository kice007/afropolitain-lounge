import { AnimatePresence, motion, useInView } from 'motion/react'
import { ChevronLeft, ChevronRight, Clock, Utensils } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Btn, EASE_IO, EASE_OUT, SectionHead, useU } from '../ui'

/* Plats du carrousel. Seul « Grillades signature » vient de la maquette :
   les 4 autres textes sont proposés (à valider par le client). */
export const DISHES = [
  {
    src: 20,
    t: 'Grillades signature',
    d: 'Nos grillades sont marinées selon nos recettes, avec des épices africaines, pour une viande tendre et savoureuse.',
    a: 'Restaurant & Lounge',
    b: 'Dès 12 h',
  },
  {
    src: 19,
    t: 'Poisson braisé & alloco',
    d: 'Poisson entier braisé au feu de bois, alloco doré et sauce tomate-oignon : le grand classique ivoirien, servi généreux.',
    a: 'Cuisine ivoirienne',
    b: 'Midi & soir',
  },
  {
    src: 23,
    t: 'Brunch du dimanche',
    d: 'Alloco-œufs, jus naturels et viennoiseries artisanales, à partager en terrasse face au jardin.',
    a: 'Brunch',
    b: 'Dimanche, 11 h – 15 h',
  },
  {
    src: 7,
    t: 'Buffet Grill & Chill',
    d: 'Brochettes, poulet boucané et accompagnements servis à volonté pendant notre soirée du vendredi.',
    a: 'Soirée Grill & Chill',
    b: 'Vendredi dès 19 h',
  },
  {
    src: 18,
    t: 'Cocktails maison',
    d: 'Bissap, gingembre, fruits de la passion : nos cocktails sont préparés à la minute avec des fruits frais.',
    a: 'Bar & Lounge',
    b: "Jusqu'à 2 h",
  },
]
const N = DISHES.length
export const AUTOPLAY = 6

/* Places dans la scène (px maquette). -1 et 1 = cartes voisines, ±2 = hors champ. */
const SLOTS: Record<number, { l: number; t: number; w: number; h: number; o: number }> = {
  [-2]: { l: -560, t: 20, w: 320, h: 520, o: 0 },
  [-1]: { l: -160, t: 20, w: 320, h: 520, o: 0.55 },
  0: { l: 300, t: 0, w: 840, h: 560, o: 1 },
  1: { l: 1280, t: 20, w: 320, h: 520, o: 0.55 },
  2: { l: 1680, t: 20, w: 320, h: 520, o: 0 },
}
const slotOf = (i: number, active: number) => ((i - active + N + 2) % N) - 2

function Encart({ dish }: { dish: (typeof DISHES)[number] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: EASE_OUT, delay: 0.6 } }}
      exit={{ opacity: 0, y: 8, filter: 'blur(4px)', transition: { duration: 0.2, ease: 'easeOut' } }}
      className="absolute right-10 bottom-56 flex w-250 flex-col items-start gap-10 bg-white p-18 shadow-[0px_14px_30px_#1B110926]"
    >
      <h3 className="font-display fs-20 lh-19 text-encre uppercase">{dish.t}</h3>
      <p className="fs-12 lh-19 text-gris">{dish.d}</p>
      <span className="h-px w-full bg-ligne" />
      <div className="flex flex-col gap-4 fs-11 text-gris">
        <span className="flex items-center gap-6">
          <Utensils className="h-12 w-12" strokeWidth={1.8} />
          {dish.a}
        </span>
        <span className="flex items-center gap-6">
          <Clock className="h-12 w-12" strokeWidth={1.8} />
          {dish.b}
        </span>
      </div>
      <Btn label="Découvrir" icon={Utensils} href="tel:+2250707740740" />
    </motion.div>
  )
}

function Card({ i, active, u, onPick }: { i: number; active: number; u: number; onPick: (i: number) => void }) {
  const slot = slotOf(i, active)
  const prev = useRef(slot)
  // une carte qui passe d'un bord caché à l'autre saute sans être vue
  const jump = Math.abs(slot - prev.current) > 1
  useEffect(() => {
    prev.current = slot
  }, [slot])
  const s = SLOTS[slot]
  const isMain = slot === 0
  const dish = DISHES[i]
  return (
    <motion.div
      initial={false}
      animate={{
        left: s.l * u,
        top: s.t * u,
        width: s.w * u,
        height: s.h * u,
        opacity: s.o,
        padding: (isMain ? 10 : 8) * u,
        borderColor: isMain ? 'rgba(22,16,7,1)' : 'rgba(22,16,7,0)',
      }}
      transition={jump ? { duration: 0 } : { duration: 1, ease: EASE_IO }}
      onClick={() => !isMain && onPick(i)}
      style={{ zIndex: isMain ? 3 : Math.abs(slot) === 1 ? 2 : 1 }}
      className={`absolute flex border-[1.5px] bg-creme ${isMain ? '' : 'cursor-pointer hover:!opacity-80'}`}
      aria-hidden={Math.abs(slot) > 1}
    >
      <div className="relative flex-1 overflow-hidden">
        <motion.img
          src={`/img/photo-${dish.src}.jpg`}
          alt={dish.t}
          draggable={false}
          initial={false}
          animate={{ scale: isMain ? 1 : 1.12 }}
          transition={{ duration: 1.2, ease: EASE_IO }}
          className="h-full w-full object-cover"
        />
        <AnimatePresence>{isMain && <Encart key={i} dish={dish} />}</AnimatePresence>
      </div>
    </motion.div>
  )
}

export function Selection() {
  const u = useU()
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { margin: '-20% 0px -20% 0px' })
  const running = inView && !hover

  const go = useCallback((d: number) => setActive((a) => (a + d + N) % N), [])

  // clavier ← → quand le carrousel est à l'écran
  useEffect(() => {
    if (!inView) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [inView, go])

  return (
    <section id="menu" className="flex flex-col gap-56 overflow-x-clip py-120">
      <div className="px-80">
        <SectionHead
          script="À la carte"
          lines={['Notre Sélection']}
          text="Choisissez parmi nos entrées, plats signatures, desserts et cocktails maison."
          action={<Btn label="Voir la carte" icon={Utensils} href="tel:+2250707740740" />}
        />
      </div>

      <motion.div
        ref={stage}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        onPanEnd={(_, info) => {
          if (info.offset.x < -60 || info.velocity.x < -400) go(1)
          else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
        }}
        style={{ touchAction: 'pan-y' }}
        className="relative h-560 w-full select-none"
      >
        {DISHES.map((_, i) => (
          <Card key={i} i={i} active={active} u={u} onPick={setActive} />
        ))}
      </motion.div>

      {/* Points + flèches (icônes seules) ; le point actif se remplit pendant l'attente */}
      <div className="flex items-center justify-center gap-24">
        <button onClick={() => go(-1)} aria-label="Plat précédent" className="grid h-36 w-36 cursor-pointer place-items-center border-[1.5px] border-encre text-encre transition-[background-color,color,transform] duration-200 hover:bg-encre hover:text-creme active:scale-[0.95]">
          <ChevronLeft className="h-16 w-16" strokeWidth={1.8} />
        </button>
        <div className="flex items-center gap-8">
          {DISHES.map((d, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              aria-label={d.t}
              initial={false}
              animate={{ width: (i === active ? 36 : 8) * u }}
              transition={{ duration: 0.5, ease: EASE_IO }}
              className="relative h-8 cursor-pointer overflow-hidden bg-ligne"
            >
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
        <button onClick={() => go(1)} aria-label="Plat suivant" className="grid h-36 w-36 cursor-pointer place-items-center border-[1.5px] border-encre text-encre transition-[background-color,color,transform] duration-200 hover:bg-encre hover:text-creme active:scale-[0.95]">
          <ChevronRight className="h-16 w-16" strokeWidth={1.8} />
        </button>
      </div>
    </section>
  )
}
