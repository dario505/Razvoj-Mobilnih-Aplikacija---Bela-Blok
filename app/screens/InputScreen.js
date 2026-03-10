import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Keyboard, Pressable, SafeAreaView, Text, View } from 'react-native';

import { COLORS } from '../theme/colors';
import { EMPTY_CALLS, MAX_HAND } from '../theme/constants';
import { addCall, removeCall } from '../utils/calls';
import { computePreviewRound, parseHand } from '../utils/scoring';

import { styles } from '../components/styles';
import { SideCard } from '../components/SideCard';
import { PreviewBox } from '../components/PreviewBox';
import { GhostInput } from '../components/GhostInput';
import { CallsPanel } from '../components/CallsPanel';

export function InputScreen({ onCommitRound, onGoResults }) {
  const weRef = useRef(null);
  const themRef = useRef(null);

  const [calledBy, setCalledBy] = useState('we');
  const [stigliaBy, setStigliaBy] = useState(null);

  const [weHandText, setWeHandText] = useState('');
  const [themHandText, setThemHandText] = useState(String(MAX_HAND));

  const [callsWe, setCallsWe] = useState(EMPTY_CALLS);
  const [callsThem, setCallsThem] = useState(EMPTY_CALLS);

  const closeKeyboard = useCallback(() => {
    weRef.current?.blur();
    themRef.current?.blur();
    Keyboard.dismiss();
  }, []);

  const handleWeChange = useCallback((text) => {
    const n = parseHand(text);

    if (n === null) {
      setWeHandText('');
      setThemHandText(String(MAX_HAND));
      return;
    }

    setWeHandText(String(n));
    setThemHandText(String(MAX_HAND - n));
  }, []);

  const handleThemChange = useCallback((text) => {
    const n = parseHand(text);

    if (n === null) {
      setThemHandText('');
      setWeHandText(String(MAX_HAND));
      return;
    }

    setThemHandText(String(n));
    setWeHandText(String(MAX_HAND - n));
  }, []);

  const incWe = useCallback((v) => setCallsWe((prev) => addCall(prev, v)), []);
  const decWe = useCallback((v) => setCallsWe((prev) => removeCall(prev, v)), []);
  const incThem = useCallback((v) => setCallsThem((prev) => addCall(prev, v)), []);
  const decThem = useCallback((v) => setCallsThem((prev) => removeCall(prev, v)), []);

  const toggleStiglia = useCallback((side) => {
    setStigliaBy((prev) => (prev === side ? null : side));
  }, []);

  const preview = useMemo(
    () =>
      computePreviewRound({
        weHandText,
        themHandText,
        callsWe,
        callsThem,
        calledBy,
        stigliaBy,
      }),
    [weHandText, themHandText, callsWe, callsThem, calledBy, stigliaBy]
  );

  const submitRound = useCallback(() => {
    closeKeyboard();

    onCommitRound({
      we: preview.we,
      them: preview.them,
      isFall: preview.isFall,
      isStiglia: preview.isStiglia,
      totalGame: preview.totalGame,
      passThreshold: preview.passThreshold,
    });

    setWeHandText('');
    setThemHandText(String(MAX_HAND));
    setCallsWe(EMPTY_CALLS);
    setCallsThem(EMPTY_CALLS);
    setStigliaBy(null);

    onGoResults();

    requestAnimationFrame(() => weRef.current?.focus());
  }, [closeKeyboard, onCommitRound, onGoResults, preview]);

  return (
    <Pressable style={styles.container} onPress={closeKeyboard}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.titleBar}>
          <Text style={styles.appTitle}>BELA BLOK</Text>
        </View>

        <View style={styles.sidesRow}>
          <SideCard
            side="we"
            score={preview.we}
            isCaller={calledBy === 'we'}
            onSetCaller={() => setCalledBy('we')}
          />
          <SideCard
            side="them"
            score={preview.them}
            isCaller={calledBy === 'them'}
            onSetCaller={() => setCalledBy('them')}
          />
        </View>

        <PreviewBox preview={preview} />

        <View style={styles.textContainer}>
          <GhostInput
            inputRef={weRef}
            value={weHandText}
            onChangeText={handleWeChange}
            ghostValue={preview.callingsWe}
            side="we"
            onDone={closeKeyboard}
          />
          <GhostInput
            inputRef={themRef}
            value={themHandText}
            onChangeText={handleThemChange}
            ghostValue={preview.callingsThem}
            side="them"
            onDone={closeKeyboard}
          />
        </View>

        <View style={styles.buttonsRow}>
          <CallsPanel
            side="we"
            calls={callsWe}
            onInc={incWe}
            onDec={decWe}
            isStiglia={stigliaBy === 'we'}
            onToggleStiglia={() => toggleStiglia('we')}
          />

          <CallsPanel
            side="them"
            calls={callsThem}
            onInc={incThem}
            onDec={decThem}
            isStiglia={stigliaBy === 'them'}
            onToggleStiglia={() => toggleStiglia('them')}
          />
        </View>

        <Pressable style={styles.submit} onPress={submitRound}>
          <Text style={styles.submitText}>UNESI</Text>
        </Pressable>
      </SafeAreaView>
    </Pressable>
  );
}
