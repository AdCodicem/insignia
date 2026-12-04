import type { ChangeEvent, FormEvent } from 'react';
import { useMemo, useState } from 'react';
import Insignia from '../../components/Insignia.tsx';
import type { AbbreviationVariant, Answer, Force, OptionEntry, Question } from '../../types.ts';
import './QuizGame.css';

function normalize(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase();
}

function describeVariant(v: AbbreviationVariant): string {
  if (!v.title) return `${v.abbr} est aussi accepté.`;
  return `${v.abbr} = ${v.title}${v.context ? ` (${v.context})` : ''}.`;
}

interface QuizGameProps {
  force: Force;
  questions: Question[];
  lowVis: boolean;
  onFinish: (answers: Answer[]) => void;
}

export default function QuizGame({ force, questions, lowVis, onFinish }: QuizGameProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [answered, setAnswered] = useState(false);

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const isAutocomplete = question.answerAxis !== 'insignia' && question.suggestions;

  const datalistId = `suggestions-${index}`;

  function commitAnswer(chosenKey: string, chosenLabel: string) {
    if (answered) return;
    const correct = chosenKey === question.correctKey;
    setAnswered(true);
    setSelectedKey(chosenKey);
    setAnswers((prev) => [...prev, { question, chosenLabel, correct }]);
  }

  function handleOptionClick(option: OptionEntry) {
    commitAnswer(option.key, option.label ?? option.grade.designation);
  }

  function handleAutocompleteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (answered || !inputValue.trim()) return;
    const typed = normalize(inputValue);
    const matchedVariant = question.acceptedVariants.find((v) => normalize(v.abbr) === typed);
    const correct = typed === normalize(question.correctLabel ?? '') || matchedVariant !== undefined;
    setAnswered(true);
    setAnswers((prev) => [...prev, { question, chosenLabel: inputValue.trim(), correct, matchedVariant }]);
  }

  function handleNext() {
    if (isLast) {
      onFinish(answers);
      return;
    }
    setIndex((i) => i + 1);
    setSelectedKey(null);
    setInputValue('');
    setAnswered(false);
  }

  const score = useMemo(() => answers.filter((a) => a.correct).length, [answers]);
  const lastAnswer = answers[answers.length - 1];

  return (
    <div className="quiz-game">
      <div className="quiz-progress">
        <div className="quiz-progress-bar">
          <div
            className="quiz-progress-fill"
            style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <div className="quiz-progress-info">
          <span>Question {index + 1} / {questions.length}</span>
          <span>Score : {score}</span>
        </div>
      </div>

      <div className="quiz-prompt card">
        {question.promptAxis === 'designation' ? (
          <>
            <span className="pill">Désignation</span>
            <h2 className="quiz-prompt-text">{question.targetGrade.designation}</h2>
          </>
        ) : question.promptAxis === 'abbreviation' ? (
          <>
            <span className="pill">Abréviation</span>
            <h2 className="quiz-prompt-text">{question.targetGrade.abbreviation?.principal}</h2>
          </>
        ) : (
          <>
            <span className="pill">Insigne</span>
            <Insignia grade={question.targetGrade} force={force} size={140} lowVis={lowVis} />
          </>
        )}
        <p className="quiz-question-text">{question.promptText}</p>
      </div>

      {isAutocomplete ? (
        <form className="quiz-autocomplete" onSubmit={handleAutocompleteSubmit}>
          <input
            list={datalistId}
            value={inputValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            placeholder="Tape ta réponse..."
            disabled={answered}
            autoComplete="off"
            className={answered ? (answers[answers.length - 1]?.correct ? 'correct' : 'incorrect') : ''}
          />
          <datalist id={datalistId}>
            {question.suggestions!.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <button type="submit" className="btn btn-primary" disabled={answered || !inputValue.trim()}>
            Valider
          </button>
        </form>
      ) : question.answerAxis === 'insignia' ? (
        <div className="quiz-options quiz-options-insignia">
          {question.options.map((opt) => {
            const state = answered
              ? opt.key === question.correctKey
                ? 'correct'
                : opt.key === selectedKey
                ? 'incorrect'
                : 'muted'
              : '';
            return (
              <button
                key={opt.key}
                type="button"
                className={`quiz-option-insignia ${state}`}
                onClick={() => handleOptionClick(opt)}
                disabled={answered}
              >
                <Insignia grade={opt.grade} force={force} size={80} lowVis={lowVis} />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="quiz-options">
          {question.options.map((opt) => {
            const state = answered
              ? opt.key === question.correctKey
                ? 'correct'
                : opt.key === selectedKey
                ? 'incorrect'
                : 'muted'
              : '';
            return (
              <button
                key={opt.key}
                type="button"
                className={`option-btn quiz-option ${state}`}
                onClick={() => handleOptionClick(opt)}
                disabled={answered}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {answered && (
        <div className={`quiz-feedback ${lastAnswer.correct ? 'correct' : 'incorrect'}`}>
          <p>
            {lastAnswer.correct ? '✓ Bonne réponse !' : `✗ Réponse attendue : ${question.correctLabel}`}
          </p>
          {lastAnswer.matchedVariant && (
            <p className="quiz-feedback-note">
              {describeVariant(lastAnswer.matchedVariant)} Abréviation principale : {question.correctLabel}.
            </p>
          )}
          <button type="button" className="btn btn-primary" onClick={handleNext}>
            {isLast ? 'Voir mon score →' : 'Question suivante →'}
          </button>
        </div>
      )}
    </div>
  );
}
