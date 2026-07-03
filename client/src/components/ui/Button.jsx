import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-body text-sm font-medium tracking-wide transition-colors duration-300 ease-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:cursor-not-allowed disabled:opacity-50';

const variants = {
  primary: 'bg-forest text-paper hover:bg-brass',
  secondary: 'bg-transparent border border-graphite/20 text-graphite hover:border-brass hover:text-brass',
  ghost: 'bg-transparent text-graphite hover:text-brass',
};

export default function Button({
  as = 'button',
  to,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;
  const motionProps = {
    whileTap: { scale: 0.96 },
    whileHover: { scale: 1.02 },
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  };

  if (as === 'link' && to) {
    const MotionLink = motion(Link);
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...props}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
