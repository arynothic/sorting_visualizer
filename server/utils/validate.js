// Small, dependency-free validation helpers shared by the controllers.
// Each helper returns { valid, error } so callers can produce a clean 400.

const MIN_ARRAY_LEN = 2;
const MAX_ARRAY_LEN = 150;
const MIN_VALUE = 5;
const MAX_VALUE = 500;

export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

export function isNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

// Validates the body of a POST /api/history request.
export function validateHistoryEntry(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body is required.' };
  }
  const { algorithm, arraySize, comparisons, swaps, executionTimeMs } = body;

  if (!isNonEmptyString(algorithm)) {
    return { valid: false, error: '`algorithm` must be a non-empty string.' };
  }
  if (!isPositiveInteger(arraySize)) {
    return { valid: false, error: '`arraySize` must be a positive integer.' };
  }
  if (!Number.isInteger(comparisons) || comparisons < 0) {
    return { valid: false, error: '`comparisons` must be a non-negative integer.' };
  }
  if (!Number.isInteger(swaps) || swaps < 0) {
    return { valid: false, error: '`swaps` must be a non-negative integer.' };
  }
  if (!isNumber(executionTimeMs) || executionTimeMs < 0) {
    return { valid: false, error: '`executionTimeMs` must be a non-negative number.' };
  }
  return { valid: true };
}

// Validates the body of a POST /api/custom-arrays request.
export function validateCustomArray(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body is required.' };
  }
  const { values } = body;

  if (!Array.isArray(values)) {
    return { valid: false, error: '`values` must be an array of numbers.' };
  }
  if (values.length < MIN_ARRAY_LEN || values.length > MAX_ARRAY_LEN) {
    return { valid: false, error: `\`values\` must contain between ${MIN_ARRAY_LEN} and ${MAX_ARRAY_LEN} numbers.` };
  }
  for (let i = 0; i < values.length; i++) {
    const n = values[i];
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      return { valid: false, error: `Element at index ${i} is not a finite number.` };
    }
    if (n < MIN_VALUE || n > MAX_VALUE) {
      return { valid: false, error: `Element at index ${i} (${n}) must be between ${MIN_VALUE} and ${MAX_VALUE}.` };
    }
  }
  return { valid: true };
}

export const ARRAY_LIMITS = { MIN_ARRAY_LEN, MAX_ARRAY_LEN, MIN_VALUE, MAX_VALUE };
