// Pega aquí la URL de tu Web App después de desplegar TrainingLogger.gs
const WEB_APP_URL = '';

interface TrainingEvent {
  event: string;
  driverId: string;
  stepId: string;
  timestamp: string;
  result?: boolean | string;
  metadata?: Record<string, unknown>;
}

function dispatch(ev: TrainingEvent): void {
  console.log('[CabifyLogisticsTraining]', ev);

  if (!WEB_APP_URL) return;

  // Fire-and-forget: no-cors evita el preflight con Apps Script
  fetch(WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify(ev),
  }).catch(() => {});
}

function make(
  event: string,
  driverId: string,
  stepId: string,
  result?: boolean | string,
  metadata?: Record<string, unknown>
): TrainingEvent {
  return { event, driverId, stepId, timestamp: new Date().toISOString(), result, metadata };
}

export const analytics = {
  trainingStarted: (driverId: string) =>
    dispatch(make('training_started', driverId, 'block-1')),

  stepViewed: (driverId: string, stepId: string) =>
    dispatch(make('step_viewed', driverId, stepId)),

  tapCorrect: (driverId: string, stepId: string) =>
    dispatch(make('tap_correct', driverId, stepId, true)),

  tapWrong: (driverId: string, stepId: string) =>
    dispatch(make('tap_wrong', driverId, stepId, false)),

  quizAnswered: (driverId: string, stepId: string, questionId: string, result: boolean) =>
    dispatch(make('quiz_answered', driverId, stepId, result, { questionId })),

  trainingCompleted: (driverId: string) =>
    dispatch(make('training_completed', driverId, 'block-1')),
};
