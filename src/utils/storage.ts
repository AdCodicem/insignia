import type { ForceId, ScoreRecord } from '../types.ts';

const STORAGE_KEY = 'insignes-scores-v1';

function readAll(): ScoreRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ScoreRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAll(records: ScoreRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // stockage indisponible (navigation privée, quota...) : on ignore silencieusement
  }
}

export interface SaveScoreInput {
  forceId: ForceId;
  difficulty: ScoreRecord['difficulty'];
  questionTypeMode: ScoreRecord['questionTypeMode'];
  length: ScoreRecord['length'];
  score: number;
  total: number;
}

export function saveScore({ forceId, difficulty, questionTypeMode, length, score, total }: SaveScoreInput): ScoreRecord {
  const records = readAll();
  const record: ScoreRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    forceId,
    difficulty,
    questionTypeMode,
    length,
    score,
    total,
    percent: total > 0 ? Math.round((score / total) * 100) : 0,
    date: new Date().toISOString(),
  };
  records.push(record);
  writeAll(records.slice(-200));
  return record;
}

export function getHistory(forceId: ForceId): ScoreRecord[] {
  return readAll()
    .filter((r) => r.forceId === forceId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBestScore(forceId: ForceId): ScoreRecord | null {
  const history = getHistory(forceId);
  if (history.length === 0) return null;
  return history.reduce((best, r) => (r.percent > best.percent ? r : best), history[0]);
}
