import React from 'react';

const InstructionInput = ({ value, onChange, onLoadExample }) => {
  return (
    <div className="flex flex-1 flex-col px-4 py-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Instruction stream</p>
          <p className="text-[0.7rem] text-slate-500">
            One instruction per line, simple assembly-like syntax.
          </p>
        </div>
        <button
          onClick={onLoadExample}
          className="rounded-full border border-slate-700/80 px-3 py-1 text-[0.7rem] text-slate-200 hover:bg-slate-900/80"
        >
          Load example
        </button>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[150px] flex-1 resize-none rounded-2xl border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-xs font-mono text-slate-100 outline-none ring-primary/40 focus:ring-2"
        spellCheck={false}
        placeholder={['ADD R1,R2,R3', 'SUB R4,R1,R5', 'LOAD R6,100'].join('\n')}
      />
      <p className="mt-2 text-[0.7rem] text-slate-500">
        Supported: <span className="font-mono text-slate-300">ADD, SUB, LOAD, JMP, BRANCH</span>. Registers like
        <span className="font-mono text-slate-300"> R1, R2</span>, immediate addresses (e.g.
        <span className="font-mono text-slate-300"> 100</span>).
      </p>
    </div>
  );
};

export default InstructionInput;

