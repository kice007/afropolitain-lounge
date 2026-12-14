import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { CalendarDays, Quote } from 'lucide-react'
import { useRef } from 'react'
import { Btn, CountUp, EASE_OUT, Photo, Reveal, Script, SectionHead, VIEW, drop } from '../ui'

/* ═════════════ Citation et chiffres ═════════════
   La phrase du fondateur s'allume mot à mot au rythme du défilement. */
export const QUOTE = "Un lounge pensé pour célébrer les cultures à table. L'Afropolitain, c'est Grand-Bassam qui s'exprime."

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = (i / n) * 0.75
  const opacity = useTransform(p, [start, start + 0.25], [0.16, 1])
  return <motion.span style={{ opacity }}>{w} </motion.span>
}

export function Citation() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] })
  const words = QUOTE.split(' ')
  const stats = [
    { v: <><CountUp to={5} /> / 5</>, l: ['Note', 'TripAdvisor'] },
    { v: <><CountUp to={7} />j / 7</>, l: ['Ouvert toute', 'la semaine'] },
    { v: <><CountUp to={12} />h-2h</>, l: ['Horaires', "d'ouverture"] },
  ]
  return (
    <section id="citation" className="flex items-center gap-56 bg-brun px-80 py-100">
      <div ref={ref} className="flex w-400 flex-col gap-20">
        <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -10 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={VIEW} transition={{ type: 'spring', duration: 0.9, bounce: 0.3 }}>
          <Quote className="h-36 w-36 fill-or-doux text-or-doux" strokeWidth={1} />
        </motion.div>
        <p className="fs-22 lh-34 text-creme">
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
          ))}
        </p>
        <div className="flex flex-col items-end">
          <Script delay={0.5} className="fs-32 text-or-doux">
            Koffi Houman
          </Script>
          <Reveal delay={0.9} y={8} className="fs-12 text-gris">
            Fondateur, Afropolitain Lounge
          </Reveal>
        </div>
      </div>
      <Photo src="/img/photo-3.jpg" alt="Le salon lounge" parallax={10} className="h-440 flex-1" />
      <motion.div initial="hidden" whileInView="show" viewport={VIEW} variants={{ show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } } }} className="flex w-280 flex-col gap-16">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE_OUT } } }}
            className="bg-creme p-6"
          >
            <div className="flex items-center gap-16 border-[1.5px] border-encre px-20 py-14">
              <span className="font-display fs-40 lh-42 text-encre">{s.v}</span>
              <span className="fs-12 lh-16 text-gris">
                {s.l[0]}
                <br />
                {s.l[1]}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ═════════════ Avis : post-it épinglés ═════════════
   Ils tombent un à un, avec un petit rebond, puis on peut les attraper :
   lâchés, ils reviennent à leur place. */
export const AVIS = [
  { l: 12, t: 14, w: 300, r: 3, bg: 'bg-or-doux', q: "Parfait pour un dîner en couple. Service impeccable, cocktails créatifs et cuisine qui rappelle les saveurs d'enfance.", n: 'Jean-Pierre A.', s: 'TripAdvisor' },
  { l: 320, t: 30, w: 300, r: -2.5, bg: 'bg-sable', q: 'Endroit idéal pour se retrouver après le travail. La terrasse est magnifique au coucher du soleil.', n: 'David O.', s: 'Google' },
  { l: 640, t: 0, w: 300, r: 1.5, bg: 'bg-or-doux', q: "On a organisé un anniversaire ici, tout était parfait. La déco, la musique, les plats. Merci à toute l'équipe !", n: 'Famille Touré', s: 'Google' },
  { l: 960, t: 20, w: 300, r: -1.5, bg: 'bg-sable', q: "Un endroit magique ! Le kedjenou était divin et l'ambiance de la terrasse inoubliable.", n: 'Mariam K.', s: 'Google' },
  { l: 0, t: 270, w: 250, r: -2, bg: 'bg-or-doux', q: "Meilleur lounge de Grand-Bassam sans hésitation. L'alloco-saucisse est un chef-d'œuvre.", n: 'Nathalie D.', s: 'Facebook' },
  { l: 256, t: 290, w: 250, r: 2.5, bg: 'bg-sable', q: 'Le cocktail Bassam Mule est une révélation. Cadre agréable, personnel souriant.', n: 'Sophie L.', s: 'TripAdvisor' },
  { l: 512, t: 260, w: 250, r: -1, bg: 'bg-or-doux', q: 'Ambiance chaleureuse, musique afro au top et nourriture authentique. Un vrai voyage culinaire.', n: 'Kokou M.', s: 'Facebook' },
  { l: 768, t: 280, w: 250, r: 2, bg: 'bg-sable', q: 'La soirée Afro Beats était incroyable. Pleine de bonne énergie, DJ au top.', n: 'Inès B.', s: 'Instagram' },
  { l: 1024, t: 260, w: 250, r: -3, bg: 'bg-or-doux', q: 'Le brunch du dimanche vaut le détour : jus frais, alloco-œufs et vue sur la terrasse.', n: 'Awa S.', s: 'Google' },
]

