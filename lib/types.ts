// Type definitions for the assessment system

export interface StudentInfo {
  nom: string;
  email: string;
  age: string;
}

export interface StudentAnswer {
  questionId: number;
  answer: string;
  isCorrect?: boolean;
  pointsEarned?: number;
}

export interface AssessmentResult {
  studentInfo: StudentInfo;
  answers: StudentAnswer[];
  score: number;
  totalPoints: number;
  percentage: number;
  startTime: Date;
  endTime: Date;
  duration: number; // in seconds
  violations: Violation[];
  submissionType: 'manual' | 'timeout' | 'violation';
}

export interface Violation {
  type: 'tab-switch' | 'focus-loss' | 'refresh' | 'navigation' | 'fullscreen-exit';
  timestamp: Date;
  description: string;
}

export interface AssessmentState {
  phase: 'identification' | 'assessment' | 'completed';
  studentInfo: StudentInfo | null;
  currentQuestionIndex: number;
  answers: { [questionId: number]: string };
  startTime: Date | null;
  timeRemaining: number; // in seconds
  violations: Violation[];
  isLocked: boolean;
  hasViolation: boolean;
}
