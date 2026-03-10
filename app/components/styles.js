import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  safe: { flex: 1, padding: 18 },

  titleBar: { alignItems: 'center', marginTop: 6, marginBottom: 10 },
  appTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 2,
  },

  sidesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 10,
  },

  sideCard: {
    flex: 1,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 12,

    shadowOpacity: 0.6,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },

    borderColor: COLORS.line,
  },

  sideTitle: {
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },

  currentScore: {
    marginTop: 6,
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
  },

  radioOuter: {
    marginTop: 12,
    alignSelf: 'center',
    height: 26,
    width: 26,
    borderRadius: 13,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',

    shadowOpacity: 0.8,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },

  radioInner: { height: 12, width: 12, borderRadius: 6 },

  calledLabel: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 1,
    color: COLORS.muted,
  },

  previewBox: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
  },

  previewText: { color: COLORS.text, fontSize: 16, fontWeight: '700' },

  previewMeta: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 12,
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 14,
  },

  inputWrap: { flex: 1, position: 'relative' },

  pointInput: {
    width: '100%',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },

  ghostText: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    textAlignVertical: 'center',
    fontSize: 14,
    fontWeight: '800',
    opacity: 0.95,
  },

  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
  },

  buttonsColumn: { flex: 1, gap: 12 },

  callsGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  smallButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
  },

  smallWe: {
    backgroundColor: COLORS.weSoft,
    borderColor: COLORS.weGlow,
    shadowColor: COLORS.we,
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },

  smallThem: {
    backgroundColor: COLORS.themSoft,
    borderColor: COLORS.themGlow,
    shadowColor: COLORS.them,
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },

  disabledBtn: { opacity: 0.35 },

  smallButtonText: {
    color: COLORS.text,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  stigliaBtn: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    shadowOpacity: 0.55,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },

  stigliaText: { fontSize: 14, fontWeight: '900', letterSpacing: 2 },

  submit: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: 'rgba(233,236,242,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(233,236,242,0.18)',
  },

  submitText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },

  outputBox: { marginTop: 18, alignItems: 'center', paddingVertical: 12 },

  outputText: { fontSize: 30, fontWeight: '900', letterSpacing: 0.5 },

  resultsContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 18,
    paddingBottom: 60
  },

  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 12,
  },

  resultsHeaderCol: {
    width: 80,
    alignItems: 'center',
  },

  resultsHeaderLabel: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
  },

  resultsHeaderBig: {
    marginTop: 2,
    fontSize: 28,
    fontWeight: '900',
  },

  resultsHeaderMiddle: {
    flex: 1,
    alignItems: 'center',
  },

  resultsTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },

  resultsSubtitle: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 12,
  },

  roundsList: {
    paddingBottom: 14,
  },

  roundRow: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  roundWe: {
    backgroundColor: COLORS.weSoft,
    borderColor: COLORS.weGlow,
  },

  roundThem: {
    backgroundColor: COLORS.themSoft,
    borderColor: COLORS.themGlow,
  },

  roundNeutral: {
    backgroundColor: 'rgba(233,236,242,0.06)',
    borderColor: 'rgba(233,236,242,0.14)',
  },

  roundIndex: {
    color: COLORS.muted,
    fontWeight: '900',
    width: 70,
  },

  roundScores: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  roundScoreText: {
    fontSize: 18,
    fontWeight: '900',
  },

  roundVs: {
    color: COLORS.muted,
    fontWeight: '900',
  },

  roundTag: {
    color: COLORS.muted,
    fontWeight: '900',
    width: 80,
    textAlign: 'right',
  },

  resultsActions: {
    marginTop: 6,
    flexDirection: 'row',
    gap: 12,
  },

  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: 'rgba(233,236,242,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(233,236,242,0.18)',
  },

  actionBtnDanger: {
    borderColor: 'rgba(255,45,85,0.35)',
    backgroundColor: 'rgba(255,45,85,0.10)',
  },

  actionBtnText: {
    color: COLORS.text,
    fontWeight: '900',
    letterSpacing: 2,
  },

  
});
