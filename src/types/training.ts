export type StepType = 'info' | 'tap-target' | 'quiz';

export interface HighlightArea {
  x: number;      // % from left edge of phone screen
  y: number;      // % from top edge of phone screen
  width: number;  // % of screen width
  height: number; // % of screen height
  shape?: 'rectangle' | 'circle';
}

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface TrainingStep {
  id: string;
  type: StepType;
  title: string;
  instruction: string;
  screenKey?: string;
  buttonInside?: boolean;
  highlight?: HighlightArea;
  correctTarget?: HighlightArea;
  feedback?: {
    success: string;
    error: string;
  };
  quiz?: QuizQuestion[];
}
