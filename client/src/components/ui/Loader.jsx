import { motion } from 'framer-motion';

export default function Loader({ label = 'Загрузка' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24" role="status" aria-live="polite">
      <div className="relative h-14 w-14 rounded-full border-2 border-stone">
        <motion.span
          className="absolute left-1/2 top-1/2 h-5 w-[2px] origin-bottom rounded-full bg-forest"
          style={{ translateX: '-50%', translateY: '-100%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.span
          className="absolute left-1/2 top-1/2 h-3.5 w-[2px] origin-bottom rounded-full bg-brass"
          style={{ translateX: '-50%', translateY: '-100%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage">{label}</span>
    </div>
  );
}
