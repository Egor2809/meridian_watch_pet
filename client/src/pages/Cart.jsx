import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import CountUp from '../components/ui/CountUp';

function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, transition: { duration: 0.3 } }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-5 border-b border-stone py-6"
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone/40">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="flex-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-sage">{item.brand}</span>
        <h3 className="font-display text-lg text-ink">{item.name}</h3>
        <span className="font-mono text-sm text-graphite/70">${item.price}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          aria-label="Уменьшить количество"
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-stone text-graphite transition-colors hover:border-brass hover:text-brass"
        >
          −
        </button>
        <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
        <button
          aria-label="Увеличить количество"
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-stone text-graphite transition-colors hover:border-brass hover:text-brass"
        >
          +
        </button>
      </div>

      <div className="w-20 text-right font-mono text-sm text-ink">
        ${(item.price * item.quantity).toFixed(0)}
      </div>

      <button
        aria-label="Удалить из корзины"
        onClick={() => onRemove(item.id)}
        className="text-graphite/40 transition-colors hover:text-brass"
      >
        ✕
      </button>
    </motion.div>
  );
}

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  if (checkedOut) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <h1 className="font-display text-3xl text-ink">Заказ оформлен</h1>
          <p className="mt-4 text-sm text-graphite/70">
            Это демонстрационная витрина — реальная оплата не производится. Спасибо, что заглянули.
          </p>
          <Link to="/catalog" className="mt-8 inline-block">
            <Button variant="primary">Вернуться в каталог</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-display text-3xl text-ink">Корзина пуста</h1>
        <p className="mt-4 text-sm text-graphite/70">Загляните в каталог — там найдётся что-то по вкусу.</p>
        <Link to="/catalog" className="mt-8 inline-block">
          <Button variant="primary">В каталог</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 pt-32">
      <h1 className="mb-10 font-display text-4xl text-ink">Корзина</h1>

      <AnimatePresence initial={false}>
        {items.map((item) => (
          <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
        ))}
      </AnimatePresence>

      <div className="mt-10 flex flex-col items-end gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-sage">Итого</span>
          <CountUp value={totalPrice} prefix="$" className="font-display text-3xl text-ink" />
        </div>
        <Button onClick={handleCheckout} variant="primary">
          Оформить заказ
        </Button>
      </div>
    </div>
  );
}
