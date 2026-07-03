const tones = {
  brass: 'bg-brass/15 text-brass border-brass/30',
  forest: 'bg-forest/10 text-forest border-forest/25',
  sage: 'bg-sage/15 text-sage border-sage/30',
  muted: 'bg-stone/50 text-graphite/70 border-stone',
};

export default function Badge({ children, tone = 'forest', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] ${tones[tone] ?? tones.forest} ${className}`}
    >
      {children}
    </span>
  );
}
