import React from 'react';
import { motion } from 'framer-motion';

const Home = ({ onStart, theme, onOpenInfo }) => {
  const CardClass = theme === 'dark' ? 'card' : 'card-light';

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-4 py-10 md:px-6 lg:flex-row lg:py-16">
      <div className="flex-1 space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-slate-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          CAO interactive simulation suite
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
        >
          Computer Architecture <span className="text-primary">Simulation Lab</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="max-w-xl text-sm text-slate-300 md:text-base"
        >
          Run exam-relevant simulations for 5-stage pipelining, cache memory behavior, and arithmetic algorithms.
          Compare cycle-level traces and metrics directly from one workspace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="flex flex-wrap items-center gap-3"
        >
          <button
            onClick={onStart}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-primary/90"
          >
            Open Simulation Lab
          </button>
          <button
            onClick={onOpenInfo}
            className="rounded-full border border-slate-700/80 px-4 py-2 text-sm text-slate-300 hover:bg-slate-900/80"
          >
            Learn the theory
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`${CardClass} mt-4 max-w-lg border-dashed border-slate-600/70 p-4`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Included modules</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[0.65rem]">
            {['Pipeline', 'Cache Memory', 'Arithmetic Algorithms'].map((module) => (
              <span
                key={module}
                className="rounded-full border border-slate-700/80 bg-slate-900/70 px-2 py-1 font-medium text-slate-200"
              >
                {module}
              </span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-5 gap-1 text-[0.7rem] font-mono">
            {['IF', 'ID', 'EX', 'MEM', 'WB'].map((stage) => (
              <div
                key={stage}
                className="rounded-lg bg-slate-900/70 px-2 py-1 text-center text-slate-100 shadow-sm border border-slate-700/70"
              >
                {stage}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Use tabs in the workspace to switch between modules while preserving a consistent UI and metrics style.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.18 }}
        className="mt-10 w-full flex-1 lg:mt-0"
      >
        <div className={CardClass + ' shadow-soft'}>
          <div className="border-b border-slate-800/80 px-4 py-3 text-xs uppercase tracking-[0.2em] text-slate-400">
            Sample timeline
          </div>
          <div className="overflow-x-auto p-4">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">
                <tr>
                  <th className="px-2 py-1 text-left">Cycle</th>
                  <th className="px-2 py-1 text-left">I1</th>
                  <th className="px-2 py-1 text-left">I2</th>
                  <th className="px-2 py-1 text-left">I3</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5].map((c) => (
                  <tr key={c}>
                    <td className="px-2 py-1 text-slate-500">C{c + 1}</td>
                    {['IF', 'ID', 'EX', 'MEM', 'WB'].map((stage, idx) => {
                      const instrIndex = idx; // fake mapping for preview
                      const show =
                        (instrIndex === 0 && c < 5 && c === idx) ||
                        (instrIndex === 1 && c >= 1 && c - 1 === idx) ||
                        (instrIndex === 2 && c >= 2 && c - 2 === idx);
                      return (
                        <td key={stage} className="px-1 py-1">
                          {show && (
                            <div className="pipeline-cell pipeline-cell-stage text-[0.65rem]">
                              {stage}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default Home;

