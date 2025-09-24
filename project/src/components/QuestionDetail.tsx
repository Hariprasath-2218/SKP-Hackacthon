import React, { useState } from 'react';
import { ArrowLeft, Clock, ThumbsUp, Award, MessageSquare, Check } from 'lucide-react';
import { Question, User } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

interface QuestionDetailProps {
  question: Question;
  onBack: () => void;
  onAnswerSubmit: (questionId: string, content: string) => void;
  onLikeQuestion: (questionId: string) => void;
  onLikeAnswer: (questionId: string, answerId: string) => void;
  currentUser: User | null;
}

export const QuestionDetail: React.FC<QuestionDetailProps> = ({
  question,
  onBack,
  onAnswerSubmit,
  onLikeQuestion,
  onLikeAnswer,
  currentUser
}) => {
  const [answerContent, setAnswerContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerContent.trim() || !currentUser) return;

    setIsSubmitting(true);
    await onAnswerSubmit(question.id, answerContent);
    setAnswerContent('');
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to questions</span>
        </button>
      </div>

      {/* Question */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-3">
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
                <span className="text-sm text-gray-600">Quality: {question.aiQualityScore}/100</span>
              </div>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {question.title}
            </h1>
            
            <div className="prose max-w-none mb-4">
              <p className="text-gray-700 leading-relaxed">
                {question.content}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {question.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          
          {question.bounty > 0 && (
            <div className="ml-6 flex flex-col items-center bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-4">
              <Award className="w-6 h-6 text-yellow-600 mb-2" />
              <span className="text-lg font-bold text-yellow-700">{question.bounty}</span>
              <span className="text-sm text-yellow-600">tokens</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <img
                src={question.author.avatar}
                alt={question.author.username}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900">{question.author.username}</p>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatDistanceToNow(question.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onLikeQuestion(question.id)}
            disabled={!currentUser}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              currentUser && question.likes.includes(currentUser.address)
                ? 'text-red-600 bg-red-50'
                : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
            } ${!currentUser ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{question.likes.length} likes</span>
          </button>
        </div>
      </div>

      {/* Answers */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <MessageSquare className="w-5 h-5" />
          <span>{question.answers.length} Answers</span>
        </h2>

        <div className="space-y-4">
          {question.answers.map((answer) => (
            <div
              key={answer.id}
              className={`bg-white rounded-lg shadow-sm border p-6 ${
                answer.isAccepted ? 'border-green-200 bg-green-50' : 'border-gray-200'
              }`}
            >
              {answer.isAccepted && (
                <div className="flex items-center space-x-2 mb-3 text-green-700">
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Accepted Answer</span>
                </div>
              )}
              
              <div className="prose max-w-none mb-4">
                <p className="text-gray-700 leading-relaxed">
                  {answer.content}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <img
                      src={answer.author.avatar}
                      alt={answer.author.username}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="font-medium text-gray-900">{answer.author.username}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{formatDistanceToNow(answer.timestamp)}</span>
                  </div>

                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Award className="w-3 h-3 text-yellow-500" />
                    <span>Quality: {answer.aiQualityScore}/100</span>
                  </div>
                </div>

                <button
                  onClick={() => onLikeAnswer(question.id, answer.id)}
                  disabled={!currentUser}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
                    currentUser && answer.likes.includes(currentUser.address)
                      ? 'text-red-600 bg-red-50'
                      : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                  } ${!currentUser ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{answer.likes.length}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Answer Form */}
      {currentUser ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Answer</h3>
          
          <form onSubmit={handleAnswerSubmit}>
            <textarea
              value={answerContent}
              onChange={(e) => setAnswerContent(e.target.value)}
              placeholder="Share your knowledge... (15 tokens reward for quality answers)"
              className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            
            <div className="flex justify-end mt-4">
              <button
                type="submit"
                disabled={!answerContent.trim() || isSubmitting}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Answer'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-6 text-center">
          <p className="text-gray-600">Connect your wallet to submit an answer and earn tokens.</p>
        </div>
      )}
    </div>
  );
};