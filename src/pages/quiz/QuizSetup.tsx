import { useMemo, useState } from 'react';
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS, getEligibleGrades } from '../../utils/quiz.ts';
import { getBestScore } from '../../utils/storage.ts';
import { INSIGNIA_VARIANT_LABELS, getAvailableVariants } from '../../data/insigniaAssets.ts';
import type { Difficulty, Force, Grade, InsigniaVariant, QuestionTypeMode, QuizLength, QuizSettings } from '../../types.ts';
import './QuizSetup.css';

const DIFFICULTIES: Difficulty[] = ['facile', 'moyen', 'difficile', 'expert'];
const QUESTION_TYPE_MODES: QuestionTypeMode[] = [
  'mixed',
  'designation-to-insignia',
  'insignia-to-designation',
  'insignia-to-appellation',
  'designation-to-appellation',
  'abbreviation-to-designation',
  'designation-to-abbreviation',
  'insignia-to-abbreviation',
];
const LENGTH_CHOICES: QuizLength[] = [10, 20, 'all'];

interface QuizSetupProps {
  force: Force;
  grades: Grade[];
  onStart: (settings: QuizSettings) => void;
}

export default function QuizSetup({ force, grades, onStart }: QuizSetupProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('moyen');
  const [questionTypeMode, setQuestionTypeMode] = useState<QuestionTypeMode>('mixed');
  const [length, setLength] = useState<QuizLength>(10);
  const [insigniaVariant, setInsigniaVariant] = useState<InsigniaVariant>('epaulette');
  const best = getBestScore(force.id);

  const availableVariants = useMemo(() => getAvailableVariants(grades), [grades]);
  const eligibleCount = getEligibleGrades(grades, questionTypeMode, insigniaVariant).length;
  const lengthOptions = LENGTH_CHOICES.filter((l) => l === 'all' || l <= grades.length + 10);

  return (
    <div className="quiz-setup">
      <h1>Test : {force.short}</h1>
      {best && (
        <p className="best-score">
          Meilleur score enregistré : <strong>{best.percent}%</strong> ({best.score}/{best.total})
        </p>
      )}

      <div className="quiz-setup-section">
        <h2>Difficulté</h2>
        <div className="option-grid">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              type="button"
              className={`option-btn ${difficulty === d ? 'selected' : ''}`}
              onClick={() => setDifficulty(d)}
            >
              {DIFFICULTY_LABELS[d]}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-setup-section">
        <h2>Type de question</h2>
        <div className="option-grid">
          {QUESTION_TYPE_MODES.map((t) => (
            <button
              key={t}
              type="button"
              className={`option-btn ${questionTypeMode === t ? 'selected' : ''}`}
              onClick={() => setQuestionTypeMode(t)}
            >
              {QUESTION_TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-setup-section">
        <h2>Longueur du test</h2>
        <div className="option-grid">
          {lengthOptions.map((l) => (
            <button
              key={l}
              type="button"
              className={`option-btn ${length === l ? 'selected' : ''}`}
              onClick={() => setLength(l)}
            >
              {l === 'all' ? `Tous les grades (${eligibleCount})` : `${l} questions`}
            </button>
          ))}
        </div>
      </div>

      {availableVariants.length > 1 && (
        <div className="quiz-setup-section">
          <h2>Visuel des insignes</h2>
          <div className="option-grid">
            {availableVariants.map((v) => (
              <button
                key={v}
                type="button"
                className={`option-btn ${insigniaVariant === v ? 'selected' : ''}`}
                onClick={() => setInsigniaVariant(v)}
              >
                {INSIGNIA_VARIANT_LABELS[v]}
              </button>
            ))}
          </div>
          {insigniaVariant !== 'epaulette' && (
            <p className="quiz-setup-note">Les grades sans gratton sont exclus des questions à image.</p>
          )}
        </div>
      )}

      <button
        type="button"
        className="btn btn-primary start-btn"
        onClick={() => onStart({ difficulty, questionTypeMode, length, insigniaVariant })}
      >
        Démarrer le test →
      </button>
    </div>
  );
}
