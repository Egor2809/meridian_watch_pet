import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { staggerContainer } from '../../hooks/useScrollReveal';

export default function ProductGrid({ products, emptyMessage = 'Ничего не найдено.' }) {
  if (!products.length) {
    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-stone">
        <p className="font-mono text-sm uppercase tracking-[0.15em] text-sage">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <motion.div
      layout
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
