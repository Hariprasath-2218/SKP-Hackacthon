import React from 'react';
import { Trophy, Coins, MessageSquare, Calendar, Award, TrendingUp, BookOpen, Target } from 'lucide-react';
import { User, Question, QuizAttempt, Quiz } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

interface UserProfileProps {
  user: User;
  questions: Question[];
  totalAnswers: number;
  quizAttempts: QuizAttempt[];
  createdQuizzes: Quiz[];
  reputation: number;
  totalEarned: number;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  user,
  questions,
  totalAnswers,
  quizAttempts,
  createdQuizzes,
  reputation,
  totalEarned
}) => {
  const getReputationBadge = (rep: number) => {
    if (rep >= 1000) return { label: 'Expert', color: 'purple' };
    if (rep >= 500) return { label: 'Advanced', color: 'blue' };
    if (rep >= 100) return { label: 'Contributor', color: 'green' };
    return { label: 'Beginner', color: 'gray' };
  };

  const badge = getReputationBadge(reputation);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white mb-8">
        <div className="flex items-center space-x-6">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-24 h-24 rounded-full border-4 border-white/20"
          />
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Zygarde</h1>
            <div className="flex items-center space-x-4 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                badge.color === 'purple' ? 'bg-purple-200 text-purple-800' :
                badge.color === 'blue' ? 'bg-blue-200 text-blue-800' :
                badge.color === 'green' ? 'bg-green-200 text-green-800' :
                'bg-gray-200 text-gray-800'
              }`}>
                {badge.label}
              </span>
              
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm opacity-90">
                  Joined {formatDistanceToNow(user.joinDate)}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{reputation}</div>
                <div className="text-sm opacity-90">Reputation</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{totalEarned}</div>
                <div className="text-sm opacity-90">Tokens Earned</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{questions.length}</div>
                <div className="text-sm opacity-90">Questions</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{quizAttempts.length}</div>
                <div className="text-sm opacity-90">Quizzes Taken</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Reputation Score</h3>
            <Trophy className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-3xl font-bold text-purple-600 mb-2">{reputation}</div>
          <p className="text-gray-600 text-sm">
            Earned through quality contributions and community engagement
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Token Balance</h3>
            <Coins className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="text-3xl font-bold text-yellow-600 mb-2">{totalEarned}</div>
          <p className="text-gray-600 text-sm">
            Rewards for helping the community with valuable knowledge
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Impact Score</h3>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-3xl font-bold text-green-600 mb-2">
            {questions.reduce((acc, q) => acc + q.likes.length + q.answers.length, 0)}
          </div>
          <p className="text-gray-600 text-sm">
            Total likes and engagement across all your contributions
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Quiz Performance</h3>
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {quizAttempts.length > 0 ? Math.round(quizAttempts.reduce((sum, a) => sum + (a.score / a.totalPoints) * 100, 0) / quizAttempts.length) : 0}%
          </div>
          <p className="text-gray-600 text-sm">
            Total likes and engagement across all your contributions
          </p>
        </div>
      </div>

      {/* Recent Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Quiz Attempts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Recent Quiz Attempts ({quizAttempts.length})</span>
          </h3>

          {quizAttempts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Target className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No quizzes taken yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {quizAttempts.slice(0, 3).map((attempt) => (
                <div key={attempt.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 text-sm">Quiz #{attempt.quizId.slice(0, 8)}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      (attempt.score / attempt.totalPoints) * 100 >= 80 
                        ? 'bg-green-100 text-green-700'
                        : (attempt.score / attempt.totalPoints) * 100 >= 60
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {Math.round((attempt.score / attempt.totalPoints) * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{attempt.score}/{attempt.totalPoints} points</span>
                    <span>{formatDistanceToNow(attempt.completedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Created Quizzes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Created Quizzes ({createdQuizzes.length})</span>
          </h3>

          {createdQuizzes.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No quizzes created yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {createdQuizzes.slice(0, 3).map((quiz) => (
                <div key={quiz.id} className="border border-gray-200 rounded-lg p-3">
                  <h4 className="font-medium text-gray-900 text-sm line-clamp-1 mb-2">{quiz.title}</h4>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{quiz.participants} participants</span>
                    <span>{quiz.averageScore}% avg score</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <MessageSquare className="w-5 h-5" />
          <span>Your Questions ({questions.length})</span>
        </h3>

        {questions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>You haven't asked any questions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {questions.slice(0, 5).map((question) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900 line-clamp-1">{question.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    question.category === 'blockchain' ? 'bg-blue-100 text-blue-700' :
                    question.category === 'defi' ? 'bg-green-100 text-green-700' :
                    question.category === 'ai' ? 'bg-purple-100 text-purple-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {question.category}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                  {question.content}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span>{formatDistanceToNow(question.timestamp)}</span>
                    <div className="flex items-center space-x-1">
                      <Award className="w-3 h-3 text-yellow-500" />
                      <span>{question.aiQualityScore}/100</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span>{question.likes.length} likes</span>
                    <span>{question.answers.length} answers</span>
                  </div>
                </div>
              </div>
            ))}
            
            {questions.length > 5 && (
              <p className="text-center text-gray-500 text-sm">
                ... and {questions.length - 5} more questions
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};