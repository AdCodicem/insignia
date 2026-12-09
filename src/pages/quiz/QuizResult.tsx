import { Link } from 'react-router-dom';
import Insignia from '../../components/Insignia.tsx';
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS } from '../../utils/quiz.ts';
import { INSIGNIA_VARIANT_LABELS, hasInsignia } from '../../data/insigniaAssets.ts';
import type { Answer, Force, QuizSettings, ScoreRecord } from '../../types.ts';
import './QuizResult.css';

function scoreMessage(percent: number): string {
  if (percent === 100) return 'Score parfait, bravo !';
  if (percent >= 80) return 'Excellent niveau !';
  if (percent >= 60) return 'Bon travail, continue comme ça.';
  if (percent >= 40) return 'Pas mal, encore un peu de révisions.';
  return "C'est en s'entraînant qu'on progresse, direction le mode apprentissage !";
}

interface QuizResultProps {
  force: Force;
  config: QuizSettings;
  answers: Answer[];
  record: ScoreRecord;
  onRetry: () => void;
  onChangeSettings: () => void;
}

export default function QuizResult({ force, config, answers, record, onRetry, onChangeSettings }: QuizResultProps) {
  const mistakes = answers.filter((a) => !a.correct);

  return (
    <div className="quiz-result">
      <div className="quiz-result-score card">
        <span className="pill">Résultat</span>
        <h1>{record.score} / {record.total}</h1>
        <p className="quiz-result-percent">{record.percent}%</p>
        <p>{scoreMessage(record.percent)}</p>
        <p className="quiz-result-config">
          {force.short} · {DIFFICULTY_LABELS[config.difficulty]} · {QUESTION_TYPE_LABELS[config.questionTypeMode]}
          {config.insigniaVariant !== 'epaulette' && <> · {INSIGNIA_VARIANT_LABELS[config.insigniaVariant]}</>}
        </p>
      </div>

      {mistakes.length > 0 && (
        <div className="quiz-result-mistakes">
          <h2>À revoir ({mistakes.length})</h2>
          <div className="mistake-list">
            {mistakes.map((m, i) => (
              <div key={i} className="mistake-card card">
                <Insignia
                  grade={m.question.targetGrade}
                  force={force}
                  size={70}
                  variant={hasInsignia(m.question.targetGrade, config.insigniaVariant) ? config.insigniaVariant : 'epaulette'}
                />
                <div>
                  <p className="mistake-grade">{m.question.targetGrade.designation}</p>
                  <p className="mistake-detail">
                    Ta réponse : <span className="wrong">{m.chosenLabel}</span>
                  </p>
                  <p className="mistake-detail">
                    Bonne réponse : <span className="right">{m.question.correctLabel}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="quiz-result-actions">
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Rejouer avec les mêmes réglages
        </button>
        <button type="button" className="btn" onClick={onChangeSettings}>
          Changer les réglages
        </button>
        <Link to={`/force/${force.id}/apprendre`} className="btn">
          Réviser en mode apprentissage
        </Link>
        <Link to="/" className="btn btn-ghost">
          Accueil
        </Link>
      </div>
    </div>
  );
}
