
export enum AppState {
  THEORY = 'THEORY',
  PRACTICE = 'PRACTICE',
  RESULTS = 'RESULTS'
}

export enum QuestionType {
  SINGLE_INPUT = 'SINGLE_INPUT',
  BOOLEAN = 'BOOLEAN',
  MULTIPLE_INPUT = 'MULTIPLE_INPUT',
  CHOICE = 'CHOICE'
}

export interface Question {
  id: number;
  type: QuestionType;
  title: string;
  problem: string;
  correctAnswer: string | string[];
  options?: string[]; // For CHOICE type
  explanation?: string;
  placeholder?: string | string[];
}

export interface UserAnswer {
  questionId: number;
  answer: string | string[];
  isCorrect: boolean;
}
