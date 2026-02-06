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
      <Navbar
        onNavigateHome={goHome}
        onNavigateSimulator={goToSimulator}
        onOpenInfo={() => setShowInfo(true)}
      />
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
          <div className={theme === 'dark' ? 'card max-w-xl w-full mx-4' : 'card-light max-w-xl w-full mx-4'}>
            <div className="flex items-center justify-between border-b border-slate-800/70 px-6 py-4">
              <h2 className="text-lg font-semibold">Pipeline Concepts Cheat Sheet</h2>
              <button
                onClick={() => setShowInfo(false)}
                className="rounded-full border border-slate-700/80 px-2 py-1 text-xs hover:bg-slate-800/70"
              >
                Close
              </button>
            </div>
            <div className="px-6 py-4 space-y-4 text-sm leading-relaxed">
              <section>
                <h3 className="font-semibold text-primary mb-1">What is pipelining?</h3>
                <p>
                  Pipelining splits instruction execution into stages (IF, ID, EX, MEM, WB). Multiple instructions
                  overlap in different stages so the CPU can start a new instruction every cycle instead of waiting for
                  the previous one to fully finish.
                </p>
              </section>
              <section>
                <h3 className="font-semibold text-primary mb-1">What is CPI?</h3>
                <p>
                  CPI (Cycles Per Instruction) is the average number of clock cycles needed to complete one
                  instruction. Ideal pipelining approaches CPI ≈ 1, depending on the pipeline depth and workload.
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

