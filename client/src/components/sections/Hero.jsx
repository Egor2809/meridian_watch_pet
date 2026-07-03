import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Button from '../ui/Button';

const title = 'Время, которое не спешит';

const letterVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.03, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const yMain = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const yBack = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const yFront = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section ref={ref} className="relative flex min-h-[90vh] items-center overflow-hidden bg-cream">
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(176,141,87,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 md:grid-cols-2 md:pt-16">
        <div>
          <h1 className="font-display text-5xl leading-[1.05] text-ink sm:text-6xl md:text-7xl">
            {title.split(' ').map((word, wi) => (
              <span key={word} className="mr-4 inline-block overflow-hidden align-bottom">
                {word.split('').map((letter, li) => (
                  <motion.span
                    key={`${word}-${li}`}
                    custom={wi * 3 + li}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-base leading-relaxed text-graphite/75"
          >
            Механические и гибридные часы для людей, которые умеют ждать нужный момент. Коллекция, собранная
            вокруг тишины хорошего механизма.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex gap-4"
          >
            <Button as="link" to="/catalog" variant="primary">
              Смотреть каталог
            </Button>
            <Button as="link" to="/about" variant="secondary">
              О бренде
            </Button>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <motion.div
            style={{ y: yBack }}
            initial={{ opacity: 0, x: 40, rotate: 6, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, rotate: 6, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-6 top-6 h-3/5 w-3/5 overflow-hidden rounded-2xl shadow-soft"
          >
            <img
              src="/watches/hero-watch-2.png"
              alt="Rolex Submariner крупным планом на запястье"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </motion.div>

          <motion.div
            style={{ y: yMain }}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 bottom-0 h-4/5 w-4/5 overflow-hidden rounded-2xl shadow-lift"
          >
            <img
              src="/watches/hero-watch-1.png"
              alt="Дорогие наручные часы с сигарами на столе"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </motion.div>

          <motion.div
            style={{ y: yFront }}
            initial={{ opacity: 0, x: -20, y: -20, rotate: -8, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -8, scale: 1 }}
            transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-4 -right-4 h-2/5 w-2/5 overflow-hidden rounded-xl border-4 border-cream shadow-soft"
          >
            <img
              src="/watches/hero-watch-3.png"
              alt="Часы на запястье, крупный план"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute -bottom-8 left-4 rounded-xl bg-paper px-4 py-2 shadow-softer"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-brass">
              Швейцарские механизмы
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
