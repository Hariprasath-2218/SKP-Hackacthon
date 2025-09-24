import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Award, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Quiz, User, QuizAttempt } from '../types';

interface QuizTakingProps {
  quiz: Quiz;
  onBack: () => void;
  onSubmit: (answers: { [questionId: string]: string }, timeSpent: number) => Promise<QuizAttempt | null>;
  currentUser: User;
  existingAttempt?: QuizAttempt;
}

export const QuizTaking: React.FC<QuizTakingProps> = ({
  quiz,
  onBack,
  onSubmit,
  currentUser,
  existingAttempt
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: string]: string }>({});
  const [timeLeft, setTimeLeft] = useState(quiz.duration * 60); // Convert to seconds
  const [startTime] = useState(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(!!existingAttempt);
  const [quizAttempt, setQuizAttempt] = useState<QuizAttempt | null>(existingAttempt || null);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const allQuestionsAnswered = quiz.questions.every(q => answers[q.id]);

  useEffect(() => {
    if (existingAttempt) {
      setAnswers(existingAttempt.answers);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionId: string) => {
    if (showResults) return;
    
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionId
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (showResults) return;
    
    setIsSubmitting(true);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    try {
      const attempt = await onSubmit(answers, timeSpent);
      if (attempt) {
        setQuizAttempt(attempt);
        setShowResults(true);
      }
    } catch (error) {
      console.error('Failed to submit quiz:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getOptionIcon = (optionId: string, isCorrect: boolean) => {
    if (!showResults) return null;
    
    const selectedAnswer = answers[currentQuestion.id];
    const isSelected = selectedAnswer === optionId;
    
    if (isCorrect) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    } else if (isSelected && !isCorrect) {
      return <XCircle className="w-5 h-5 text-red-600" />;
    }
    
    return null;
  };

  const getOptionStyle = (optionId: string, isCorrect: boolean) => {
    if (!showResults) {
      const isSelected = answers[currentQuestion.id] === optionId;
      return isSelected 
        ? 'border-blue-500 bg-blue-50 text-blue-900'
        : 'border-gray-300 hover:border-gray-400';
    }
    
    const selectedAnswer = answers[currentQuestion.id];
    const isSelected = selectedAnswer === optionId;
    
    if (isCorrect) {
      return 'border-green-500 bg-green-50 text-green-900';
    } else if (isSelected && !isCorrect) {
      return 'border-red-500 bg-red-50 text-red-900';
    }
    
    return 'border-gray-300 bg-gray-50 text-gray-600';
  };

  if (showResults && quizAttempt) {
    const percentage = Math.round((quizAttempt.score / quizAttempt.totalPoints) * 100);
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to quizzes</span>
          </button>
        </div>

        {/* Results Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="text-center">
            <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
              percentage >= 80 ? 'bg-green-100' :
              percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              <Trophy className={`w-10 h-10 ${
                percentage >= 80 ? 'text-green-600' :
                percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`} />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h2>
            <p className="text-gray-600 mb-4">Here are your results for "{quiz.title}"</p>
            
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
                <div className="text-sm text-gray-500">Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{quizAttempt.score}</div>
                <div className="text-sm text-gray-500">Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{Math.floor(quizAttempt.timeSpent / 60)}m</div>
                <div className="text-sm text-gray-500">Time</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Review</h3>
          
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-gray-500">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
            
            <div className="flex space-x-2">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={isLastQuestion}
                className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">{currentQuestion.question}</h4>
            
            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((option) => (
                <div
                  key={option.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${getOptionStyle(option.id, option.isCorrect)}`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option.text}</span>
                    {getOptionIcon(option.id, option.isCorrect)}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h5 className="font-medium text-blue-900 mb-1">Explanation</h5>
                  <p className="text-blue-800 text-sm">{currentQuestion.explanation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to quizzes</span>
        </button>
      </div>

      {/* Quiz Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-orange-600">
              <Clock className="w-5 h-5" />
              <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
            </div>
            
            <div className="flex items-center space-x-1 text-blue-600">
              <Award className="w-5 h-5" />
              <span>{quiz.totalPoints} points</span>
            </div>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-gray-500">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
            currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {currentQuestion.difficulty} • {currentQuestion.points} pts
          </span>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-6">{currentQuestion.question}</h3>

        <div className="space-y-3 mb-8">
          {currentQuestion.options.map((option) => (
            <div
              key={option.id}
              onClick={() => handleAnswerSelect(option.id)}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${getOptionStyle(option.id, option.isCorrect)}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  answers[currentQuestion.id] === option.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {answers[currentQuestion.id] === option.id && (
                    <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                  )}
                </div>
                <span>{option.text}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="flex space-x-3">
            {!isLastQuestion ? (
              <button
                onClick={handleNext}
                disabled={!answers[currentQuestion.id]}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!allQuestionsAnswered || isSubmitting}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h4 className="font-medium text-gray-900 mb-3">Progress Summary</h4>
        <div className="grid grid-cols-5 gap-2">
          {quiz.questions.map((_, index) => (
            <div
              key={index}
              className={`h-8 rounded flex items-center justify-center text-sm font-medium cursor-pointer ${
                index === currentQuestionIndex
                  ? 'bg-blue-600 text-white'
                  : answers[quiz.questions[index].id]
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
              onClick={() => setCurrentQuestionIndex(index)}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};