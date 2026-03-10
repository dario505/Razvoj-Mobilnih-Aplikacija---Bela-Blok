import { CALL_VALUES } from '../theme/constants';

export function sumCalls(calls) {
  return CALL_VALUES.reduce((acc, v) => acc + v * (calls[v] ?? 0), 0);
}

export function addCall(calls, value) {
  return { ...calls, [value]: (calls[value] ?? 0) + 1 };
}

export function removeCall(calls, value) {
  const curr = calls[value] ?? 0;
  if (curr <= 0) return calls;
  return { ...calls, [value]: curr - 1 };
}

export function canRemoveCall(calls, value) {
  return (calls[value] ?? 0) >= 1;
}
