'use client';

import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  glass = true,
  onClick,
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`rounded-2xl p-5 ${
        glass
          ? 'glass-card shadow-luxury dark:shadow-luxury-dark'
          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
