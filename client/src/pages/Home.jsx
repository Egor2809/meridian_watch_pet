import { useEffect, useState } from 'react';
import Hero from '../components/sections/Hero';
import FeaturedCollection from '../components/sections/FeaturedCollection';
import BrandStory from '../components/sections/BrandStory';
import Newsletter from '../components/sections/Newsletter';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/ui/Loader';
import { motion } from 'framer-motion';
import { revealVariants, revealViewport } from '../hooks/useScrollReveal';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Loader label="Загружаем коллекцию" />;

  const featured = products.slice(0, 4);
  const newest = products.filter((p) => p.isNew);

  return (
    <>
      <Hero />
      <FeaturedCollection products={featured} />
      <BrandStory />

      {newest.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="mb-12 flex flex-col gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Только что</span>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Новинки</h2>
          </motion.div>
          <ProductGrid products={newest} />
        </section>
      )}

      <Newsletter />
    </>
  );
}
