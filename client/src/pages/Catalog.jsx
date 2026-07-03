import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/ui/Loader';

const categoryLabels = {
  dress: 'Классические',
  diver: 'Дайверские',
  chronograph: 'Хронографы',
  field: 'Полевые',
  smart: 'Гибридные',
};

function FilterSection({ title, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-stone py-5">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between font-mono text-xs uppercase tracking-[0.15em] text-graphite"
      >
        {title}
        <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.25 }}>
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSections, setOpenSections] = useState({ category: true, brand: true, price: true, movement: true });

  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [movement, setMovement] = useState('');
  const [maxPrice, setMaxPrice] = useState(4200);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);
  const movements = useMemo(() => [...new Set(products.map((p) => p.movement))].sort(), [products]);
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (brand && p.brand !== brand) return false;
      if (movement && p.movement !== movement) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
  }, [products, category, brand, movement, maxPrice]);

  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  const resetFilters = () => {
    setCategory('');
    setBrand('');
    setMovement('');
    setMaxPrice(4200);
  };

  const activeFiltersCount = [category, brand, movement].filter(Boolean).length + (maxPrice < 4200 ? 1 : 0);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Каталог</span>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Все модели</h1>
      </div>

      <div className="grid gap-10 md:grid-cols-[240px_1fr]">
        <aside>
          <div className="flex items-center justify-between pb-4">
            <h2 className="font-body text-sm font-medium text-graphite">Фильтры</h2>
            {activeFiltersCount > 0 && (
              <button onClick={resetFilters} className="font-mono text-xs text-brass underline-offset-4 hover:underline">
                Сбросить
              </button>
            )}
          </div>

          <FilterSection title="Категория" isOpen={openSections.category} onToggle={() => toggleSection('category')}>
            <div className="flex flex-col gap-2">
              {categories.map((cat) => (
                <label key={cat} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="category"
                    checked={category === cat}
                    onChange={() => setCategory(category === cat ? '' : cat)}
                    className="accent-forest"
                  />
                  {categoryLabels[cat] ?? cat}
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Бренд" isOpen={openSections.brand} onToggle={() => toggleSection('brand')}>
            <div className="flex flex-col gap-2">
              {brands.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="brand"
                    checked={brand === b}
                    onChange={() => setBrand(brand === b ? '' : b)}
                    className="accent-forest"
                  />
                  {b}
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Механизм" isOpen={openSections.movement} onToggle={() => toggleSection('movement')}>
            <div className="flex flex-col gap-2">
              {movements.map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="movement"
                    checked={movement === m}
                    onChange={() => setMovement(movement === m ? '' : m)}
                    className="accent-forest"
                  />
                  {m}
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Цена" isOpen={openSections.price} onToggle={() => toggleSection('price')}>
            <input
              type="range"
              min="180"
              max="4200"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brass"
            />
            <div className="mt-2 font-mono text-xs text-graphite/70">до ${maxPrice}</div>
          </FilterSection>
        </aside>

        <div>
          {loading ? (
            <Loader label="Загружаем модели" />
          ) : (
            <ProductGrid products={filtered} emptyMessage="По этим фильтрам ничего нет — попробуйте сбросить." />
          )}
        </div>
      </div>
    </div>
  );
}
