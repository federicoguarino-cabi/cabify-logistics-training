import { useState } from 'react';
import type { QuizQuestion } from '../types/training';
import { analytics } from '../utils/analytics';

interface Props {
  questions: QuizQuestion[];
  stepId: string;
  driverId: string;
  onComplete: () => void;
}

type AnswerState = 'unanswered' | 'correct' | 'wrong';

export function QuizStep({ questions, stepId, driverId, onComplete }: Props) {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [allDone, setAllDone] = useState(false);

  const question = questions[qIndex];
  const isLast = qIndex === questions.length - 1;

  function handleSelect(optionId: string) {
    if (answerState !== 'unanswered') return;

    const option = question.options.find(o => o.id === optionId)!;
    setSelected(optionId);

    if (option.isCorrect) {
      setAnswerState('correct');
      analytics.quizAnswered(driverId, stepId, question.id, true);

      setTimeout(() => {
        if (isLast) {
          setAllDone(true);
          onComplete();
        } else {
          setQIndex(i => i + 1);
          setSelected(null);
          setAnswerState('unanswered');
        }
      }, 1600);
    } else {
      setAnswerState('wrong');
      analytics.quizAnswered(driverId, stepId, question.id, false);
    }
  }

  function handleRetry() {
    setSelected(null);
    setAnswerState('unanswered');
  }

  if (allDone) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#1E1B4B] px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-[#059669] flex items-center justify-center mb-4">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">¡Quiz completado!</h2>
        <p className="text-sm text-blue-200 leading-relaxed mb-6">
          Has respondido correctamente todas las preguntas del Bloque 1.
        </p>

        {/* Key takeaways */}
        <div className="w-full bg-white/10 rounded-2xl p-4 text-left space-y-2">
          <p className="text-xs font-bold text-white/60 uppercase tracking-wide mb-3">Lo que aprendiste</p>
          {[
            'Usar Cabify Logistics App (no la de pasajeros)',
            'Aceptar permisos de ubicación siempre',
            'Revisar fecha, hora, origen y tipo antes de confirmar',
            'Encontrar soporte con el botón "?"',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2">
                  <path d="M2 6l2.5 2.5L10 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const selectedOption = selected ? question.options.find(o => o.id === selected) : null;

  return (
    <div className="h-full flex flex-col bg-[#1E1B4B] px-5 py-6">
      {/* Quiz progress */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs text-white/50 font-semibold uppercase tracking-wide">Quiz</span>
        <span className="text-xs text-white/50">{qIndex + 1} / {questions.length}</span>
      </div>

      {/* Mini progress dots */}
      <div className="flex gap-1.5 mb-6">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${
              i < qIndex ? 'bg-[#7C3AED]' : i === qIndex ? 'bg-white/60' : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <p className="text-base font-bold text-white leading-snug mb-6">
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-3 flex-1">
        {question.options.map(option => {
          const isSelected = selected === option.id;
          const isCorrectOption = option.isCorrect;

          let optionStyle = 'bg-white/10 border-white/20 text-white';
          if (isSelected && answerState === 'correct') {
            optionStyle = 'bg-[#059669] border-[#059669] text-white';
          } else if (isSelected && answerState === 'wrong') {
            optionStyle = 'bg-[#DC2626] border-[#DC2626] text-white';
          } else if (answerState === 'correct' && isCorrectOption && !isSelected) {
            optionStyle = 'bg-[#059669]/40 border-[#059669] text-white';
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={answerState !== 'unanswered'}
              className={`
                w-full text-left px-4 py-3 rounded-xl border text-sm leading-snug font-medium
                transition-all duration-150 active:scale-[0.98]
                ${optionStyle}
                ${answerState === 'unanswered' ? 'cursor-pointer' : 'cursor-default'}
              `}
            >
              <span className="opacity-60 mr-2 font-bold">{option.id.toUpperCase()}.</span>
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Feedback area */}
      {answerState !== 'unanswered' && selectedOption && (
        <div className={`mt-4 rounded-xl px-4 py-3 ${answerState === 'correct' ? 'bg-[#059669]/20' : 'bg-[#DC2626]/20'}`}>
          <p className="text-xs text-white leading-relaxed">
            {selectedOption.feedback}
          </p>
          {answerState === 'correct' && !isLast && (
            <p className="text-xs text-white/60 mt-1">Siguiente pregunta...</p>
          )}
        </div>
      )}

      {answerState === 'wrong' && (
        <button
          onClick={handleRetry}
          className="mt-3 w-full py-3.5 rounded-2xl text-sm font-bold bg-white text-[#DC2626] active:scale-[0.98] transition-transform shadow-lg"
        >
          Intenta de nuevo
        </button>
      )}
    </div>
  );
}
