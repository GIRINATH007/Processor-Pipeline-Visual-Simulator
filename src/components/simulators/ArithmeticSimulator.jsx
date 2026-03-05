import React, { useMemo, useState } from 'react';
import { boothMultiply, restoringDivision, suggestedBits } from '../../utils/arithmeticEngine';

const ArithmeticSimulator = ({ theme }) => {
  const [algorithm, setAlgorithm] = useState('booth');
  const [a, setA] = useState(13);
  const [b, setB] = useState(-5);
  const [bits, setBits] = useState(suggestedBits(13, -5));
  const [dividend, setDividend] = useState(27);
  const [divisor, setDivisor] = useState(4);
  const [divisionBits, setDivisionBits] = useState(suggestedBits(27, 4));

  const boothResult = useMemo(
    () =>
      boothMultiply({
        multiplicand: Number(a),
        multiplier: Number(b),
        bitWidth: Number(bits)
      }),
    [a, b, bits]
  );

  const divisionResult = useMemo(
    () =>
      restoringDivision({
        dividend: Number(dividend),
        divisor: Number(divisor),
        bitWidth: Number(divisionBits)
      }),
    [dividend, divisor, divisionBits]
  );

  const CardClass = theme === 'dark' ? 'card' : 'card-light';
  const activeResult = algorithm === 'booth' ? boothResult : divisionResult;

  return (
    <div className="space-y-4">
      <div className={CardClass + ' p-4'}>
        <div className="flex flex-wrap items-center gap-2">
          <ModeButton
            active={algorithm === 'booth'}
            label="Booth Multiplication"
            onClick={() => setAlgorithm('booth')}
          />
          <ModeButton
            active={algorithm === 'division'}
            label="Restoring Division"
            onClick={() => setAlgorithm('division')}
          />
        </div>

        {algorithm === 'booth' ? (
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <Field label="Multiplicand (M)">
              <input type="number" value={a} onChange={(e) => setA(e.target.value)} className="input-field" />
            </Field>
            <Field label="Multiplier (Q)">
              <input type="number" value={b} onChange={(e) => setB(e.target.value)} className="input-field" />
            </Field>
            <Field label="Bit width">
              <input type="number" min={4} max={12} value={bits} onChange={(e) => setBits(e.target.value)} className="input-field" />
            </Field>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setA(13);
                  setB(-5);
                  setBits(suggestedBits(13, -5));
                }}
                className="rounded-full border border-slate-700/80 px-4 py-2 text-xs text-slate-300 hover:bg-slate-900/80"
              >
                Load example
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <Field label="Dividend">
              <input
                type="number"
                value={dividend}
                onChange={(e) => setDividend(e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="Divisor">
              <input type="number" value={divisor} onChange={(e) => setDivisor(e.target.value)} className="input-field" />
            </Field>
            <Field label="Bit width">
              <input
                type="number"
                min={4}
                max={12}
                value={divisionBits}
                onChange={(e) => setDivisionBits(e.target.value)}
                className="input-field"
              />
            </Field>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setDividend(27);
                  setDivisor(4);
                  setDivisionBits(suggestedBits(27, 4));
                }}
                className="rounded-full border border-slate-700/80 px-4 py-2 text-xs text-slate-300 hover:bg-slate-900/80"
              >
                Load example
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={CardClass + ' p-4'}>
        {algorithm === 'booth' ? (
          <div className="grid gap-3 md:grid-cols-3">
            <Metric label="Bits" value={boothResult.bits} />
            <Metric label="Product (decimal)" value={boothResult.product} />
            <Metric label="Product (binary)" value={boothResult.productBinary} mono />
          </div>
        ) : divisionResult.error ? (
          <p className="text-sm text-danger">{divisionResult.error}</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-4">
            <Metric label="Bits" value={divisionResult.bits} />
            <Metric label="Quotient" value={divisionResult.quotient} />
            <Metric label="Remainder" value={divisionResult.remainder} />
            <Metric label="Steps" value={divisionResult.steps.length} />
          </div>
        )}
      </div>

      <div className={CardClass + ' overflow-auto p-4'}>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          {algorithm === 'booth' ? 'Booth execution trace' : 'Restoring division trace'}
        </p>
        <table className="min-w-full border-separate border-spacing-y-1 text-xs">
          <thead className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">
            {algorithm === 'booth' ? (
              <tr>
                <th className="px-2 py-1 text-left">Cycle</th>
                <th className="px-2 py-1 text-left">Q0</th>
                <th className="px-2 py-1 text-left">Q-1</th>
                <th className="px-2 py-1 text-left">Operation</th>
                <th className="px-2 py-1 text-left">A</th>
                <th className="px-2 py-1 text-left">Q</th>
                <th className="px-2 py-1 text-left">A(signed)</th>
                <th className="px-2 py-1 text-left">Q(signed)</th>
              </tr>
            ) : (
              <tr>
                <th className="px-2 py-1 text-left">Cycle</th>
                <th className="px-2 py-1 text-left">Action</th>
                <th className="px-2 py-1 text-left">A</th>
                <th className="px-2 py-1 text-left">Q</th>
                <th className="px-2 py-1 text-left">A(signed)</th>
                <th className="px-2 py-1 text-left">Q(unsigned)</th>
              </tr>
            )}
          </thead>
          <tbody>
            {algorithm === 'booth' ? (
              boothResult.steps.map((row) => (
                <tr key={row.cycle}>
                  <td className="px-2 py-1 text-slate-400">{row.cycle}</td>
                  <td className="px-2 py-1">{row.q0}</td>
                  <td className="px-2 py-1">{row.qMinus1Before}</td>
                  <td className="px-2 py-1">{row.operation}</td>
                  <td className="px-2 py-1 font-mono">{row.aBinary}</td>
                  <td className="px-2 py-1 font-mono">{row.qBinary}</td>
                  <td className="px-2 py-1">{row.aSigned}</td>
                  <td className="px-2 py-1">{row.qSigned}</td>
                </tr>
              ))
            ) : divisionResult.error ? (
              <tr>
                <td className="px-2 py-1 text-danger" colSpan={6}>
                  {divisionResult.error}
                </td>
              </tr>
            ) : (
              divisionResult.steps.map((row) => (
                <tr key={row.cycle}>
                  <td className="px-2 py-1 text-slate-400">{row.cycle}</td>
                  <td className="px-2 py-1">{row.action}</td>
                  <td className="px-2 py-1 font-mono">{row.aBinary}</td>
                  <td className="px-2 py-1 font-mono">{row.qBinary}</td>
                  <td className="px-2 py-1">{row.aSigned}</td>
                  <td className="px-2 py-1">{row.qUnsigned}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ModeButton = ({ active, label, onClick }) => (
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

const Field = ({ label, children }) => (
  <label className="block">
    <p className="mb-1 text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">{label}</p>
    {children}
  </label>
);

const Metric = ({ label, value, mono }) => (
  <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 px-3 py-2">
    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">{label}</p>
    <p className={`mt-1 text-sm font-semibold text-slate-100 ${mono ? 'font-mono' : ''}`}>{value}</p>
  </div>
);

export default ArithmeticSimulator;

