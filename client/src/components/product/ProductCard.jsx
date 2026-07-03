import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from '../ui/Badge';
import CountUp from '../ui/CountUp';

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const [primaryImage, secondaryImage] = product.images;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-paper shadow-softer transition-shadow duration-500 hover:shadow-lift"
    >
      <Link to={`/product/${product.id}`} data-cursor-hover className="block">
        <div className="relative aspect-square overflow-hidden bg-stone/40">
          {!product.inStock && (
            <span className="absolute left-3 top-3 z-10">
              <Badge tone="muted">Нет в наличии</Badge>
            </span>
          )}
          {product.isNew && product.inStock && (
            <span className="absolute left-3 top-3 z-10">
              <Badge tone="brass">Новинка</Badge>
            </span>
          )}

          <motion.img
            src={primaryImage}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            animate={{ opacity: hovered ? 0 : 1, scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <motion.img
            src={secondaryImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 1.05 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-brass"
          />
        </div>

        <div className="flex flex-col gap-1 p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-sage">{product.brand}</span>
          <h3 className="font-display text-lg text-ink">{product.name}</h3>

          <div className="mt-2 flex items-center justify-between">
            <CountUp value={product.price} prefix="$" className="font-mono text-base text-graphite" />
            <span className="flex items-center gap-1 font-mono text-xs text-brass">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.9 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.5 21.7l1.8-7.3-5.7-4.9 7.5-.6L12 2z" />
              </svg>
              <CountUp value={product.rating} decimals={1} />
            </span>
          </div>

          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
            transition={{ duration: 0.3 }}
            className="mt-3 inline-flex w-fit items-center gap-1 font-mono text-xs uppercase tracking-[0.15em] text-forest"
          >
            Подробнее →
          </motion.span>
        </div>
      </Link>
    </motion.article>
  );
}
