import React, { useMemo, useState } from 'react';
import InstructionInput from '../components/InstructionInput';
import PipelineTable from '../components/PipelineTable';
import ControlPanel from '../components/ControlPanel';
import MetricsPanel from '../components/MetricsPanel';
import { buildPipelineFromText } from '../utils/pipelineEngine';

const Simulator = ({ theme, onOpenInfo, onToggleTheme }) => {
  const [instructionsText, setInstructionsText] = useState(
    ['ADD R1,R2,R3', 'SUB R4,R1,R5', 'LOAD R6,100', 'JMP 24'].join('\n')
  );
  const [hasStarted, setHasStarted] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(0);

  const pipelineState = useMemo(
    () => buildPipelineFromText(instructionsText),
    [instructionsText]
  );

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
    setCurrentCycle((prev) => {
      if (prev >= maxCycleIndex) return prev;
      return prev + 1;
    });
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
    <main className="mx-auto max-w-6xl px-4 py-6 md:px  -6 md:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">Simulation workspace</h2>
          <p className="text-xs text-slate-400 md:text-sm">
            Step through each clock cycle and observe how instructions move through the 5-stage pipeline.
          </p>
        </div>
        <button
          onClick={onOpenInfo}
          className="rounded-full border border-slate-700/80 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-900/80"
        >
          View pipeline concepts
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)]">
        {/* Left panel */}
        <div className={CardClass + ' flex flex-col'}>
          <InstructionInput
            value={instructionsText}
            onChange={setInstructionsText}
            onLoadExample={handleLoadExample}
          />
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

        {/* Center panel */}
        <div className={CardClass + ' flex min-h-[320px] flex-col'}>
          <PipelineTable
            matrix={matrix}
            instructions={instructions}
            currentCycle={hasStarted ? currentCycle : -1}
            stageDescriptions={stageDescriptions}
          />
        </div>

      </div>

      {/* Bottom metrics */}
      <div className="mt-4">
        <div className={CardClass}>
          <MetricsPanel metrics={metrics} currentCycle={hasStarted ? currentCycle : 0} />
        </div>
      </div>
    </main>
  );
};

export default Simulator;

