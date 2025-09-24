import React from 'react';
import { Clock, Users, Trophy, Award, BookOpen, Target } from 'lucide-react';
import { Quiz, User } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

interface QuizListProps {
  quizzes: Quiz[];
  onQuizClick: (quiz: Quiz) => void;
  currentUser: User | null;
  userAttempts: { [quizId: string]: boolean };
}

export const QuizList: React.FC<QuizListProps> = ({
  quizzes,
  onQuizClick,
  currentUser,
  userAttempts
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'blockchain': return 'bg-blue-100 text-blue-700';
      case 'defi': return 'bg-green-100 text-green-700';
      case 'ai': return 'bg-purple-100 text-purple-700';
      case 'web3': return 'bg-indigo-100 text-indigo-700';
      case 'nft': return 'bg-pink-100 text-pink-700';
      case 'security': return 'bg-red-100 text-red-700';
      case 'programming': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-4">
      {quizzes.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No quizzes found</h3>
          <p className="text-gray-500">Be the first to create a quiz!</p>
        </div>
      ) : (
        quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onQuizClick(quiz)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(quiz.category)}`}>
                    {quiz.category}
                  </span>
                  
                  {userAttempts[quiz.id] && (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Trophy className="w-3 h-3" />
                      <span>Completed</span>
                    </span>
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
                  {quiz.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {quiz.description}
                </p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Target className="w-4 h-4" />
                    <span>{quiz.questions.length} questions</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{quiz.duration} min</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span>{quiz.totalPoints} points</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{quiz.participants} participants</span>
                  </div>
                </div>
              </div>
              
              <div className="ml-6 text-center">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-4">
                  <Trophy className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-blue-700">{quiz.averageScore}%</div>
                  <div className="text-xs text-blue-600">Avg Score</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <div className="flex items-center space-x-2">
                <img
                  src={quiz.author.avatar}
                  alt={quiz.author.username}
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-600">{quiz.author.username}</span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-gray-500">{formatDistanceToNow(quiz.timestamp)}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuizClick(quiz);
                }}
                disabled={!currentUser}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !currentUser
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : userAttempts[quiz.id]
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {!currentUser ? 'Connect Wallet' : userAttempts[quiz.id] ? 'View Results' : 'Take Quiz'}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};