import React, { useMemo, useState } from 'react';
import { simulateCache } from '../../utils/cacheEngine';

const CacheSimulator = ({ theme }) => {
  const [cacheSize, setCacheSize] = useState(64);
  const [blockSize, setBlockSize] = useState(4);
  const [associativityMode, setAssociativityMode] = useState('direct');
  const [setWays, setSetWays] = useState(2);
  const [replacementPolicy, setReplacementPolicy] = useState('LRU');
  const [hitTime, setHitTime] = useState(1);
  const [missPenalty, setMissPenalty] = useState(20);
  const [accessText, setAccessText] = useState('0 4 8 0 16 4 24 8 32 0 4 40');

  const result = useMemo(
    () =>
      simulateCache({
        accessText,
        cacheSize: Number(cacheSize),
        blockSize: Number(blockSize),
        associativityMode,
        setAssociativeWays: Number(setWays),
        replacementPolicy,
        hitTime: Number(hitTime),
        missPenalty: Number(missPenalty)
      }),
    [accessText, cacheSize, blockSize, associativityMode, setWays, replacementPolicy, hitTime, missPenalty]
  );

  const CardClass = theme === 'dark' ? 'card' : 'card-light';

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)]">
        <div className={CardClass + ' p-4'}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Cache configuration</p>
          <div className="mt-3 grid gap-3">
            <Field label="Cache size (bytes)">
              <input
                type="number"
                min={4}
                step={4}
                value={cacheSize}
                onChange={(e) => setCacheSize(e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="Block size (bytes)">
              <input
                type="number"
                min={1}
                value={blockSize}
                onChange={(e) => setBlockSize(e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="Associativity">
              <select
                value={associativityMode}
                onChange={(e) => setAssociativityMode(e.target.value)}
                className="input-field"
              >
                <option value="direct">Direct mapped</option>
                <option value="set">Set associative</option>
                <option value="fully">Fully associative</option>
              </select>
            </Field>
            {associativityMode === 'set' && (
              <Field label="Set ways">
                <input
                  type="number"
                  min={2}
                  value={setWays}
                  onChange={(e) => setSetWays(e.target.value)}
                  className="input-field"
                />
              </Field>
            )}
            <Field label="Replacement policy">
              <select
                value={replacementPolicy}
                onChange={(e) => setReplacementPolicy(e.target.value)}
                className="input-field"
                disabled={associativityMode === 'direct'}
              >
                <option value="LRU">LRU</option>
                <option value="FIFO">FIFO</option>
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Hit time">
                <input
                  type="number"
                  min={1}
                  value={hitTime}
                  onChange={(e) => setHitTime(e.target.value)}
                  className="input-field"
                />
              </Field>
              <Field label="Miss penalty">
                <input
                  type="number"
                  min={1}
                  value={missPenalty}
                  onChange={(e) => setMissPenalty(e.target.value)}
                  className="input-field"
                />
              </Field>
            </div>
          </div>
        </div>

        <div className={CardClass + ' p-4'}>
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Memory accesses</p>
            <button
              onClick={() => setAccessText('0x00 0x04 0x08 0x00 0x10 0x04 0x20 0x24 0x08 0x2C 0x00')}
              className="rounded-full border border-slate-700/80 px-3 py-1 text-[0.7rem] text-slate-200 hover:bg-slate-900/80"
            >
              Load example
            </button>
          </div>
          <textarea
            value={accessText}
            onChange={(e) => setAccessText(e.target.value)}
            className="min-h-[120px] w-full resize-none rounded-2xl border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-xs font-mono text-slate-100 outline-none ring-primary/40 focus:ring-2"
            spellCheck={false}
            placeholder="Enter addresses as decimal or hex, e.g. 0 4 8 0x10"
          />

          {result.error ? (
            <p className="mt-2 text-xs text-danger">{result.error}</p>
          ) : (
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <Metric label="Total accesses" value={result.metrics.totalAccesses} />
              <Metric label="Hits / Misses" value={`${result.metrics.hits} / ${result.metrics.misses}`} />
              <Metric label="AMAT" value={`${result.metrics.amat} cycles`} />
              <Metric label="Hit rate" value={`${result.metrics.hitRate}%`} />
              <Metric label="Miss rate" value={`${result.metrics.missRate}%`} />
              <Metric
                label="Layout"
                value={
                  result.config
                    ? `${result.config.setCount} sets x ${result.config.ways} ways`
                    : 'n/a'
                }
              />
            </div>
          )}

          {result.invalidTokens?.length > 0 && (
            <p className="mt-2 text-[0.7rem] text-warning">
              Ignored invalid tokens: {result.invalidTokens.join(', ')}
            </p>
          )}
        </div>
      </div>

      <div className={CardClass + ' overflow-auto p-4'}>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Access trace</p>
        {result.trace?.length ? (
          <table className="min-w-full border-separate border-spacing-y-1 text-xs">
            <thead className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-2 py-1 text-left">#</th>
                <th className="px-2 py-1 text-left">Address</th>
                <th className="px-2 py-1 text-left">Block</th>
                <th className="px-2 py-1 text-left">Set</th>
                <th className="px-2 py-1 text-left">Tag</th>
                <th className="px-2 py-1 text-left">Way</th>
                <th className="px-2 py-1 text-left">Result</th>
                <th className="px-2 py-1 text-left">Evicted tag</th>
              </tr>
            </thead>
            <tbody>
              {result.trace.map((row) => (
                <tr key={row.index}>
                  <td className="px-2 py-1 text-slate-400">{row.index}</td>
                  <td className="px-2 py-1 font-mono">{row.address}</td>
                  <td className="px-2 py-1">{row.blockAddress}</td>
                  <td className="px-2 py-1">{row.setIndex}</td>
                  <td className="px-2 py-1">{row.tag}</td>
                  <td className="px-2 py-1">{row.lineIndex}</td>
                  <td className="px-2 py-1">
                    <span
                      className={
                        row.result === 'HIT'
                          ? 'rounded-full border border-emerald-600/60 bg-emerald-500/10 px-2 py-0.5 text-emerald-300'
                          : 'rounded-full border border-amber-600/60 bg-amber-500/10 px-2 py-0.5 text-amber-300'
                      }
                    >
                      {row.result}
                    </span>
                  </td>
                  <td className="px-2 py-1">{row.replacedTag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-xs text-slate-500">No accesses to simulate.</p>
        )}
      </div>
    </div>
  );
};

const Field = ({ label, children }) => (
  <label className="block">
    <p className="mb-1 text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">{label}</p>
    {children}
  </label>
);

const Metric = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 px-3 py-2">
    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">{label}</p>
    <p className="mt-1 text-sm font-semibold text-slate-100">{value}</p>
  </div>
);

export default CacheSimulator;

