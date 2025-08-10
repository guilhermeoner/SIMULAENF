export interface Question {
  id: string;
  section?: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  category?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  tags?: string[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  duration?: number; // in minutes
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
}

export interface UserAnswer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeSpent: number;
}

export interface QuizResult {
  quizId: string;
  userId?: string;
  answers: UserAnswer[];
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpent: number;
  completedAt: Date;
  categories: Record<string, { correct: number; total: number }>;
}

export interface UserProgress {
  totalQuizzes: number;
  averageScore: number;
  strongAreas: string[];
  weakAreas: string[];
  recentResults: QuizResult[];
  streakDays: number;
}