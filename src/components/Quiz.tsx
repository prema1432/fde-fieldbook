import { useEffect, useState } from 'react';
import { CheckCircle2, CircleHelp, RotateCcw, Trophy, XCircle } from 'lucide-react';
import type { Topic } from '../data/types';

const LETTERS = ['A', 'B', 'C', 'D'];

export function Quiz({
  topic,
  passed,
  onPass,
  onAttempt,
}: {
  topic: Topic;
  passed: boolean;
  onPass: (correct: number, total: number) => void;
  onAttempt: (correct: number, total: number) => void;
}) {
  const [selected, setSelected] = useState<(number | null)[]>(() => topic.quiz.map(() => null));
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelected(topic.quiz.map(() => null));
    setChecked(false);
  }, [topic.id, topic.quiz.length]);

  const total = topic.quiz.length;
  const answered = selected.filter((value) => value !== null).length;
  const correct = topic.quiz.reduce((sum, question, index) => sum + (selected[index] === question.answer ? 1 : 0), 0);
  const allCorrect = correct === total;

  function handleCheck() {
    if (answered < total || checked) return;
    setChecked(true);
    onAttempt(correct, total);
    if (allCorrect) onPass(correct, total);
  }

  function retry() {
    setSelected(topic.quiz.map(() => null));
    setChecked(false);
  }

  return (
    <section className="quiz-card" aria-label="Understanding check">
      <div className="quiz-head">
        <div>
          <span className="eyebrow">
            <CircleHelp size={13} /> Understanding check
          </span>
          <h3>Prove the idea in {total} questions</h3>
          <p>Get both right to complete this topic. Wrong answers show a short explanation.</p>
        </div>
        <span className={`quiz-score ${checked ? (allCorrect ? 'pass' : 'fail') : ''}`}>
          {checked ? `${correct}/${total}` : `${answered}/${total} answered`}
        </span>
      </div>

      <div className="quiz-list">
        {topic.quiz.map((question, questionIndex) => (
          <div key={question.question} className="quiz-question">
            <div className="quiz-q-title">
              <span>Q{questionIndex + 1}</span>
              <p>{question.question}</p>
            </div>
            <div className="quiz-options" role="group" aria-label={question.question}>
              {question.options.map((option, optionIndex) => {
                const isSelected = selected[questionIndex] === optionIndex;
                const isAnswer = question.answer === optionIndex;
                const stateClass = checked
                  ? isAnswer
                    ? 'correct'
                    : isSelected
                      ? 'wrong'
                      : 'muted'
                  : isSelected
                    ? 'selected'
                    : '';
                return (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option ${stateClass}`}
                    disabled={checked}
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelected((previous) => previous.map((value, index) => (index === questionIndex ? optionIndex : value)))
                    }
                  >
                    <span className="option-letter">{LETTERS[optionIndex]}</span>
                    <span>{option}</span>
                    {checked && isAnswer && <CheckCircle2 size={17} className="option-mark" />}
                    {checked && isSelected && !isAnswer && <XCircle size={17} className="option-mark" />}
                  </button>
                );
              })}
            </div>
            {checked && (
              <div className={`quiz-explain ${selected[questionIndex] === question.answer ? 'good' : 'bad'}`}>
                <strong>{selected[questionIndex] === question.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {question.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="quiz-foot">
        {!checked ? (
          <>
            <span className="quiz-foot-note">
              {answered < total ? `Answer ${total - answered} more to check.` : 'Ready when you are.'}
            </span>
            <button type="button" className="btn btn-primary" disabled={answered < total} onClick={handleCheck}>
              Check understanding
            </button>
          </>
        ) : (
          <>
            <span className={`quiz-foot-note ${allCorrect ? 'good' : ''}`}>
              {allCorrect ? (
                <>
                  <Trophy size={15} /> Topic complete. This lesson is now on your record.
                </>
              ) : (
                'Read the explanations, then try again. You need both correct.'
              )}
            </span>
            <button type="button" className="btn btn-ghost" onClick={retry}>
              <RotateCcw size={15} /> Try again
            </button>
          </>
        )}
        {passed && !checked && (
          <span className="passed-note">
            <CheckCircle2 size={14} /> Already completed
          </span>
        )}
      </div>
    </section>
  );
}
