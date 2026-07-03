import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О бренде' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount, lastAdded } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? 'rgba(251, 249, 244, 0.85)' : 'rgba(251, 249, 244, 0)',
        boxShadow: scrolled ? '0 10px 30px -18px rgba(43,43,40,0.35)' : '0 0 0 rgba(0,0,0,0)',
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? 'backdrop-blur-md' : ''}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <NavLink to="/" className="font-display text-2xl tracking-tight text-ink" data-cursor-hover>
          Meridian
        </NavLink>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                data-cursor-hover
                className={({ isActive }) =>
                  `relative font-body text-sm tracking-wide transition-colors duration-300 hover:text-brass ${
                    isActive ? 'text-brass' : 'text-graphite'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <NavLink to="/cart" className="relative" aria-label="Корзина" data-cursor-hover>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-ink"
            >
              <path d="M6 6h15l-1.5 9h-12L6 6Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 6 5 3H2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9.5" cy="20" r="1.2" />
              <circle cx="17.5" cy="20" r="1.2" />
            </svg>
            <AnimatePresence>
              {totalCount > 0 && (
                <motion.span
                  key={lastAdded}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brass font-mono text-[10px] text-paper"
                >
                  {totalCount}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>

          <button
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Меню"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
              className="h-[1.5px] w-6 bg-ink"
            />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="h-[1.5px] w-6 bg-ink" />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
              className="h-[1.5px] w-6 bg-ink"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-paper px-6 md:hidden"
          >
            {links.map((link) => (
              <li key={link.to} className="border-t border-stone py-4">
                <NavLink to={link.to} onClick={() => setMenuOpen(false)} className="font-body text-base">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
