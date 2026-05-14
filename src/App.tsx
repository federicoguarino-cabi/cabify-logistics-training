import { useState, useEffect, useCallback } from 'react';
import { trainingSteps } from './data/trainingSteps';
import { getDriverId, saveProgress } from './utils/driver';
import { analytics } from './utils/analytics';
import { ProgressHeader } from './components/ProgressHeader';
import { PhoneFrame } from './components/PhoneFrame';
import { ScreenWithOverlay } from './components/ScreenWithOverlay';
import { StepControls } from './components/StepControls';
import { FeedbackToast } from './components/FeedbackToast';
import { QuizStep } from './components/QuizStep';

interface FeedbackState {
  type: 'success' | 'error';
  message: string;
}

export default function App() {
  const [driverId] = useState(() => getDriverId());
  const [stepIndex, setStepIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [trainingDone, setTrainingDone] = useState(false);

  const step = trainingSteps[stepIndex];
  const totalSteps = trainingSteps.length;

  useEffect(() => {
    analytics.trainingStarted(driverId);
  }, [driverId]);

  useEffect(() => {
    analytics.stepViewed(driverId, step.id);
    saveProgress(driverId, step.id);
  }, [driverId, step.id]);

  const handleNext = useCallback(() => {
    const isLast = stepIndex === totalSteps - 1;
    if (isLast) {
      analytics.trainingCompleted(driverId);
      setTrainingDone(true);
      return;
    }
    setStepIndex(i => i + 1);
    setInteracted(false);
    setFeedback(null);
    setQuizComplete(false);
  }, [stepIndex, totalSteps, driverId]);

  // Auto-advance 1.5s after a correct tap
  useEffect(() => {
    if (!interacted || step.type !== 'tap-target') return;
    const timer = setTimeout(handleNext, 1500);
    return () => clearTimeout(timer);
  }, [interacted, step.type, handleNext]);

  const handleCorrectTap = useCallback(() => {
    setInteracted(true);
    setFeedback({
      type: 'success',
      message: step.feedback?.success ?? '¡Correcto!',
    });
    analytics.tapCorrect(driverId, step.id);
  }, [driverId, step]);

  const handleWrongTap = useCallback(() => {
    if (interacted) return;
    setFeedback({
      type: 'error',
      message: step.feedback?.error ?? 'Toca el área resaltada.',
    });
    analytics.tapWrong(driverId, step.id);
  }, [driverId, step, interacted]);

  function handleQuizComplete() {
    setQuizComplete(true);
  }

  const canAdvance = (() => {
    if (step.type === 'info') return true;
    if (step.type === 'tap-target') return interacted;
    if (step.type === 'quiz') return quizComplete;
    return false;
  })();

  const isLastStep = stepIndex === totalSteps - 1;

  // ── Training complete screen ───────────────────────────────────────────────
  if (trainingDone) {
    return (
      <div className="min-h-dvh bg-[#1E1B4B] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#7C3AED] flex items-center justify-center mb-6 shadow-lg">
          <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-xs text-[#7C3AED] font-semibold uppercase tracking-widest mb-2">Bloque 1 completado</p>
        <h1 className="text-2xl font-bold text-white mb-3">¡Simulación finalizada!</h1>
        <p className="text-sm text-blue-200 leading-relaxed max-w-xs mb-8">
          Ya estás listo/a para tu primer servicio Cabify Logistics. Recuerda usar siempre la app correcta y revisar los detalles de cada oferta.
        </p>
        <div className="bg-white/10 rounded-2xl px-6 py-4 w-full max-w-xs">
          <p className="text-xs text-white/50 uppercase tracking-wide font-semibold mb-1">Driver ID registrado</p>
          <p className="text-white font-mono text-sm">{driverId}</p>
        </div>
        <p className="text-xs text-white/30 mt-6">Cabify Logistics ha registrado tu progreso de formación.</p>
      </div>
    );
  }

  // Button rendered inside the phone screen (welcome step)
  const buttonInside = step.buttonInside && step.type === 'info';

  // ── Main training layout ───────────────────────────────────────────────────
  return (
    <div className="min-h-dvh bg-[#1E1B4B] flex flex-col items-center">
      <ProgressHeader current={stepIndex + 1} total={totalSteps} />

      {/* Step title */}
      <div className="w-full max-w-sm px-4 mb-2">
        <h2 className="text-sm font-bold text-white/90">{step.title}</h2>
      </div>

      {/* Phone + screen */}
      <div className="w-full max-w-sm px-4 flex justify-center">
        <PhoneFrame>
          {step.type === 'quiz' ? (
            <QuizStep
              questions={step.quiz!}
              stepId={step.id}
              driverId={driverId}
              onComplete={handleQuizComplete}
            />
          ) : step.screenKey ? (
            <ScreenWithOverlay
              step={step}
              showOverlay={!interacted}
              interacted={interacted}
              onCorrect={handleCorrectTap}
              onWrong={handleWrongTap}
              onNext={buttonInside ? handleNext : undefined}
            />
          ) : null}
        </PhoneFrame>
      </div>

      <div className="flex-1 min-h-2" />

      {/* Controls — hidden when button is inside the phone */}
      {!buttonInside && (
        <div className="w-full max-w-sm px-4 pb-6 space-y-2.5">
          {feedback && (
            <FeedbackToast
              type={feedback.type}
              message={feedback.message}
              onDismiss={() => setFeedback(null)}
            />
          )}
          <StepControls
            stepType={step.type}
            instruction={step.instruction}
            canAdvance={canAdvance}
            isLastStep={isLastStep}
            onNext={handleNext}
          />
        </div>
      )}
    </div>
  );
}
