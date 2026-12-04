import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getForce } from '../data/forces.ts';
import { getGrades } from '../data/grades/index.ts';
import { buildQuiz } from '../utils/quiz.ts';
import { saveScore } from '../utils/storage.ts';
import QuizSetup from './quiz/QuizSetup.tsx';
import QuizGame from './quiz/QuizGame.tsx';
import QuizResult from './quiz/QuizResult.tsx';
import type { Answer, QuizSettings, Question, ScoreRecord } from '../types.ts';

type Step = 'setup' | 'playing' | 'result';

interface QuizResultState {
  answers: Answer[];
  record: ScoreRecord;
}

export default function QuizFlow() {
  const { forceId } = useParams();
  const force = getForce(forceId);
  const grades = getGrades(forceId);

  const [step, setStep] = useState<Step>('setup');
  const [config, setConfig] = useState<QuizSettings | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResultState | null>(null);

  function handleStart(cfg: QuizSettings) {
    const quiz = buildQuiz({ grades, ...cfg });
    setConfig(cfg);
    setQuestions(quiz);
    setStep('playing');
  }

  function handleFinish(answers: Answer[]) {
    const score = answers.filter((a) => a.correct).length;
    const record = saveScore({
      forceId: force!.id,
      difficulty: config!.difficulty,
      questionTypeMode: config!.questionTypeMode,
      length: config!.length,
      score,
      total: answers.length,
    });
    setResult({ answers, record });
    setStep('result');
  }

  function handleRetry() {
    handleStart(config!);
  }

  function handleChangeSettings() {
    setStep('setup');
    setResult(null);
  }

  if (!force) return null;

  if (step === 'playing') {
    return <QuizGame force={force} questions={questions} insigniaVariant={config!.insigniaVariant} onFinish={handleFinish} />;
  }

  if (step === 'result') {
    return (
      <QuizResult
        force={force}
        config={config!}
        answers={result!.answers}
        record={result!.record}
        onRetry={handleRetry}
        onChangeSettings={handleChangeSettings}
      />
    );
  }

  return <QuizSetup force={force} grades={grades} onStart={handleStart} />;
}
