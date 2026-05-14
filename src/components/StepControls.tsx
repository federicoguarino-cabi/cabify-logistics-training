interface Props {
  stepType: 'info' | 'tap-target' | 'quiz';
  instruction: string;
  canAdvance: boolean;
  isLastStep: boolean;
  onNext: () => void;
}

export function StepControls({ stepType, instruction, canAdvance, isLastStep, onNext }: Props) {
  const isQuiz = stepType === 'quiz';
  const isTapTarget = stepType === 'tap-target';

  if (isQuiz && !canAdvance) return null;

  return (
    <div className="w-full space-y-3">
      {/* Instruction card — only for tap-target steps */}
      {isTapTarget && (
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-3">
          <p className="text-white text-sm leading-relaxed text-center">{instruction}</p>
          {!canAdvance && (
            <p className="text-white/50 text-xs text-center mt-1.5">
              Toca la zona resaltada para continuar
            </p>
          )}
        </div>
      )}

      {/* Button only for quiz completion */}
      {isQuiz && canAdvance && (
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-2xl text-sm font-bold bg-[#7C3AED] text-white shadow-lg active:scale-[0.98] transition-transform"
        >
          {isLastStep ? 'Finalizar simulación' : 'Continuar'}
        </button>
      )}
    </div>
  );
}
