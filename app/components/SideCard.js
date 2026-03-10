import React, { memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import { COLORS } from '../theme/colors';
import { styles } from './styles';

function SideCardBase({ side, score, isCaller, onSetCaller }) {
  const isWe = side === 'we';
  const accent = isWe ? COLORS.we : COLORS.them;
  const glow = isWe ? COLORS.weGlow : COLORS.themGlow;
  const soft = isWe ? COLORS.weSoft : COLORS.themSoft;

  const title = isWe ? 'MI' : 'VI';

  return (
    <View style={[styles.sideCard, { borderColor: glow, shadowColor: accent }]}>
      <Text style={[styles.sideTitle, { color: accent }]}>{title}</Text>

      <Text style={[styles.currentScore, { color: accent }]}>{score}</Text>

      <Pressable
        style={[
          styles.radioOuter,
          {
            borderColor: isCaller ? accent : glow,
            shadowColor: accent,
            backgroundColor: isCaller ? soft : 'transparent',
          },
        ]}
        onPress={onSetCaller}
      >
        {isCaller && (
          <View style={[styles.radioInner, { backgroundColor: accent }]} />
        )}
      </Pressable>

      <Text style={styles.calledLabel}>zvali</Text>
    </View>
  );
}

export const SideCard = memo(SideCardBase);
