import { motion } from 'framer-motion';
import ProductGrid from '../product/ProductGrid';
import { revealVariants, revealViewport } from '../../hooks/useScrollReveal';

export default function FeaturedCollection({ products }) {
  if (!products?.length) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mb-12 flex flex-col gap-3"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Избранное</span>
        <h2 className="font-display text-3xl text-ink sm:text-4xl">Модели этого сезона</h2>
      </motion.div>

      <ProductGrid products={products} />
    </section>
  );
}
