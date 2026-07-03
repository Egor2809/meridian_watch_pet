import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { revealVariants, revealViewport } from '../../hooks/useScrollReveal';
import Button from '../ui/Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="rounded-2xl bg-forest px-8 py-16 text-center shadow-soft sm:px-16"
      >
        <h2 className="font-display text-3xl text-paper sm:text-4xl">Будьте первыми</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-paper/75">
          Новости о лимитированных выпусках и приглашения на закрытые показы — не чаще раза в месяц.
        </p>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.p
              key="thanks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 font-mono text-sm uppercase tracking-[0.15em] text-brass"
            >
              Спасибо — вы в списке.
            </motion.p>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Электронная почта
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl border border-paper/30 bg-paper/10 px-4 py-3 text-sm text-paper placeholder:text-paper/50 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
              />
              <Button type="submit" variant="secondary" className="!border-paper/40 !text-paper hover:!border-brass hover:!text-brass">
                Подписаться
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
