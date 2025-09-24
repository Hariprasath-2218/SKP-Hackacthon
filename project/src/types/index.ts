export interface User {
  address: string;
  username: string;
  avatar: string;
  joinDate: Date;
}

export interface Answer {
  id: string;
  content: string;
  author: User;
  timestamp: Date;
  likes: string[];
  isAccepted: boolean;
  aiQualityScore: number;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  author: User;
  timestamp: Date;
  category: Category;
  tags: string[];
  likes: string[];
  answers: Answer[];
  bounty: number;
  aiQualityScore: number;
  isSpam: boolean;
  duplicateOf?: string;
}

export type Category = 
  | 'blockchain'
  | 'programming' 
  | 'ai'
  | 'web3'
  | 'defi'
  | 'nft'
  | 'security'
  | 'general';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: Category;
  questions: QuizQuestion[];
  author: User;
  timestamp: Date;
  duration: number; // in minutes
  totalPoints: number;
  participants: number;
  averageScore: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: { [questionId: string]: string }; // questionId -> selectedOptionId
  score: number;
  totalPoints: number;
  completedAt: Date;
  timeSpent: number; // in seconds
}