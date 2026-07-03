import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGallery from '../components/product/ProductGallery';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import CountUp from '../components/ui/CountUp';
import Loader from '../components/ui/Loader';
import { useCart } from '../context/CartContext';

const specLabels = {
  movement: 'Механизм',
  caseMaterial: 'Материал корпуса',
  strap: 'Ремешок',
  waterResistance: 'Водозащита',
};

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-stone py-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between font-body text-sm font-medium text-graphite"
      >
        {title}
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }}>
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-3 text-sm leading-relaxed text-graphite/75">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    setProduct(null);

    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('not found');
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        return fetch('/api/products')
          .then((res) => res.json())
          .then((all) =>
            setRelated(all.filter((p) => p.category === data.category && p.id !== data.id).slice(0, 3))
          );
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Загружаем модель" />;

  if (notFound || !product) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-display text-3xl text-ink">Модель не найдена</h1>
        <Link to="/catalog" className="mt-6 inline-block font-mono text-sm text-brass underline-offset-4 hover:underline">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <div className="grid gap-12 md:grid-cols-2">
        <ProductGallery images={product.images} alt={`${product.brand} ${product.name}`} />

        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-sage">{product.brand}</span>
            {product.isNew && <Badge tone="brass">Новинка</Badge>}
            {!product.inStock && <Badge tone="muted">Нет в наличии</Badge>}
          </div>

          <h1 className="font-display text-4xl text-ink">{product.name}</h1>

          <CountUp value={product.price} prefix="$" className="mt-4 block font-mono text-2xl text-graphite" />

          <p className="mt-6 text-sm leading-relaxed text-graphite/75">{product.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-y-3 border-y border-stone py-6 text-sm">
            {Object.entries(specLabels).map(([key, label]) => (
              <div key={key} className="contents">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-sage">{label}</dt>
                <dd className="text-graphite">{product[key]}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-center gap-4">
            <Button onClick={handleAdd} disabled={!product.inStock} variant="primary">
              {product.inStock ? 'В корзину' : 'Недоступно'}
            </Button>
            <AnimatePresence>
              {added && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-xs uppercase tracking-[0.15em] text-forest"
                >
                  Добавлено ✓
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-10">
            <Accordion title="Описание и уход" defaultOpen>
              {product.description} Рекомендуем избегать контакта с агрессивной химией и раз в 2–3 года проводить
              сервисное обслуживание механизма.
            </Accordion>
            <Accordion title="Доставка и возврат">
              Доставка курьером 2–5 рабочих дней. Возврат возможен в течение 14 дней при сохранении товарного
              вида и упаковки.
            </Accordion>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-10 font-display text-3xl text-ink">Похожие модели</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
