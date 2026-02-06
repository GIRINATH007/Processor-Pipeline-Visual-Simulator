import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PipelineTable = ({ matrix, instructions, currentCycle, stageDescriptions }) => {
  const stagesLegend = ['IF', 'ID', 'EX', 'MEM', 'WB'];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800/70 px-4 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Pipeline visualization</p>
          <p className="text-[0.7rem] text-slate-500">
            Rows are clock cycles, columns are instructions. Hover a stage to learn more.
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-auto px-4 py-3">
        {matrix.length === 0 || instructions.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">
            Enter instructions and press <span className="mx-1 font-semibold text-slate-300">Start Pipeline</span> to
            generate the timeline.
          </div>
        ) : (
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="sticky top-0 bg-slate-950/90 text-[0.65rem] uppercase tracking-[0.2em] text-slate-400 backdrop-blur">
                <tr>
                  <th className="px-2 py-1 text-left">Cycle</th>
                  {instructions.map((inst, idx) => (
                    <th key={idx} className="px-2 py-1 text-left">
                      <div className="max-w-[9rem] truncate font-mono text-[0.6rem] text-slate-300">
                        I{idx + 1}: {inst.raw}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, cycleIndex) => {
                  if (currentCycle >= 0 && cycleIndex > currentCycle) return null;
                  const isActiveRow = currentCycle === cycleIndex;
                  return (
                    <AnimatePresence key={cycleIndex}>
                      <motion.tr
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className={isActiveRow ? 'bg-slate-900/40' : ''}
                      >
                        <td className="px-2 py-1 text-slate-400">C{cycleIndex + 1}</td>
                        {row.map((cell, idx) => {
                          const isStage = stagesLegend.includes(cell);
                          const isStall = cell === 'STALL';
                          const isBubble = cell === 'BUBBLE';
                          const isHazard = cell === 'HAZARD';
                          const cellClass = isStage
                            ? 'pipeline-cell pipeline-cell-stage'
                            : isStall
                            ? 'pipeline-cell pipeline-cell-stall'
                            : isBubble
                            ? 'pipeline-cell pipeline-cell-bubble'
                            : isHazard
                            ? 'pipeline-cell pipeline-cell-hazard'
                            : 'pipeline-cell pipeline-cell-empty';

                          const title =
                            isStage && stageDescriptions[cell]
                              ? `${cell}: ${stageDescriptions[cell]}`
                              : isStall
                              ? 'STALL: cycle inserted to wait for a data dependency.'
                              : isBubble
                              ? 'BUBBLE: control hazard bubble inserted after branch/jump.'
                              : isHazard
                              ? 'Hazard detected at this point in the pipeline.'
                              : '';

                          return (
                            <td key={idx} className="px-1 py-1 align-middle">
                              <AnimatePresence>
                                {cell && (
                                  <motion.div
                                    key={cell + cycleIndex}
                                    initial={{ opacity: 0, scale: 0.9, y: 4 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: -2 }}
                                    transition={{ duration: 0.15 }}
                                    className={cellClass}
                                    title={title}
                                  >
                                    {cell}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </td>
                          );
                        })}
                      </motion.tr>
                    </AnimatePresence>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PipelineTable;

