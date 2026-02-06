import React from 'react';
import ThemeToggle from './ThemeToggle';

const ControlPanel = ({ hasStarted, hasInstructions, theme, onStart, onNext, onReset, onToggleTheme }) => {
  return (
    <div className="flex flex-col gap-3 px-4 py-3 text-xs md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2">
        <button
          onClick={onStart}
          disabled={!hasInstructions}
          className="rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-semibold text-white shadow-soft hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          Start Pipeline
        </button>
        <button
          onClick={onNext}
          disabled={!hasInstructions}
          className="rounded-full border border-slate-700/80 px-3 py-1.5 text-[0.7rem] text-slate-100 hover:bg-slate-900/80 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-600"
        >
          Next Clock Cycle
        </button>
        <button
          onClick={onReset}
          className="rounded-full border border-slate-800 px-3 py-1.5 text-[0.7rem] text-slate-300 hover:bg-slate-900/80"
        >
          Reset
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[0.7rem] text-slate-400">Theme</span>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;

