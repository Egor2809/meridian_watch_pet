import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { revealVariants, revealViewport } from '../../hooks/useScrollReveal';

export default function BrandStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="bg-paper py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream shadow-soft"
        >
          <motion.img
            style={{ y }}
            src="/watches/brand-story.jpg"
            alt="Мастерская Meridian"
            className="h-[120%] w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </motion.div>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">С 2014 года</span>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Мы делаем часы медленно — потому что спешка слышна в механизме
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite/75">
            Каждая модель проходит через руки одного и того же мастера от сборки до финальной проверки хода.
            Мы не гонимся за трендами — вместо этого возвращаемся к формам, которые не устаревают: чистый
            циферблат, честные материалы, механизм, которому можно доверять десятилетиями.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
