import { MAX_HAND } from '../theme/constants';
import { sumCalls } from './calls';

export function parseHand(text) {
  const cleaned = String(text ?? '').replace(/[^\d]/g, '');
  if (cleaned.length === 0) return null;

  const n = parseInt(cleaned, 10);
  if (!Number.isFinite(n)) return null;

  return Math.max(0, Math.min(MAX_HAND, n));
}

export function computePreviewRound({
  weHandText,
  themHandText,
  callsWe,
  callsThem,
  calledBy,
  stigliaBy,
}) {
  const weHand = parseHand(weHandText) ?? 0;
  const themHand = parseHand(themHandText) ?? 0;

  const callingsWe = sumCalls(callsWe);
  const callingsThem = sumCalls(callsThem);
  const totalCallings = callingsWe + callingsThem;

  const totalGame = MAX_HAND + totalCallings;
  const passThreshold = Math.floor(totalGame / 2) + 1;

  if (stigliaBy === 'we') {
    return {
      we: totalGame + 90,
      them: 0,
      isFall: false,
      isStiglia: true,
      totalGame,
      passThreshold,
      callingsWe,
      callingsThem,
    };
  }
  if (stigliaBy === 'them') {
    return {
      we: 0,
      them: totalGame + 90,
      isFall: false,
      isStiglia: true,
      totalGame,
      passThreshold,
      callingsWe,
      callingsThem,
    };
  }

  const rawWe = weHand + callingsWe;
  const rawThem = themHand + callingsThem;

  if (calledBy === 'we' && rawWe < passThreshold) {
    return {
      we: 0,
      them: totalGame,
      isFall: true,
      isStiglia: false,
      totalGame,
      passThreshold,
      callingsWe,
      callingsThem,
    };
  }

  if (calledBy === 'them' && rawThem < passThreshold) {
    return {
      we: totalGame,
      them: 0,
      isFall: true,
      isStiglia: false,
      totalGame,
      passThreshold,
      callingsWe,
      callingsThem,
    };
  }

  return {
    we: rawWe,
    them: rawThem,
    isFall: false,
    isStiglia: false,
    totalGame,
    passThreshold,
    callingsWe,
    callingsThem,
  };
}
