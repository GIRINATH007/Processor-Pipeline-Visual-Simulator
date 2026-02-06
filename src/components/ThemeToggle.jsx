import React from 'react';
import { motion } from 'framer-motion';

const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onToggle}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900 text-sm text-slate-100 hover:bg-slate-800"
      aria-label="Toggle color theme"
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className={isDark ? 'text-amber-300' : 'text-yellow-300'}
      >
        {isDark ? '☾' : '☀'}
      </motion.span>
    </button>
  );
};

export default ThemeToggle;

