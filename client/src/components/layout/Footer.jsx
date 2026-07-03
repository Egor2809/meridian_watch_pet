import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <span className="font-display text-2xl text-ink">Meridian</span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-graphite/70">
            Часы, созданные для тех, кто ценит тишину хорошего механизма больше громких заявлений.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-sage">Навигация</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/catalog" className="transition-colors hover:text-brass">Каталог</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-brass">О бренде</Link></li>
            <li><Link to="/cart" className="transition-colors hover:text-brass">Корзина</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-sage">Контакты</h4>
          <ul className="mt-4 space-y-2 text-sm text-graphite/70">
            <li>hello@meridian-watches.com</li>
            <li>Пн–Пт, 10:00–19:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone px-6 py-6 text-center font-mono text-[11px] uppercase tracking-[0.15em] text-graphite/50">
        © {new Date().getFullYear()} Meridian — учебный pet-проект
      </div>
    </footer>
  );
}
