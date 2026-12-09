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

// Visuel utilisé pour représenter un grade : épaulette (fourreau d'épaule), gratton (insigne de
// poitrine haute visibilité) ou gratton basse visibilité. Les grattons n'existent que pour les
// armées dont les fichiers ont été trouvés (voir CREDITS.md).
export type InsigniaVariant = 'epaulette' | 'gratton' | 'grattonBV';

// Variante d'arme d'un gratton haute visibilité de l'Armée de Terre, selon le métal de l'arme :
// « jaunes » (galons or : infanterie, artillerie, génie...) ou « blanches » (galons argent :
// cavalerie, train, matériel...). Le Test utilise toujours « jaunes ».
export type GrattonArm = 'jaunes' | 'blanches';

export interface InsigniaSpec {
  symbol: InsigniaSymbol;
  color: InsigniaColor;
  count: number;
  extra?: number;
  wide?: boolean;
}

// Variante d'abréviation acceptée comme bonne réponse en saisie libre. Sans `title`, c'est une
// autre graphie du même intitulé (ex. MJR pour Major) ; avec `title`, c'est l'abréviation d'un
// intitulé alternatif propre à une arme ou un corps (ex. BRI = Brigadier dans les armes montées),
// affiché sur la fiche Apprentissage.
export interface AbbreviationVariant {
  abbr: string;
  title?: string;
  context?: string;
}

export interface GradeAbbreviation {
  principal: string;
  variants?: AbbreviationVariant[];
}

export interface Grade {
  id: string;
  designation: string;
  appellation: string;
  category: GradeCategory;
  ordre: number;
  commandement: string;
  insignia: InsigniaSpec;
  // Absente quand aucune source ne donne d'abréviation propre au grade : le grade est alors exclu
  // des questions portant sur les abréviations. Sources : CREDITS.md.
  abbreviation?: GradeAbbreviation;
}

export type Axis = 'designation' | 'insignia' | 'appellation' | 'abbreviation';

export type QuestionTypeKey =
  | 'designation-to-insignia'
  | 'insignia-to-designation'
  | 'insignia-to-appellation'
  | 'designation-to-appellation'
  | 'abbreviation-to-designation'
  | 'designation-to-abbreviation'
  | 'insignia-to-abbreviation';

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
  // Variantes également acceptées en saisie libre (axe abréviation uniquement).
  acceptedVariants: AbbreviationVariant[];
}

export interface QuizSettings {
  difficulty: Difficulty;
  questionTypeMode: QuestionTypeMode;
  length: QuizLength;
  insigniaVariant: InsigniaVariant;
}

export interface Answer {
  question: Question;
  chosenLabel: string;
  correct: boolean;
  // Variante reconnue quand la réponse saisie n'est pas l'abréviation principale.
  matchedVariant?: AbbreviationVariant;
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
