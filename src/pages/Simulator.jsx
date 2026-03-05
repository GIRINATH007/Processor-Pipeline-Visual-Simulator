import React, { useMemo, useState } from 'react';
import InstructionInput from '../components/InstructionInput';
import PipelineTable from '../components/PipelineTable';
import ControlPanel from '../components/ControlPanel';
import MetricsPanel from '../components/MetricsPanel';
import { buildPipelineFromText } from '../utils/pipelineEngine';
import CacheSimulator from '../components/simulators/CacheSimulator';
import ArithmeticSimulator from '../components/simulators/ArithmeticSimulator';

const TAB_META = {
  pipeline: {
    title: 'Pipeline Simulator',
    subtitle: 'Step cycle-by-cycle through a classic 5-stage in-order pipeline.'
  },
  cache: {
    title: 'Cache Memory Simulator',
    subtitle: 'Measure hit/miss behavior for direct, set-associative, and fully-associative caches.'
  },
  arithmetic: {
    title: 'Arithmetic Algorithms Simulator',
    subtitle: 'Visualize Booth multiplication and restoring division at register level.'
  }
};

const PipelineSimulator = ({ theme, onToggleTheme }) => {
  const [instructionsText, setInstructionsText] = useState(
    ['ADD R1,R2,R3', 'SUB R4,R1,R5', 'LOAD R6,100', 'JMP 24'].join('\n')
  );
  const [hasStarted, setHasStarted] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(0);

  const pipelineState = useMemo(() => buildPipelineFromText(instructionsText), [instructionsText]);
  const { matrix, instructions, metrics, stageDescriptions } = pipelineState;
  const maxCycleIndex = matrix.length ? matrix.length - 1 : 0;

  const handleStart = () => {
    if (!instructions.length) return;
    setHasStarted(true);
    setCurrentCycle(0);
  };

  const handleNext = () => {
    if (!hasStarted) {
      handleStart();
      return;
    }
    setCurrentCycle((prev) => (prev >= maxCycleIndex ? prev : prev + 1));
  };

  const handleReset = () => {
    setHasStarted(false);
    setCurrentCycle(0);
  };

  const handleLoadExample = () => {
    setInstructionsText(['ADD R1,R2,R3', 'SUB R4,R1,R5', 'LOAD R6,100', 'BRANCH 40', 'ADD R2,R1,R6'].join('\n'));
    setHasStarted(false);
    setCurrentCycle(0);
  };

  const CardClass = theme === 'dark' ? 'card' : 'card-light';

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)]">
        <div className={CardClass + ' flex flex-col'}>
          <InstructionInput value={instructionsText} onChange={setInstructionsText} onLoadExample={handleLoadExample} />
          <div className="border-t border-slate-800/70">
            <ControlPanel
              hasStarted={hasStarted}
              hasInstructions={instructions.length > 0}
              theme={theme}
              onStart={handleStart}
              onNext={handleNext}
              onReset={handleReset}
              onToggleTheme={onToggleTheme}
            />
          </div>
        </div>

        <div className={CardClass + ' flex min-h-[320px] flex-col'}>
          <PipelineTable
            matrix={matrix}
            instructions={instructions}
            currentCycle={hasStarted ? currentCycle : -1}
            stageDescriptions={stageDescriptions}
          />
        </div>
      </div>

      <div className="mt-4">
        <div className={CardClass}>
          <MetricsPanel metrics={metrics} currentCycle={hasStarted ? currentCycle : 0} />
        </div>
      </div>
    </>
  );
};

const Simulator = ({ theme, onOpenInfo, onToggleTheme }) => {
  const [activeTab, setActiveTab] = useState('pipeline');
  const tabMeta = TAB_META[activeTab];

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{tabMeta.title}</h2>
          <p className="text-xs text-slate-400 md:text-sm">{tabMeta.subtitle}</p>
        </div>
        <button
          onClick={onOpenInfo}
          className="rounded-full border border-slate-700/80 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-900/80"
        >
          View course concepts
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <TabButton
          label="Pipeline"
          active={activeTab === 'pipeline'}
          onClick={() => setActiveTab('pipeline')}
        />
        <TabButton label="Cache" active={activeTab === 'cache'} onClick={() => setActiveTab('cache')} />
        <TabButton
          label="Arithmetic"
          active={activeTab === 'arithmetic'}
          onClick={() => setActiveTab('arithmetic')}
        />
      </div>

      {activeTab === 'pipeline' && <PipelineSimulator theme={theme} onToggleTheme={onToggleTheme} />}
      {activeTab === 'cache' && <CacheSimulator theme={theme} />}
      {activeTab === 'arithmetic' && <ArithmeticSimulator theme={theme} />}
    </main>
  );
};

const TabButton = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={
        active
          ? 'rounded-full border border-primary/60 bg-primary/20 px-4 py-1.5 text-xs font-semibold text-primary'
          : 'rounded-full border border-slate-700/80 px-4 py-1.5 text-xs text-slate-300 hover:bg-slate-900/80'
      }
    >
      {label}
    </button>
  );
};

export default Simulator;

