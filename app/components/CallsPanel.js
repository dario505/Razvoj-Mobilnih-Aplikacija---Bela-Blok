import React, { memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import { CALL_VALUES } from '../theme/constants';
import { COLORS } from '../theme/colors';
import { canRemoveCall } from '../utils/calls';
import { styles } from './styles';

function CallsPanelBase({
  side,
  calls,
  onInc,
  onDec,
  isStiglia,
  onToggleStiglia,
}) {
  const isWe = side === 'we';
  const accent = isWe ? COLORS.we : COLORS.them;
  const glow = isWe ? COLORS.weGlow : COLORS.themGlow;
  const soft = isWe ? COLORS.weSoft : COLORS.themSoft;

  const buttonStyle = isWe ? styles.smallWe : styles.smallThem;

  return (
    <View style={styles.buttonsColumn}>
      <View style={styles.callsGroup}>
        {CALL_VALUES.map((v) => {
          const disabled = !canRemoveCall(calls, v);
          return (
            <Pressable
              key={`-${side}-${v}`}
              style={[
                styles.smallButton,
                buttonStyle,
                disabled && styles.disabledBtn,
              ]}
              onPress={() => onDec(v)}
              disabled={disabled}
            >
              <Text style={styles.smallButtonText}>-{v}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.callsGroup}>
        {CALL_VALUES.map((v) => (
          <Pressable
            key={`+${side}-${v}`}
            style={[styles.smallButton, buttonStyle]}
            onPress={() => onInc(v)}
          >
            <Text style={styles.smallButtonText}>+{v}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[
          styles.stigliaBtn,
          {
            borderColor: isStiglia ? accent : glow,
            backgroundColor: isStiglia ? soft : 'transparent',
            shadowColor: accent,
          },
        ]}
        onPress={onToggleStiglia}
      >
        <Text style={[styles.stigliaText, { color: accent }]}>ŠTIGLJA</Text>
      </Pressable>
    </View>
  );
}

export const CallsPanel = memo(CallsPanelBase);
