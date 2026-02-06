import React from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ onNavigateHome, onNavigateSimulator, onOpenInfo }) => {
  return (
    <nav className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 dark:bg-slate-950/80 bg-opacity-80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <button onClick={onNavigateHome} className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0.9, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/20 text-primary shadow-soft"
          >
            <span className="text-lg font-black">μ</span>
          </motion.div>
          <div className="text-left">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Visualizer</p>
            <p className="text-sm font-semibold">Processor Pipeline</p>
          </div>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenInfo}
            className="hidden rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800/80 md:inline-flex"
          >
            Concepts
          </button>
          <button
            onClick={onNavigateSimulator}
            className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-soft hover:bg-primary/90 md:inline-flex"
          >
            Open Simulator
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

