import { motion } from 'framer-motion';
import { revealVariants, revealViewport, staggerContainer } from '../hooks/useScrollReveal';

const milestones = [
  { year: '2014', text: 'Первая мастерская на 40 квадратных метров и три часовщика.' },
  { year: '2018', text: 'Запуск первой полностью собственной линейки корпусов.' },
  { year: '2022', text: 'Открытие сервисного центра и программы пожизненного обслуживания.' },
  { year: '2026', text: 'Более 20 моделей и сообщество тех, кто ценит неторопливость.' },
];

export default function About() {
  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-4xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-brass"
        >
          О бренде
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl"
        >
          Часы для тех, кто умеет не спешить
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-graphite/75"
        >
          Meridian появился из простого раздражения: индустрия часов либо гонится за роскошью ради роскоши,
          либо штампует одноразовые аксессуары. Мы выбрали третий путь — честные механизмы, спокойный дизайн
          и цены без лишних наценок за логотип.
        </motion.p>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-6">
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="flex flex-col gap-10"
        >
          {milestones.map((m) => (
            <motion.div key={m.year} variants={revealVariants} className="flex gap-6 border-b border-stone pb-8">
              <span className="w-20 shrink-0 font-mono text-lg text-brass">{m.year}</span>
              <p className="text-base leading-relaxed text-graphite/80">{m.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto mt-24 max-w-4xl px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="rounded-2xl bg-paper p-10 text-center shadow-softer sm:p-16"
        >
          <h2 className="font-display text-3xl text-ink">Философия трёх правил</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {[
              { title: 'Механизм важнее логотипа', text: 'Мы не платим за узнаваемость — только за точность хода.' },
              { title: 'Материалы стареют красиво', text: 'Бронза, кожа, сталь — выбираем то, что становится лучше со временем.' },
              { title: 'Сервис на всю жизнь', text: 'Каждая модель может быть отремонтирована спустя десятилетия.' },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite/70">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
