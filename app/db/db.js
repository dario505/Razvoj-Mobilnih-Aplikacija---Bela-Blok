import * as SQLite from 'expo-sqlite';

const DB_NAME = 'belablok.db';

const K_GAME_WE = 'gameTotalWe';
const K_GAME_THEM = 'gameTotalThem';
const K_MATCH_WE = 'matchWe';
const K_MATCH_THEM = 'matchThem';

let dbPromise = null;

async function getDb() {
  if (!dbPromise) dbPromise = SQLite.openDatabaseAsync(DB_NAME);
  return dbPromise;
}

export async function initDb() {
  const db = await getDb();

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS kv (
      key TEXT PRIMARY KEY NOT NULL,
      value INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rounds (
      id TEXT PRIMARY KEY NOT NULL,
      we INTEGER NOT NULL,
      them INTEGER NOT NULL,
      isFall INTEGER NOT NULL,
      isStiglia INTEGER NOT NULL,
      createdAt INTEGER NOT NULL
    );
  `);

  await ensureKv(db, K_GAME_WE, 0);
  await ensureKv(db, K_GAME_THEM, 0);
  await ensureKv(db, K_MATCH_WE, 0);
  await ensureKv(db, K_MATCH_THEM, 0);
}

async function ensureKv(db, key, defaultValue) {
  const rows = await db.getAllAsync('SELECT key, value FROM kv WHERE key = ?', [key]);
  if (rows.length === 0) {
    await db.runAsync('INSERT INTO kv (key, value) VALUES (?, ?)', [key, defaultValue]);
  }
}

export async function loadStateFromDb() {
  const db = await getDb();

  const kvRows = await db.getAllAsync('SELECT key, value FROM kv', []);
  const kv = Object.fromEntries(kvRows.map((r) => [r.key, r.value]));

  const rounds = await db.getAllAsync(
    'SELECT id, we, them, isFall, isStiglia, createdAt FROM rounds ORDER BY createdAt ASC',
    []
  );

  return {
    rounds: rounds.map((r) => ({
      id: r.id,
      we: r.we,
      them: r.them,
      isFall: !!r.isFall,
      isStiglia: !!r.isStiglia,
      createdAt: r.createdAt,
    })),
    gameTotalWe: kv[K_GAME_WE] ?? 0,
    gameTotalThem: kv[K_GAME_THEM] ?? 0,
    matchWe: kv[K_MATCH_WE] ?? 0,
    matchThem: kv[K_MATCH_THEM] ?? 0,
  };
}

export async function insertRoundAndUpdateTotals(round) {
  const db = await getDb();

  await db.runAsync(
    `INSERT INTO rounds (id, we, them, isFall, isStiglia, createdAt)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      round.id,
      round.we,
      round.them,
      round.isFall ? 1 : 0,
      round.isStiglia ? 1 : 0,
      round.createdAt,
    ]
  );

  await db.execAsync('BEGIN TRANSACTION;');
  try {
    await db.runAsync('UPDATE kv SET value = value + ? WHERE key = ?', [round.we, K_GAME_WE]);
    await db.runAsync('UPDATE kv SET value = value + ? WHERE key = ?', [round.them, K_GAME_THEM]);
    await db.execAsync('COMMIT;');
  } catch (e) {
    await db.execAsync('ROLLBACK;');
    throw e;
  }
}

export async function resetCurrentGameDb() {
  const db = await getDb();

  await db.execAsync('BEGIN TRANSACTION;');
  try {
    await db.runAsync('DELETE FROM rounds', []);
    await db.runAsync('UPDATE kv SET value = 0 WHERE key IN (?, ?)', [K_GAME_WE, K_GAME_THEM]);
    await db.execAsync('COMMIT;');
  } catch (e) {
    await db.execAsync('ROLLBACK;');
    throw e;
  }
}

export async function resetAllDb() {
  const db = await getDb();

  await db.execAsync('BEGIN TRANSACTION;');
  try {
    await db.runAsync('DELETE FROM rounds', []);
    await db.runAsync(
      'UPDATE kv SET value = 0 WHERE key IN (?, ?, ?, ?)',
      [K_GAME_WE, K_GAME_THEM, K_MATCH_WE, K_MATCH_THEM]
    );
    await db.execAsync('COMMIT;');
  } catch (e) {
    await db.execAsync('ROLLBACK;');
    throw e;
  }
}

export async function incrementMatchWinnerDb(winnerSide) {
  const db = await getDb();
  const key = winnerSide === 'we' ? K_MATCH_WE : K_MATCH_THEM;

  await db.execAsync('BEGIN TRANSACTION;');
  try {
    await db.runAsync('UPDATE kv SET value = value + 1 WHERE key = ?', [key]);
    // reset current game
    await db.runAsync('DELETE FROM rounds', []);
    await db.runAsync('UPDATE kv SET value = 0 WHERE key IN (?, ?)', [K_GAME_WE, K_GAME_THEM]);
    await db.execAsync('COMMIT;');
  } catch (e) {
    await db.execAsync('ROLLBACK;');
    throw e;
  }
}
