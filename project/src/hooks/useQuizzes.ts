import { useState, useEffect } from 'react';
import { Quiz, QuizAttempt, User, Category, QuizQuestion } from '../types';
import { generateId } from '../utils/generateId';

const INITIAL_QUIZZES: Quiz[] = [
  {
    id: '1',
    title: 'Blockchain Fundamentals',
    description: 'Test your knowledge of basic blockchain concepts, consensus mechanisms, and cryptocurrency principles.',
    category: 'blockchain',
    author: {
      address: '0x1234567890123456789012345678901234567890',
      username: 'blockchain_expert',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      joinDate: new Date('2024-01-10')
    },
    timestamp: new Date('2024-01-20T10:00:00'),
    duration: 15,
    totalPoints: 100,
    participants: 45,
    averageScore: 78,
    questions: [
      {
        id: 'q1',
        question: 'What is the primary purpose of a blockchain?',
        options: [
          { id: 'a', text: 'To store data in a centralized database', isCorrect: false },
          { id: 'b', text: 'To create a decentralized, immutable ledger', isCorrect: true },
          { id: 'c', text: 'To replace traditional banking systems', isCorrect: false },
          { id: 'd', text: 'To mine cryptocurrency only', isCorrect: false }
        ],
        explanation: 'Blockchain is designed to create a decentralized, immutable ledger that maintains a continuously growing list of records.',
        difficulty: 'easy',
        points: 20
      },
      {
        id: 'q2',
        question: 'Which consensus mechanism does Bitcoin use?',
        options: [
          { id: 'a', text: 'Proof of Stake', isCorrect: false },
          { id: 'b', text: 'Proof of Work', isCorrect: true },
          { id: 'c', text: 'Delegated Proof of Stake', isCorrect: false },
          { id: 'd', text: 'Proof of Authority', isCorrect: false }
        ],
        explanation: 'Bitcoin uses Proof of Work (PoW) consensus mechanism where miners compete to solve cryptographic puzzles.',
        difficulty: 'medium',
        points: 25
      },
      {
        id: 'q3',
        question: 'What is a smart contract?',
        options: [
          { id: 'a', text: 'A legal document stored on blockchain', isCorrect: false },
          { id: 'b', text: 'Self-executing code with terms directly written into code', isCorrect: true },
          { id: 'c', text: 'A type of cryptocurrency', isCorrect: false },
          { id: 'd', text: 'A mining algorithm', isCorrect: false }
        ],
        explanation: 'Smart contracts are self-executing contracts with the terms of the agreement directly written into lines of code.',
        difficulty: 'medium',
        points: 25
      },
      {
        id: 'q4',
        question: 'What does "gas" refer to in Ethereum?',
        options: [
          { id: 'a', text: 'The fuel needed to run cars', isCorrect: false },
          { id: 'b', text: 'A type of cryptocurrency', isCorrect: false },
          { id: 'c', text: 'The computational effort required to execute operations', isCorrect: true },
          { id: 'd', text: 'The storage space on blockchain', isCorrect: false }
        ],
        explanation: 'Gas in Ethereum refers to the computational effort required to execute operations or smart contracts on the network.',
        difficulty: 'hard',
        points: 30
      }
    ]
  },
  {
    id: '2',
    title: 'DeFi Protocols Deep Dive',
    description: 'Advanced quiz covering DeFi protocols, yield farming, liquidity pools, and decentralized exchanges.',
    category: 'defi',
    author: {
      address: '0x9876543210987654321098765432109876543210',
      username: 'defi_master',
      avatar: 'https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      joinDate: new Date('2024-01-05')
    },
    timestamp: new Date('2024-01-22T14:30:00'),
    duration: 20,
    totalPoints: 150,
    participants: 28,
    averageScore: 65,
    questions: [
      {
        id: 'q1',
        question: 'What is an Automated Market Maker (AMM)?',
        options: [
          { id: 'a', text: 'A human trader who makes markets', isCorrect: false },
          { id: 'b', text: 'A protocol that uses algorithms to price assets and provide liquidity', isCorrect: true },
          { id: 'c', text: 'A centralized exchange', isCorrect: false },
          { id: 'd', text: 'A type of stablecoin', isCorrect: false }
        ],
        explanation: 'AMMs use mathematical formulas to price assets and enable trading without traditional order books.',
        difficulty: 'medium',
        points: 30
      },
      {
        id: 'q2',
        question: 'What is impermanent loss?',
        options: [
          { id: 'a', text: 'Permanent loss of funds', isCorrect: false },
          { id: 'b', text: 'Loss due to price divergence in liquidity pools', isCorrect: true },
          { id: 'c', text: 'Transaction fees', isCorrect: false },
          { id: 'd', text: 'Smart contract bugs', isCorrect: false }
        ],
        explanation: 'Impermanent loss occurs when the price ratio of tokens in a liquidity pool changes compared to when you deposited them.',
        difficulty: 'hard',
        points: 40
      }
    ]
  }
];

