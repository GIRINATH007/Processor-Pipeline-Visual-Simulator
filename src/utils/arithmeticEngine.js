const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const maskForBits = (bits) => (1 << bits) - 1;

const toTwos = (value, bits) => {
  const mod = 1 << bits;
  return ((value % mod) + mod) % mod;
};

const fromTwos = (value, bits) => {
  const signBit = 1 << (bits - 1);
  if (value & signBit) {
    return value - (1 << bits);
  }
  return value;
};

const bin = (value, bits) => toTwos(value, bits).toString(2).padStart(bits, '0');

export const suggestedBits = (...values) => {
  const maxAbs = Math.max(...values.map((v) => Math.abs(v)), 1);
  const bits = Math.ceil(Math.log2(maxAbs + 1)) + 1;
  return clamp(bits, 4, 12);
};

export const boothMultiply = ({ multiplicand, multiplier, bitWidth }) => {
  const bits = clamp(bitWidth, 4, 12);
  const mask = maskForBits(bits);
  const m = toTwos(multiplicand, bits);
  const minusM = toTwos(-multiplicand, bits);
  let a = 0;
  let q = toTwos(multiplier, bits);
  let qMinus1 = 0;

  const steps = [];

  for (let i = 0; i < bits; i += 1) {
    const q0 = q & 1;
    let operation = 'No-op';
    if (q0 === 0 && qMinus1 === 1) {
      a = (a + m) & mask;
      operation = 'A = A + M';
    } else if (q0 === 1 && qMinus1 === 0) {
      a = (a + minusM) & mask;
      operation = 'A = A - M';
    }

    const combinedWidth = 2 * bits + 1;
    const signBit = 1 << (combinedWidth - 1);
    const combinedBeforeShift = (a << (bits + 1)) | (q << 1) | qMinus1;
    let shifted = combinedBeforeShift >> 1;
    if (combinedBeforeShift & signBit) {
      shifted |= signBit;
    }

    a = (shifted >> (bits + 1)) & mask;
    q = (shifted >> 1) & mask;
    qMinus1 = shifted & 1;

    steps.push({
      cycle: i + 1,
      q0,
      qMinus1Before: combinedBeforeShift & 1,
      operation,
      aBinary: bin(a, bits),
      qBinary: bin(q, bits),
      qMinus1,
      aSigned: fromTwos(a, bits),
      qSigned: fromTwos(q, bits)
    });
  }

  const productUnsigned = (a << bits) | q;
  const productBits = bits * 2;
  const productSigned = fromTwos(productUnsigned, productBits);

  return {
    bits,
    multiplicand,
    multiplier,
    product: productSigned,
    productBinary: bin(productUnsigned, productBits),
    steps
  };
};

export const restoringDivision = ({ dividend, divisor, bitWidth }) => {
  if (divisor === 0) {
    return { error: 'Division by zero is not allowed.' };
  }

  const bits = clamp(bitWidth, 4, 12);
  const mask = maskForBits(bits);
  const dividendNeg = dividend < 0;
  const divisorNeg = divisor < 0;
  const absDividend = Math.abs(dividend);
  const absDivisor = Math.abs(divisor);

  let a = 0;
  let q = toTwos(absDividend, bits);
  const m = toTwos(absDivisor, bits);
  const steps = [];

  for (let i = 0; i < bits; i += 1) {
    const combinedBefore = ((a << bits) | q) & ((1 << (2 * bits)) - 1);
    const shiftedCombined = (combinedBefore << 1) & ((1 << (2 * bits)) - 1);
    a = (shiftedCombined >> bits) & mask;
    q = shiftedCombined & mask;

    a = toTwos(fromTwos(a, bits) - fromTwos(m, bits), bits);
    let q0 = 1;
    let action = 'Q0 = 1 (A >= 0)';

    if (fromTwos(a, bits) < 0) {
      q0 = 0;
      action = 'Q0 = 0 and restore A';
      a = toTwos(fromTwos(a, bits) + fromTwos(m, bits), bits);
    }

    q = (q & ~1) | q0;

    steps.push({
      cycle: i + 1,
      action,
      aBinary: bin(a, bits),
      qBinary: bin(q, bits),
      aSigned: fromTwos(a, bits),
      qUnsigned: q
    });
  }

  let quotient = q;
  let remainder = fromTwos(a, bits);

  if (dividendNeg !== divisorNeg) {
    quotient = -quotient;
  }
  if (dividendNeg) {
    remainder = -remainder;
  }

  return {
    bits,
    dividend,
    divisor,
    quotient,
    remainder,
    steps
  };
};

