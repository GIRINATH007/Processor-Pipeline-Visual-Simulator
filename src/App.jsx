import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Simulator from './pages/Simulator';
import Navbar from './components/Navbar';

const THEME_KEY = 'ppvs-theme';

const App = () => {
  const [view, setView] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.classList.toggle('dark', saved === 'dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const goToSimulator = () => setView('simulator');
  const goHome = () => setView('home');

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-100 text-slate-900'}>
      <Navbar onNavigateHome={goHome} onNavigateSimulator={goToSimulator} onOpenInfo={() => setShowInfo(true)} />
      {view === 'home' ? (
        <Home onStart={goToSimulator} theme={theme} onOpenInfo={() => setShowInfo(true)} />
      ) : (
        <Simulator
          theme={theme}
          onOpenInfo={() => setShowInfo(true)}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        />
      )}
      {showInfo && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/70 backdrop-blur">
          <div className={theme === 'dark' ? 'card max-w-2xl w-full mx-4' : 'card-light max-w-2xl w-full mx-4'}>
            <div className="flex items-center justify-between border-b border-slate-800/70 px-6 py-4">
              <h2 className="text-lg font-semibold">CAO Concepts Cheat Sheet</h2>
              <button
                onClick={() => setShowInfo(false)}
                className="rounded-full border border-slate-700/80 px-2 py-1 text-xs hover:bg-slate-800/70"
              >
                Close
              </button>
            </div>
            <div className="space-y-4 px-6 py-4 text-sm leading-relaxed">
              <section>
                <h3 className="mb-1 font-semibold text-primary">Pipelining (Module 6)</h3>
                <p>
                  A 5-stage pipeline (IF, ID, EX, MEM, WB) overlaps instruction execution. CPI is total cycles divided
                  by instruction count; ideal CPI approaches 1 for long programs without stalls.
                </p>
              </section>
              <section>
                <h3 className="mb-1 font-semibold text-primary">Cache Memory (Module 4)</h3>
                <p>
                  Cache reduces average memory latency. Key metrics are hit rate, miss rate, and AMAT where
                  AMAT = hit time + miss rate * miss penalty.
                </p>
              </section>
              <section>
                <h3 className="mb-1 font-semibold text-primary">Arithmetic Algorithms (Module 5)</h3>
                <p>
                  Booth multiplication supports signed operands efficiently by conditional add/subtract and arithmetic
                  shifts. Restoring division computes quotient bit-by-bit while restoring remainder when subtraction goes
                  negative.
                </p>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

