const STAGES = ['IF', 'ID', 'EX', 'MEM', 'WB'];

const STAGE_DESCRIPTIONS = {
  IF: 'Instruction Fetch: read the next instruction from memory using the PC.',
  ID: 'Instruction Decode: decode opcode, read registers, and generate control signals.',
  EX: 'Execute: perform ALU operations or calculate effective addresses.',
  MEM: 'Memory Access: read/write data from/to memory for LOAD/STORE.',
  WB: 'Write Back: write results to the destination register.'
};

export const parseInstruction = (line) => {
  const raw = line.trim();
  if (!raw) return null;

  const upper = raw.toUpperCase();
  const [opToken, ...rest] = upper.split(/\s+/);
  const op = opToken;

  let dest = null;
  const srcs = [];

  if (op === 'ADD' || op === 'SUB') {
    const args = rest.join(' ').split(',');
    dest = args[0]?.trim() || null;
    if (args[1]) srcs.push(args[1].trim());
    if (args[2]) srcs.push(args[2].trim());
  } else if (op === 'LOAD') {
    const args = rest.join(' ').split(',');
    dest = args[0]?.trim() || null;
    if (args[1]) srcs.push(args[1].trim());
  } else if (op === 'JMP' || op === 'BRANCH') {
    if (rest[0]) srcs.push(rest[0].replace(',', '').trim());
  }

  return {
    raw,
    op,
    type: op,
    dest,
    srcs
  };
};

export const buildPipeline = (instructions) => {
  const n = instructions.length;
  if (!n) {
    return {
      matrix: [],
      instructions: [],
      metrics: { totalCycles: 0, cpi: '0.00', instructionCount: 0, efficiency: '0.0' },
      stageDescriptions: STAGE_DESCRIPTIONS
    };
  }

  // simple ideal pipeline: new instruction enters IF every cycle, no hazards/stalls
  const startCycles = new Array(n);
  for (let i = 0; i < n; i += 1) {
    startCycles[i] = i;
  }

  const lastIndex = n - 1;
  const totalCycles = startCycles[lastIndex] + STAGES.length;

  const matrix = [];
  for (let c = 0; c < totalCycles; c += 1) {
    matrix[c] = new Array(n).fill('');
  }

  for (let i = 0; i < n; i += 1) {
    const base = startCycles[i];
    for (let s = 0; s < STAGES.length; s += 1) {
      const cycle = base + s;
      if (cycle >= 0 && cycle < totalCycles) {
        matrix[cycle][i] = STAGES[s];
      }
    }
  }

  const instructionCount = n;
  const cycles = totalCycles;
  const cpi = instructionCount ? (cycles / instructionCount).toFixed(2) : '0.00';
  const efficiency = cycles ? ((instructionCount * STAGES.length) / (cycles * STAGES.length) * 100).toFixed(1) : '0.0';

  return {
    matrix,
    instructions,
    metrics: {
      totalCycles: cycles,
      cpi,
      instructionCount,
      efficiency
    },
    stageDescriptions: STAGE_DESCRIPTIONS
  };
};

export const buildPipelineFromText = (text) => {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const instructions = lines
    .map(parseInstruction)
    .filter((i) => i !== null);

  return buildPipeline(instructions);
};

