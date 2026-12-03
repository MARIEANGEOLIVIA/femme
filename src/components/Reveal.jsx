import { motion, useReducedMotion } from 'framer-motion';

// Apparition douce au défilement. Désactivée si l'utilisateur réduit les animations.
export default function Reveal({ children, delay = 0, y = 18, style }) {
  const reduce = useReducedMotion();
  if (reduce) return <div style={style}>{children}</div>;
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
