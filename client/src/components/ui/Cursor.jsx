import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 25, stiffness: 300, mass: 0.5 });
  const springY = useSpring(y, { damping: 25, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    setIsTouch(!hasFinePointer);
    if (!hasFinePointer) return undefined;

    document.body.classList.add('has-custom-cursor');

    const move = (e) => {
      x.set(e.clientX - 16);
      y.set(e.clientY - 16);
      setIsVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor-hover]');
      setIsPointer(Boolean(target));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleOver);
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [x, y]);

  if (isTouch) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] h-8 w-8 rounded-full border border-brass/70 mix-blend-multiply"
      style={{ x: springX, y: springY }}
      animate={{
        scale: isPointer ? 1.8 : 1,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isPointer ? 'rgba(176, 141, 87, 0.15)' : 'rgba(46, 71, 57, 0.08)',
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