export const useQuizzes = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  useEffect(() => {
    // Load quizzes from localStorage or use initial data
    const storedQuizzes = localStorage.getItem('quizzes');
    if (storedQuizzes) {
      try {
        const parsedQuizzes = JSON.parse(storedQuizzes).map((q: any) => ({
          ...q,
          timestamp: new Date(q.timestamp),
          author: {
            ...q.author,
            joinDate: new Date(q.author.joinDate)
          }
        }));
        setQuizzes(parsedQuizzes);
      } catch (error) {
        setQuizzes(INITIAL_QUIZZES);
      }
    } else {
      setQuizzes(INITIAL_QUIZZES);
    }

    // Load attempts
    const storedAttempts = localStorage.getItem('quizAttempts');
    if (storedAttempts) {
      try {
        const parsedAttempts = JSON.parse(storedAttempts).map((a: any) => ({
          ...a,
          completedAt: new Date(a.completedAt)
        }));
        setAttempts(parsedAttempts);
      } catch (error) {
        setAttempts([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem('quizAttempts', JSON.stringify(attempts));
  }, [attempts]);

  const createQuiz = async (quizData: Omit<Quiz, 'id' | 'timestamp' | 'participants' | 'averageScore'>) => {
    const newQuiz: Quiz = {
      ...quizData,
      id: generateId(),
      timestamp: new Date(),
      participants: 0,
      averageScore: 0
    };

    setQuizzes(prev => [newQuiz, ...prev]);
    return newQuiz;
  };

  const submitQuizAttempt = async (quizId: string, userId: string, answers: { [questionId: string]: string }, timeSpent: number) => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) return null;

    let score = 0;
    quiz.questions.forEach(question => {
      const selectedOptionId = answers[question.id];
      const selectedOption = question.options.find(opt => opt.id === selectedOptionId);
      if (selectedOption?.isCorrect) {
        score += question.points;
      }
    });

    const attempt: QuizAttempt = {
      id: generateId(),
      quizId,
      userId,
      answers,
      score,
      totalPoints: quiz.totalPoints,
      completedAt: new Date(),
      timeSpent
    };

    setAttempts(prev => [...prev, attempt]);

    // Update quiz statistics
    setQuizzes(prev => prev.map(q => {
      if (q.id === quizId) {
        const quizAttempts = [...attempts, attempt].filter(a => a.quizId === quizId);
        const newParticipants = new Set(quizAttempts.map(a => a.userId)).size;
        const newAverageScore = quizAttempts.reduce((sum, a) => sum + (a.score / a.totalPoints) * 100, 0) / quizAttempts.length;
        
        return {
          ...q,
          participants: newParticipants,
          averageScore: Math.round(newAverageScore)
        };
      }
      return q;
    }));

    return attempt;
  };

  const getQuizAttempts = (userId: string) => {
    return attempts.filter(attempt => attempt.userId === userId);
  };

  const getUserQuizAttempt = (quizId: string, userId: string) => {
    return attempts.find(attempt => attempt.quizId === quizId && attempt.userId === userId);
  };

  const getFilteredQuizzes = (searchTerm: string, category: Category | 'all') => {
    return quizzes.filter(quiz => {
      const matchesSearch = searchTerm === '' || 
        quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quiz.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = category === 'all' || quiz.category === category;
      
      return matchesSearch && matchesCategory;
    });
  };

  return {
    quizzes,
    attempts,
    createQuiz,
    submitQuizAttempt,
    getQuizAttempts,
    getUserQuizAttempt,
    getFilteredQuizzes
  };
};