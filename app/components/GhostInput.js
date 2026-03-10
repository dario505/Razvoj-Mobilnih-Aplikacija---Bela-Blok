import React, { memo } from 'react';
import { View, Text, TextInput } from 'react-native';
import { COLORS } from '../theme/colors';
import { styles } from './styles';

function GhostInputBase({
  inputRef,
  value,
  onChangeText,
  ghostValue,
  side,
  onDone,
}) {
  const isWe = side === 'we';
  const accent = isWe ? COLORS.we : COLORS.them;
  const accentSoft = isWe ? COLORS.weSoft : COLORS.themSoft;
  const accentGlow = isWe ? COLORS.weGlow : COLORS.themGlow;

  return (
    <View style={styles.inputWrap}>
      <TextInput
        ref={inputRef}
        style={[
          styles.pointInput,
          {
            borderColor: accentGlow,
            backgroundColor: accentSoft,
            color: COLORS.text,
          },
        ]}
        keyboardType="number-pad"
        value={value}
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor="rgba(233,236,242,0.55)"
        selectionColor={accent}
        returnKeyType="done"
        blurOnSubmit
        onSubmitEditing={onDone}
      />
      {ghostValue > 0 && (
        <Text style={[styles.ghostText, { color: accent }]}>+{ghostValue}</Text>
      )}
    </View>
  );
}

export const GhostInput = memo(GhostInputBase);
