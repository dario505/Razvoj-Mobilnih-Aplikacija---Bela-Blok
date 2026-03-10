import React, { memo } from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { COLORS } from '../theme/colors';
import { styles } from '../components/styles';


function getRowStyle(round) {
  if (round.we === round.them) return styles.roundNeutral;

  return round.we > round.them
    ? styles.roundWe
    : styles.roundThem;
}

function RoundRow({ item, index }) {
  return (
    <View style={[styles.roundRow, getRowStyle(item)]}>
      <Text style={styles.roundIndex}>#{index + 1}</Text>

      <View style={styles.roundScores}>
        <Text style={[styles.roundScoreText, { color: COLORS.we }]}>{item.we}</Text>
        <Text style={styles.roundVs}>:</Text>
        <Text style={[styles.roundScoreText, { color: COLORS.them }]}>{item.them}</Text>
      </View>

      <Text style={styles.roundTag}>
        {item.isStiglia ? 'ŠTIGLJA' : item.isFall ? 'PAD' : ''}
      </Text>
    </View>
  );
}

function ResultsScreenBase({
  rounds,
  gameTotalWe,
  gameTotalThem,
  matchWe,
  matchThem,
  onBackToInput,
  onResetAll,
}) {
  return (
    <View style={styles.resultsContainer}>
      <View style={styles.resultsHeader}>
        <View style={styles.resultsHeaderCol}>
          <Text style={[styles.resultsHeaderLabel, { color: COLORS.we }]}>MI</Text>
          <Text style={[styles.resultsHeaderBig, { color: COLORS.we }]}>{matchWe}</Text>
        </View>

        <View style={styles.resultsHeaderMiddle}>
          <Text style={styles.resultsTitle}>BELA BLOK</Text>
          <Text style={styles.resultsSubtitle}>ukupni score (do 1001)</Text>
        </View>

        <View style={styles.resultsHeaderCol}>
          <Text style={[styles.resultsHeaderLabel, { color: COLORS.them }]}>VI</Text>
          <Text style={[styles.resultsHeaderBig, { color: COLORS.them }]}>{matchThem}</Text>
        </View>
      </View>

      <FlatList
        data={rounds}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <RoundRow item={item} index={index} />}
        contentContainerStyle={styles.roundsList}
        ListFooterComponent={
          <View style={[styles.roundRow, styles.roundNeutral]}>
            <Text style={styles.roundIndex}>UKUPNO</Text>

            <View style={styles.roundScores}>
              <Text style={[styles.roundScoreText, { color: COLORS.we }]}>{gameTotalWe}</Text>
              <Text style={styles.roundVs}>:</Text>
              <Text style={[styles.roundScoreText, { color: COLORS.them }]}>{gameTotalThem}</Text>
            </View>

            <Text style={styles.roundTag} />
          </View>
        }
      />

      <View style={styles.resultsActions}>
        <Pressable style={styles.actionBtn} onPress={onBackToInput}>
          <Text style={styles.actionBtnText}>NOVI UNOS</Text>
        </Pressable>

        <Pressable style={[styles.actionBtn, styles.actionBtnDanger]} onPress={onResetAll}>
          <Text style={styles.actionBtnText}>NOVA RUNDA</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const ResultsScreen = memo(ResultsScreenBase);
