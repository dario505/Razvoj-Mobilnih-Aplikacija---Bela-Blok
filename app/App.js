import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';

import { InputScreen } from './screens/InputScreen';
import { ResultsScreen } from './screens/ResultsScreen';

import {
  initDb,
  loadStateFromDb,
  insertRoundAndUpdateTotals,
  resetAllDb,
  incrementMatchWinnerDb,
} from './db/db';

function makeId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [screen, setScreen] = useState('results');
  const [isLoading, setIsLoading] = useState(true);

  const [rounds, setRounds] = useState([]);
  const [gameTotalWe, setGameTotalWe] = useState(0);
  const [gameTotalThem, setGameTotalThem] = useState(0);
  const [matchWe, setMatchWe] = useState(0);
  const [matchThem, setMatchThem] = useState(0);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        await initDb();
        const s = await loadStateFromDb();
        if (!mounted) return;

        setRounds(s.rounds);
        setGameTotalWe(s.gameTotalWe);
        setGameTotalThem(s.gameTotalThem);
        setMatchWe(s.matchWe);
        setMatchThem(s.matchThem);

        setScreen('results');
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const resetAll = useCallback(async () => {
    await resetAllDb();
    setRounds([]);
    setGameTotalWe(0);
    setGameTotalThem(0);
    setMatchWe(0);
    setMatchThem(0);
    setScreen('results');
  }, []);

  const commitRound = useCallback(async (round) => {
    const fullRound = {
      ...round,
      id: makeId(),
      createdAt: Date.now(),
    };

    await insertRoundAndUpdateTotals(fullRound);

    setRounds((prev) => [...prev, fullRound]);
    setGameTotalWe((prev) => prev + fullRound.we);
    setGameTotalThem((prev) => prev + fullRound.them);
  }, []);

  const winnerAt1001 = useMemo(() => {
    if (gameTotalWe >= 1001 || gameTotalThem >= 1001) {
      if (gameTotalWe > gameTotalThem) return 'we';
      if (gameTotalThem > gameTotalWe) return 'them';
      return null;
    }
    return null;
  }, [gameTotalWe, gameTotalThem]);

  useEffect(() => {
    if (!winnerAt1001) return;

    (async () => {
      await incrementMatchWinnerDb(winnerAt1001);

      if (winnerAt1001 === 'we') setMatchWe((p) => p + 1);
      if (winnerAt1001 === 'them') setMatchThem((p) => p + 1);

      setRounds([]);
      setGameTotalWe(0);
      setGameTotalThem(0);

      setScreen('results');
    })();
  }, [winnerAt1001]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#05060A',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (screen === 'input') {
    return (
      <InputScreen
        onCommitRound={async (round) => {
          await commitRound(round);
          setScreen('results');
        }}
        onGoResults={() => setScreen('results')}
      />
    );
  }

  return (
    <ResultsScreen
      rounds={rounds}
      gameTotalWe={gameTotalWe}
      gameTotalThem={gameTotalThem}
      matchWe={matchWe}
      matchThem={matchThem}
      onBackToInput={() => setScreen('input')}
      onResetAll={resetAll}
    />
  );
}
