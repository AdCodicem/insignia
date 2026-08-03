// Types de domaine partagés (grades, forces, quiz). Source de vérité unique pour éviter
// que les formes de données divergent entre src/data, src/utils et les composants.

export type ForceId = 'terre' | 'air' | 'marine' | 'gendarmerie';

export type ForceIconName = 'sword' | 'wing' | 'anchor' | 'grenade';

export interface Force {
  id: ForceId;
  name: string;
  short: string;
  color: string;
  accent: string;
  strapColor: string;
  barColor: string;
  icon: ForceIconName;
}

export type GradeCategory = 'rang' | 'sousOfficier' | 'officier' | 'officierGeneral';

export type InsigniaSymbol = 'chevron' | 'bar' | 'star';

export type InsigniaColor = 'gold' | 'silver';

export interface InsigniaSpec {
  symbol: InsigniaSymbol;
  color: InsigniaColor;
  count: number;
  extra?: number;
  wide?: boolean;
}

export interface Grade {
  id: string;
  designation: string;
  appellation: string;
  category: GradeCategory;
  ordre: number;
  commandement: string;
  insignia: InsigniaSpec;
}

export type Axis = 'designation' | 'insignia' | 'appellation';

export type QuestionTypeKey =
  | 'designation-to-insignia'
  | 'insignia-to-designation'
  | 'insignia-to-appellation'
  | 'designation-to-appellation';

export type QuestionTypeMode = QuestionTypeKey | 'mixed';

export interface QuestionTypeConfig {
  promptAxis: Axis;
  answerAxis: Axis;
  prompt: (grade: Grade) => string;
}

export type Difficulty = 'facile' | 'moyen' | 'difficile' | 'expert';

export type QuizLength = number | 'all';

export interface OptionEntry {
  key: string;
  label?: string;
  grade: Grade;
}

export interface Question {
  type: QuestionTypeKey;
  promptAxis: Axis;
  answerAxis: Axis;
  promptText: string;
  targetGrade: Grade;
  correctKey: string;
  correctLabel?: string;
  options: OptionEntry[];
  suggestions: string[] | null;
}

export interface QuizSettings {
  difficulty: Difficulty;
  questionTypeMode: QuestionTypeMode;
  length: QuizLength;
  lowVis: boolean;
}

export interface Answer {
  question: Question;
  chosenLabel: string;
  correct: boolean;
}

export interface ScoreRecord {
  id: string;
  forceId: ForceId;
  difficulty: Difficulty;
  questionTypeMode: QuestionTypeMode;
  length: QuizLength;
  score: number;
  total: number;
  percent: number;
  date: string;
}
