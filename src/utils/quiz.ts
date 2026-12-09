import { hasInsignia } from '../data/insigniaAssets.ts';
import type {
  Axis,
  Difficulty,
  Grade,
  InsigniaVariant,
  OptionEntry,
  Question,
  QuestionTypeConfig,
  QuestionTypeKey,
  QuestionTypeMode,
  QuizLength,
} from '../types.ts';

export const QUESTION_TYPES: Record<QuestionTypeKey, QuestionTypeConfig> = {
  'designation-to-insignia': {
    promptAxis: 'designation',
    answerAxis: 'insignia',
    prompt: (g) => `Quel est l'insigne du grade "${g.designation}" ?`,
  },
  'insignia-to-designation': {
    promptAxis: 'insignia',
    answerAxis: 'designation',
    prompt: () => 'Quel est ce grade ?',
  },
  'insignia-to-appellation': {
    promptAxis: 'insignia',
    answerAxis: 'appellation',
    prompt: () => "Comment s'adresse-t-on à cette personne ?",
  },
  'designation-to-appellation': {
    promptAxis: 'designation',
    answerAxis: 'appellation',
    prompt: (g) => `Comment s'adresse-t-on à "${g.designation}" ?`,
  },
  'abbreviation-to-designation': {
    promptAxis: 'abbreviation',
    answerAxis: 'designation',
    prompt: () => 'Quel grade correspond à cette abréviation ?',
  },
  'designation-to-abbreviation': {
    promptAxis: 'designation',
    answerAxis: 'abbreviation',
    prompt: (g) => `Quelle est l'abréviation du grade "${g.designation}" ?`,
  },
  'insignia-to-abbreviation': {
    promptAxis: 'insignia',
    answerAxis: 'abbreviation',
    prompt: () => "Quelle est l'abréviation de ce grade ?",
  },
};

function usesAxis(typeKey: QuestionTypeKey, axis: Axis): boolean {
  const { promptAxis, answerAxis } = QUESTION_TYPES[typeKey];
  return promptAxis === axis || answerAxis === axis;
}

// Un grade sans abréviation ne peut pas être la cible d'une question portant sur les abréviations,
// ni un grade sans gratton celle d'une question à image quand on joue avec les grattons.
function isEligible(grade: Grade, typeKey: QuestionTypeKey, variant: InsigniaVariant): boolean {
  if (usesAxis(typeKey, 'abbreviation') && grade.abbreviation === undefined) return false;
  if (usesAxis(typeKey, 'insignia') && !hasInsignia(grade, variant)) return false;
  return true;
}

// Grades pouvant être la cible d'une question pour ce mode ('mixed' : tous les grades, chacun ne
// tirant que parmi les types auxquels il est éligible).
export function getEligibleGrades(grades: Grade[], mode: QuestionTypeMode, variant: InsigniaVariant): Grade[] {
  return mode === 'mixed' ? grades : grades.filter((g) => isEligible(g, mode, variant));
}

export const QUESTION_TYPE_LABELS: Record<QuestionTypeMode, string> = {
  mixed: 'Mélange de tous les types',
  'designation-to-insignia': 'Désignation → insigne',
  'insignia-to-designation': 'Insigne → désignation',
  'insignia-to-appellation': 'Insigne → appellation',
  'designation-to-appellation': 'Désignation → appellation',
  'abbreviation-to-designation': 'Abréviation → désignation',
  'designation-to-abbreviation': 'Désignation → abréviation',
  'insignia-to-abbreviation': 'Insigne → abréviation',
};

