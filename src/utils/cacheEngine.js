const toNumber = (token) => {
  const trimmed = token.trim();
  if (!trimmed) return null;

  if (/^0x[0-9a-f]+$/i.test(trimmed)) {
    return Number.parseInt(trimmed, 16);
  }
  if (/^[0-9]+$/.test(trimmed)) {
    return Number.parseInt(trimmed, 10);
  }
  return null;
};

const parseAccesses = (text) => {
  const rawTokens = text.split(/[\s,]+/).map((token) => token.trim()).filter(Boolean);
  const invalidTokens = [];
  const accesses = [];

  for (const token of rawTokens) {
    const value = toNumber(token);
    if (value === null || value < 0) {
      invalidTokens.push(token);
      continue;
    }
    accesses.push(value);
  }

  return { accesses, invalidTokens };
};

const buildCacheLayout = ({ cacheSize, blockSize, associativityMode, setAssociativeWays }) => {
  const blocks = Math.floor(cacheSize / blockSize);
  if (blocks <= 0) {
    return { error: 'Cache size must be at least one block.' };
  }

  let ways = 1;
  if (associativityMode === 'set') {
    ways = setAssociativeWays;
  } else if (associativityMode === 'fully') {
    ways = blocks;
  }

  if (ways <= 0 || ways > blocks) {
    return { error: 'Associativity must be between 1 and total blocks.' };
  }

  if (blocks % ways !== 0) {
    return { error: 'Cache blocks must be divisible by associativity ways.' };
  }

  const setCount = Math.floor(blocks / ways);
  const sets = new Array(setCount).fill(null).map(() =>
    new Array(ways).fill(null).map(() => ({
      valid: false,
      tag: null,
      loadedAt: -1,
      lastUsedAt: -1
    }))
  );

  return { blocks, ways, setCount, sets };
};

export const simulateCache = ({
  accessText,
  cacheSize = 64,
  blockSize = 4,
  associativityMode = 'direct',
  setAssociativeWays = 2,
  replacementPolicy = 'LRU',
  hitTime = 1,
  missPenalty = 20
}) => {
  if (cacheSize <= 0 || blockSize <= 0) {
    return { error: 'Cache size and block size must be positive.' };
  }

  if (cacheSize % blockSize !== 0) {
    return { error: 'Cache size must be divisible by block size.' };
  }

  const parsed = parseAccesses(accessText || '');
  const { accesses, invalidTokens } = parsed;

  if (!accesses.length) {
    return {
      accesses: [],
      trace: [],
      metrics: {
        totalAccesses: 0,
        hits: 0,
        misses: 0,
        hitRate: '0.00',
        missRate: '0.00',
        amat: '0.00'
      },
      config: null,
      invalidTokens
    };
  }

  const layout = buildCacheLayout({
    cacheSize,
    blockSize,
    associativityMode,
    setAssociativeWays
  });

  if (layout.error) {
    return { error: layout.error, invalidTokens };
  }

  const { blocks, ways, setCount, sets } = layout;
  const trace = [];
  let hits = 0;

  accesses.forEach((address, idx) => {
    const blockAddress = Math.floor(address / blockSize);
    const setIndex = blockAddress % setCount;
    const tag = Math.floor(blockAddress / setCount);
    const set = sets[setIndex];

    let lineIndex = set.findIndex((line) => line.valid && line.tag === tag);
    let result = 'MISS';
    let replacedTag = '-';

    if (lineIndex >= 0) {
      result = 'HIT';
      hits += 1;
      set[lineIndex].lastUsedAt = idx;
    } else {
      lineIndex = set.findIndex((line) => !line.valid);
      if (lineIndex === -1) {
        if (replacementPolicy === 'FIFO') {
          let oldest = Number.POSITIVE_INFINITY;
          for (let i = 0; i < set.length; i += 1) {
            if (set[i].loadedAt < oldest) {
              oldest = set[i].loadedAt;
              lineIndex = i;
            }
          }
        } else {
          let leastRecent = Number.POSITIVE_INFINITY;
          for (let i = 0; i < set.length; i += 1) {
            if (set[i].lastUsedAt < leastRecent) {
              leastRecent = set[i].lastUsedAt;
              lineIndex = i;
            }
          }
        }
        replacedTag = set[lineIndex].tag;
      }

      set[lineIndex] = {
        valid: true,
        tag,
        loadedAt: idx,
        lastUsedAt: idx
      };
    }

    trace.push({
      index: idx + 1,
      address,
      blockAddress,
      setIndex,
      tag,
      lineIndex,
      result,
      replacedTag
    });
  });

  const misses = accesses.length - hits;
  const hitRateRaw = hits / accesses.length;
  const missRateRaw = misses / accesses.length;
  const amat = hitTime + missRateRaw * missPenalty;

  return {
    accesses,
    invalidTokens,
    trace,
    config: {
      cacheSize,
      blockSize,
      blocks,
      associativityMode,
      ways,
      setCount,
      replacementPolicy,
      hitTime,
      missPenalty
    },
    metrics: {
      totalAccesses: accesses.length,
      hits,
      misses,
      hitRate: (hitRateRaw * 100).toFixed(2),
      missRate: (missRateRaw * 100).toFixed(2),
      amat: amat.toFixed(2)
    }
  };
};

