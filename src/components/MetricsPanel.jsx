import React from 'react';

const MetricsPanel = ({ metrics, currentCycle }) => {
  const { totalCycles, cpi, instructionCount, efficiency } = metrics || {};

  return (
    <div className="flex flex-col px-4 py-3 text-xs">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Performance metrics</p>
          <p className="text-[0.7rem] text-slate-500">
            Live CPI and efficiency from the current pipeline schedule.
          </p>
        </div>
        <div className="rounded-full bg-slate-900/80 px-3 py-1 text-[0.7rem] text-slate-300">
          Clock cycle: <span className="font-mono text-primary">C{currentCycle + 1}</span>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="Total cycles" value={totalCycles || 0} />
        <MetricCard label="Instruction count" value={instructionCount || 0} />
        <MetricCard label="CPI (avg)" value={cpi || '0.00'} />
        <MetricCard label="Pipeline efficiency" value={(efficiency || '0.0') + '%'} />
      </div>
      <p className="mt-3 text-[0.7rem] text-slate-500">
        Efficiency is approximated as useful instruction work divided by total slot capacity across all stages and
        cycles.
      </p>
    </div>
  );
};

const MetricCard = ({ label, value }) => {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 px-3 py-2">
      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-1 text-base font-semibold text-slate-100">{value}</p>
    </div>
  );
};

export default MetricsPanel;