export const DIFFICULTY_OPTIONS_COUNT: Record<Difficulty, number | 'all'> = {
  facile: 2,
  moyen: 4,
  difficile: 6,
  expert: 'all',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facile: 'Facile — 2 propositions',
  moyen: 'Moyen — 4 propositions',
  difficile: 'Difficile — 6 propositions',
  expert: 'Expert — liste complète / autocomplétion',
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildOptionsPool(grades: Grade[], axis: Axis, variant: InsigniaVariant): OptionEntry[] {
  if (axis === 'abbreviation') {
    const byAbbreviation = new Map<string, OptionEntry>();
    grades.forEach((g) => {
      const abbr = g.abbreviation?.principal;
      if (abbr && !byAbbreviation.has(abbr)) {
        byAbbreviation.set(abbr, { key: abbr, label: abbr, grade: g });
      }
    });
    return [...byAbbreviation.values()];
  }
  if (axis === 'appellation') {
    const byAppellation = new Map<string, OptionEntry>();
    grades.forEach((g) => {
      if (!byAppellation.has(g.appellation)) {
        byAppellation.set(g.appellation, { key: g.appellation, label: g.appellation, grade: g });
      }
    });
    return [...byAppellation.values()];
  }
  if (axis === 'designation') {
    return grades.map((g) => ({ key: g.id, label: g.designation, grade: g }));
  }
  // insignia : pas de carré vide parmi les propositions
  return grades.filter((g) => hasInsignia(g, variant)).map((g) => ({ key: g.id, grade: g }));
}

function correctEntryFor(pool: OptionEntry[], axis: Axis, targetGrade: Grade): OptionEntry {
  const found =
    axis === 'appellation'
      ? pool.find((e) => e.label === targetGrade.appellation)
      : axis === 'abbreviation'
      ? pool.find((e) => e.label === targetGrade.abbreviation?.principal)
      : pool.find((e) => e.key === targetGrade.id);
  if (!found) {
    throw new Error(`Aucune entrée trouvée pour le grade "${targetGrade.id}"`);
  }
  return found;
}

function pickDistractors(others: OptionEntry[], targetGrade: Grade, count: number): OptionEntry[] {
  const sorted = [...others].sort(
    (a, b) => Math.abs(a.grade.ordre - targetGrade.ordre) - Math.abs(b.grade.ordre - targetGrade.ordre)
  );
  const widened = sorted.slice(0, Math.min(sorted.length, count * 3));
  return shuffle(widened).slice(0, count);
}

export function generateQuestion(
  grades: Grade[],
  typeKey: QuestionTypeKey,
  targetGrade: Grade,
  optionsCount: number | 'all',
  variant: InsigniaVariant
): Question {
  const cfg = QUESTION_TYPES[typeKey];
  const pool = buildOptionsPool(grades, cfg.answerAxis, variant);
  const correctEntry = correctEntryFor(pool, cfg.answerAxis, targetGrade);
  const others = pool.filter((e) => e.key !== correctEntry.key);

  const distractors =
    optionsCount === 'all' ? others : pickDistractors(others, targetGrade, Math.min(others.length, optionsCount - 1));

  const options = shuffle([correctEntry, ...distractors]);
  const suggestions = optionsCount === 'all' ? shuffle(pool).map((e) => e.label ?? e.grade.designation) : null;

  return {
    type: typeKey,
    promptAxis: cfg.promptAxis,
    answerAxis: cfg.answerAxis,
    promptText: cfg.prompt(targetGrade),
    targetGrade,
    correctKey: correctEntry.key,
    correctLabel: correctEntry.label,
    options,
    suggestions,
    acceptedVariants: cfg.answerAxis === 'abbreviation' ? (targetGrade.abbreviation?.variants ?? []) : [],
  };
}

function pickTargetOrder(grades: Grade[], length: QuizLength): Grade[] {
  if (length === 'all' || length >= grades.length) {
    if (length === 'all') return shuffle(grades);
    // length > grades.length: repeat grades, avoiding immediate repeats
    const rounds = Math.ceil(length / grades.length);
    let sequence: Grade[] = [];
    for (let i = 0; i < rounds; i++) sequence = sequence.concat(shuffle(grades));
    sequence = sequence.slice(0, length);
    for (let i = 1; i < sequence.length; i++) {
      if (sequence[i].id === sequence[i - 1].id) {
        const swapWith = (i + 1) % sequence.length;
        [sequence[i], sequence[swapWith]] = [sequence[swapWith], sequence[i]];
      }
    }
    return sequence;
  }
  return shuffle(grades).slice(0, length);
}

export interface BuildQuizParams {
  grades: Grade[];
  difficulty: Difficulty;
  questionTypeMode: QuestionTypeMode;
  length: QuizLength;
  insigniaVariant: InsigniaVariant;
}

export function buildQuiz({ grades, difficulty, questionTypeMode, length, insigniaVariant }: BuildQuizParams): Question[] {
  const optionsCount = DIFFICULTY_OPTIONS_COUNT[difficulty];
  const types = questionTypeMode === 'mixed' ? (Object.keys(QUESTION_TYPES) as QuestionTypeKey[]) : [questionTypeMode];
  const targets = pickTargetOrder(getEligibleGrades(grades, questionTypeMode, insigniaVariant), length);

  return targets.map((targetGrade) => {
    const eligibleTypes = types.filter((t) => isEligible(targetGrade, t, insigniaVariant));
    const type = eligibleTypes[Math.floor(Math.random() * eligibleTypes.length)];
    return generateQuestion(grades, type, targetGrade, optionsCount, insigniaVariant);
  });
}
