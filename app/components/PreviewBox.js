import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { COLORS } from '../theme/colors';
import { styles } from './styles';

function PreviewBoxBase({ preview }) {
  return (
    <View style={styles.previewBox}>
      <Text style={styles.previewText}>
        Trenutna ruka:{' '}
        <Text style={{ color: COLORS.we }}>{preview.we}</Text>
        <Text style={{ color: COLORS.muted }}> naspram </Text>
        <Text style={{ color: COLORS.them }}>{preview.them}</Text>
        {preview.isStiglia ? (
          <Text style={{ color: COLORS.muted }}>  (ŠTIGLJA)</Text>
        ) : preview.isFall ? (
          <Text style={{ color: COLORS.danger }}>  (PAD)</Text>
        ) : null}
      </Text>

      <Text style={styles.previewMeta}>
        Igra: {preview.totalGame} · Prag: {preview.passThreshold} · Zvanja:{' '}
        <Text style={{ color: COLORS.we }}>{preview.callingsWe}</Text>
        <Text style={{ color: COLORS.muted }}> / </Text>
        <Text style={{ color: COLORS.them }}>{preview.callingsThem}</Text>
      </Text>
    </View>
  );
}

export const PreviewBox = memo(PreviewBoxBase);