export function Avis() {
  return (
    <section id="avis" className="flex flex-col gap-56 px-80 py-120">
      <SectionHead
        script="Vos retours"
        lines={['Ce que nos', 'clients disent']}
        text="Découvrez ce que couples, familles et groupes pensent de leur expérience à l'Afropolitain Lounge."
      />
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="relative h-560 w-full">
        {AVIS.map((a, i) => (
          <motion.figure
            key={a.n}
            variants={drop(a.r, 0.1 + i * 0.1, i % 2 ? -9 : 9)}
            drag
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
            whileHover={{ rotate: 0, scale: 1.04, transition: { type: 'spring', duration: 0.45, bounce: 0.25 } }}
            whileDrag={{ scale: 1.08, rotate: 0, cursor: 'grabbing', zIndex: 20 }}
            style={{ left: `calc(var(--u)*${a.l})`, top: `calc(var(--u)*${a.t})`, width: `calc(var(--u)*${a.w})`, transformOrigin: 'top left' }}
            className={`absolute flex cursor-grab flex-col gap-16 px-24 py-26 shadow-[0px_10px_20px_#1B110926] transition-shadow duration-300 hover:z-10 hover:shadow-[0px_22px_40px_#1B110933] ${a.bg}`}
          >
            <span className="font-display fs-34 lh-32 text-encre">“</span>
            <blockquote className="fs-14 lh-22 text-encre">{a.q}</blockquote>
            <figcaption className="flex w-full items-end">
              <span className="font-script fs-24 text-encre">{a.n}</span>
              <span className="flex-1" />
              <span className="fs-10 text-gris">{a.s}</span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  )
}

/* ═════════════ Actualités et événements ═════════════ */
export const EVENTS = [
  { src: 21, tag: 'PROMOTION', tagBg: 'bg-orange', when: 'Chaque vendredi', t: 'GRILL & CHILL', d: 'Brochettes, poulet boucané et bonne musique : notre soirée signature revient chaque vendredi dès 19 h.' },
  { src: 22, tag: 'SOIRÉE', tagBg: 'bg-[#A3262A]', when: 'Événement à venir', t: 'SOIRÉE AFRO BEATS', d: 'Une nuit de musique africaine, des cocktails signature et de la bonne humeur. Réservez votre table dès maintenant.' },
  { src: 23, tag: 'NOUVEAU', tagBg: 'bg-[#4E7329]', when: 'Disponible maintenant', t: 'MENU BRUNCH', d: 'Alloco-œufs, jus naturels et viennoiseries artisanales : notre brunch du dimanche, de 11 h à 15 h.' },
]

export function Events() {
  return (
    <section id="actualites" className="flex flex-col gap-56 px-80 py-120">
      <SectionHead
        script="Dernières nouvelles"
        lines={['Actualités et', 'Événements']}
        text="Restez connectés pour ne rien manquer de nos soirées, promotions et événements spéciaux."
        action={<Btn label="Tout voir" icon={CalendarDays} variant="dark" />}
      />
      <div className="flex w-full items-start gap-24">
        {EVENTS.map((e, i) => (
          <motion.article
            key={e.t}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.13 }}
            className="group flex flex-1 cursor-pointer flex-col border-2 border-orange p-2 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-6 hover:shadow-[0px_24px_40px_#1B11091F]"
          >
            <div className="h-400 w-full overflow-hidden">
              <Photo src={`/img/photo-${e.src}.jpg`} alt={e.t} delay={0.1 + i * 0.13} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" />
            </div>
            <div className="flex flex-col items-start gap-10 px-22 pt-20 pb-26">
              <div className="flex items-center gap-10">
                <span className={`px-10 py-4 fs-10 tracking-[1px] text-white ${e.tagBg}`}>{e.tag}</span>
                <span className="fs-12 text-gris">{e.when}</span>
              </div>
              <h3 className="font-display fs-28 lh-27 text-encre transition-colors duration-300 group-hover:text-orange">{e.t}</h3>
              <p className="fs-14 lh-22 text-gris">{e.d}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
