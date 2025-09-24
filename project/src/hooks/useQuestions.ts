import { useState, useEffect } from 'react';
import { Question, User, Category, Answer } from '../types';
import { aiModerationService } from '../services/aiModeration';
import { generateId } from '../utils/generateId';

const INITIAL_QUESTIONS: Question[] = [
  {
    id: '1',
    title: 'How to implement ERC-20 token with burning mechanism?',
    content: 'I want to create an ERC-20 token that allows holders to burn their tokens to reduce total supply. What are the best practices and security considerations?',
    author: {
      address: '0x1234567890123456789012345678901234567890',
      username: 'crypto_dev',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      joinDate: new Date('2024-01-15')
    },
    timestamp: new Date('2024-01-20T10:30:00'),
    category: 'blockchain',
    tags: ['solidity', 'erc20', 'smart-contracts'],
    likes: ['0xabc', '0xdef'],
    answers: [
      {
        id: 'a1',
        content: 'You can implement a burn function by reducing the total supply and the user balance. Make sure to emit a Transfer event to the zero address.',
        author: {
          address: '0x9876543210987654321098765432109876543210',
          username: 'solidity_expert',
          avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          joinDate: new Date('2023-12-01')
        },
        timestamp: new Date('2024-01-20T11:15:00'),
        likes: ['0xabc'],
        isAccepted: true,
        aiQualityScore: 92
      }
    ],
    bounty: 50,
    aiQualityScore: 88,
    isSpam: false
  },
  {
    id: '2',
    title: 'Best practices for DeFi security audits?',
    content: 'What are the key areas to focus on when conducting a security audit for a DeFi protocol? Any recommended tools or frameworks?',
    author: {
      address: '0x2468013579246801357924680135792468013579',
      username: 'defi_builder',
      avatar: 'https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      joinDate: new Date('2024-01-10')
    },
    timestamp: new Date('2024-01-21T14:20:00'),
    category: 'defi',
    tags: ['security', 'audit', 'smart-contracts'],
    likes: ['0x123'],
    answers: [],
    bounty: 75,
    aiQualityScore: 85,
    isSpam: false
  }
];

export const useQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    // Load questions from localStorage or use initial data
    const stored = localStorage.getItem('questions');
    if (stored) {
      try {
        const parsedQuestions = JSON.parse(stored).map((q: any) => ({
          ...q,
          timestamp: new Date(q.timestamp),
          author: {
            ...q.author,
            joinDate: new Date(q.author.joinDate)
          },
          answers: q.answers.map((a: any) => ({
            ...a,
            timestamp: new Date(a.timestamp),
            author: {
              ...a.author,
              joinDate: new Date(a.author.joinDate)
            }
          }))
        }));
        setQuestions(parsedQuestions);
      } catch (error) {
        setQuestions(INITIAL_QUESTIONS);
      }
    } else {
      setQuestions(INITIAL_QUESTIONS);
    }
  }, []);

  useEffect(() => {
    // Save to localStorage whenever questions change
    localStorage.setItem('questions', JSON.stringify(questions));
  }, [questions]);

  const addQuestion = async (questionData: Omit<Question, 'id' | 'timestamp' | 'likes' | 'answers'>) => {
    const newQuestion: Question = {
      ...questionData,
      id: generateId(),
      timestamp: new Date(),
      likes: [],
      answers: [],
      aiQualityScore: await aiModerationService.assessQuality(questionData.title + ' ' + questionData.content),
      isSpam: await aiModerationService.detectSpam(questionData.title + ' ' + questionData.content),
      duplicateOf: await aiModerationService.findDuplicate(questionData.title, questions)
    };

    setQuestions(prev => [newQuestion, ...prev]);
    return newQuestion;
  };

  const addAnswer = async (questionId: string, content: string, author: User) => {
    const newAnswer: Answer = {
      id: generateId(),
      content,
      author,
      timestamp: new Date(),
      likes: [],
      isAccepted: false,
      aiQualityScore: await aiModerationService.assessQuality(content)
    };

    setQuestions(prev => prev.map(q => 
      q.id === questionId 
        ? { ...q, answers: [...q.answers, newAnswer] }
        : q
    ));
  };

  const likeQuestion = (questionId: string, userAddress: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId
        ? {
            ...q,
            likes: q.likes.includes(userAddress)
              ? q.likes.filter(addr => addr !== userAddress)
              : [...q.likes, userAddress]
          }
        : q
    ));
  };

  const likeAnswer = (questionId: string, answerId: string, userAddress: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId
        ? {
            ...q,
            answers: q.answers.map(a =>
              a.id === answerId
                ? {
                    ...a,
                    likes: a.likes.includes(userAddress)
                      ? a.likes.filter(addr => addr !== userAddress)
                      : [...a.likes, userAddress]
                  }
                : a
            )
          }
        : q
    ));
  };

  const getFilteredQuestions = (searchTerm: string, category: Category | 'all') => {
    return questions.filter(q => {
      const matchesSearch = searchTerm === '' || 
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = category === 'all' || q.category === category;
      
      return matchesSearch && matchesCategory && !q.isSpam;
    });
  };

  return {
    questions,
    addQuestion,
    addAnswer,
    likeQuestion,
    likeAnswer,
    getFilteredQuestions
  };
};