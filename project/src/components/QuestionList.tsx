import React from 'react';
import { Clock, MessageSquare, ThumbsUp, Award, AlertTriangle } from 'lucide-react';
import { Question, User } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

interface QuestionListProps {
  questions: Question[];
  onQuestionClick: (question: Question) => void;
  onLike: (questionId: string) => void;
  currentUser: User | null;
}

export const QuestionList: React.FC<QuestionListProps> = ({
  questions,
  onQuestionClick,
  onLike,
  currentUser
}) => {
  return (
    <div className="space-y-4">
      {questions.length === 0 ? (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
          <p className="text-gray-500">Be the first to ask a question!</p>
        </div>
      ) : (
        questions.map((question) => (
          <div
            key={question.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onQuestionClick(question)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    question.category === 'blockchain' ? 'bg-blue-100 text-blue-700' :
                    question.category === 'defi' ? 'bg-green-100 text-green-700' :
                    question.category === 'ai' ? 'bg-purple-100 text-purple-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {question.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-gray-600">{question.aiQualityScore}</span>
                  </div>
                  {question.duplicateOf && (
                    <AlertTriangle className="w-4 h-4 text-orange-500" title="Possible duplicate" />
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                  {question.title}
                </h3>
                
                <p className="text-gray-600 mt-2 line-clamp-2">
                  {question.content}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-3">
                  {question.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {question.bounty > 0 && (
                <div className="ml-4 flex flex-col items-center bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-3">
                  <Award className="w-5 h-5 text-yellow-600 mb-1" />
                  <span className="text-sm font-bold text-yellow-700">{question.bounty}</span>
                  <span className="text-xs text-yellow-600">tokens</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <img
                    src={question.author.avatar}
                    alt={question.author.username}
                    className="w-6 h-6 rounded-full"
                  />
                  <span>{question.author.username}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatDistanceToNow(question.timestamp)}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>{question.answers.length}</span>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onLike(question.id);
                  }}
                  disabled={!currentUser}
                  className={`flex items-center space-x-1 px-2 py-1 rounded transition-colors ${
                    currentUser && question.likes.includes(currentUser.address)
                      ? 'text-red-600 bg-red-50'
                      : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                  } ${!currentUser ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{question.likes.length}</span>
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};