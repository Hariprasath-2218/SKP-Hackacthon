import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { QuestionList } from './components/QuestionList';
import { QuestionDetail } from './components/QuestionDetail';
import { AskQuestion } from './components/AskQuestion';
import { QuizList } from './components/QuizList';
import { QuizTaking } from './components/QuizTaking';
import { CreateQuiz } from './components/CreateQuiz';
import { UserProfile } from './components/UserProfile';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { TokenRewards } from './components/TokenRewards';
import { useWeb3 } from './hooks/useWeb3';
import { useQuestions } from './hooks/useQuestions';
import { useQuizzes } from './hooks/useQuizzes';
import { useTokens } from './hooks/useTokens';
import { useReputation } from './hooks/useReputation';
import { Question, Quiz, User, Category } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'ask' | 'profile' | 'question' | 'quizzes' | 'quiz' | 'create-quiz'>('home');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const { user, connectWallet, disconnectWallet, isConnected } = useWeb3();
  const { questions, addQuestion, addAnswer, likeQuestion, likeAnswer, getFilteredQuestions } = useQuestions();
  const { quizzes, submitQuizAttempt, getUserQuizAttempt, getQuizAttempts, createQuiz, getFilteredQuizzes } = useQuizzes();
  const { balance, rewardUser, totalEarned } = useTokens();
  const { reputation, updateReputation } = useReputation();

  const filteredQuestions = getFilteredQuestions(searchTerm, selectedCategory);
  const filteredQuizzes = getFilteredQuizzes(searchTerm, selectedCategory);
  const userQuizAttempts = user ? getQuizAttempts(user.address) : [];
  const userAttemptMap = userQuizAttempts.reduce((acc, attempt) => {
    acc[attempt.quizId] = true;
    return acc;
  }, {} as { [quizId: string]: boolean });

  const handleQuestionSubmit = async (questionData: Omit<Question, 'id' | 'author' | 'timestamp' | 'likes' | 'answers'>) => {
    if (!user) return;

    const newQuestion = await addQuestion({
      ...questionData,
      author: user,
    });

    // Reward user for asking a quality question
    await rewardUser(user.address, 10);
    updateReputation(user.address, 5);
    
    setCurrentView('home');
  };

  const handleQuizSubmit = async (quizData: Omit<Quiz, 'id' | 'timestamp' | 'participants' | 'averageScore'>) => {
    if (!user) return;

    const newQuiz = await createQuiz({
      ...quizData,
      author: user,
    });

    // Reward user for creating a quality quiz
    const rewardAmount = Math.floor(quizData.questions.reduce((sum, q) => sum + q.points, 0) * 0.1);
    await rewardUser(user.address, rewardAmount);
    updateReputation(user.address, 15);
    
    setCurrentView('quizzes');
  };

  const handleQuizAttemptSubmit = async (answers: { [questionId: string]: string }, timeSpent: number) => {
    if (!user || !selectedQuiz) return null;

    const attempt = await submitQuizAttempt(selectedQuiz.id, user.address, answers, timeSpent);
    
    if (attempt) {
      // Reward user based on performance
      const percentage = (attempt.score / attempt.totalPoints) * 100;
      let rewardAmount = 0;
      
      if (percentage >= 90) rewardAmount = 50;
      else if (percentage >= 80) rewardAmount = 40;
      else if (percentage >= 70) rewardAmount = 30;
      else if (percentage >= 60) rewardAmount = 20;
      else rewardAmount = 10; // Participation reward
      
      await rewardUser(user.address, rewardAmount);
      updateReputation(user.address, Math.floor(percentage / 10));
    }
    
    return attempt;
  };

  const handleAnswerSubmit = async (questionId: string, content: string) => {
    if (!user || !selectedQuestion) return;

    await addAnswer(questionId, content, user);
    
    // Reward user for providing an answer
    await rewardUser(user.address, 15);
    updateReputation(user.address, 10);
    
    // Refresh question data
    const updatedQuestions = questions.find(q => q.id === questionId);
    if (updatedQuestions) {
      setSelectedQuestion(updatedQuestions);
    }
  };

  const handleQuestionClick = (question: Question) => {
    setSelectedQuestion(question);
    setCurrentView('question');
  };

  const handleQuizClick = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentView('quiz');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedQuestion(null);
    setSelectedQuiz(null);
  };

  const handleBackToQuizzes = () => {
    setCurrentView('quizzes');
    setSelectedQuiz(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header
        user={user}
        isConnected={isConnected}
        onConnect={connectWallet}
        onDisconnect={disconnectWallet}
        onNavigate={setCurrentView}
        currentView={currentView}
        balance={balance}
        reputation={reputation}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Decentralized Knowledge Hub
              </h1>
              <p className="text-gray-600">
                Earn tokens by sharing knowledge. Build reputation on-chain. Shape the future of learning.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <SearchBar value={searchTerm} onChange={setSearchTerm} />
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />
                <QuestionList
                  questions={filteredQuestions}
                  onQuestionClick={handleQuestionClick}
                  onLike={(id) => likeQuestion(id, user?.address || '')}
                  currentUser={user}
                />
              </div>

              <div className="lg:col-span-1">
                <TokenRewards
                  balance={balance}
                  totalEarned={totalEarned}
                  reputation={reputation}
                />
              </div>
            </div>
          </>
        )}

        {currentView === 'quizzes' && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Knowledge Quizzes
              </h1>
              <p className="text-gray-600">
                Test your knowledge, earn tokens, and compete with the community.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <SearchBar value={searchTerm} onChange={setSearchTerm} />
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />
                <QuizList
                  quizzes={filteredQuizzes}
                  onQuizClick={handleQuizClick}
                  currentUser={user}
                  userAttempts={userAttemptMap}
                />
              </div>

              <div className="lg:col-span-1">
                <TokenRewards
                  balance={balance}
                  totalEarned={totalEarned}
                  reputation={reputation}
                />
              </div>
            </div>
          </>
        )}

        {currentView === 'quiz' && selectedQuiz && (
          <QuizTaking
            quiz={selectedQuiz}
            onBack={handleBackToQuizzes}
            onSubmit={handleQuizAttemptSubmit}
            currentUser={user!}
            existingAttempt={user ? getUserQuizAttempt(selectedQuiz.id, user.address) : undefined}
          />
        )}

        {currentView === 'create-quiz' && (
          <CreateQuiz
            onSubmit={handleQuizSubmit}
            onCancel={handleBackToHome}
          />
        )}

        {currentView === 'ask' && (
          <AskQuestion
            onSubmit={handleQuestionSubmit}
            onCancel={handleBackToHome}
          />
        )}

        {currentView === 'question' && selectedQuestion && (
          <QuestionDetail
            question={selectedQuestion}
            onBack={handleBackToHome}
            onAnswerSubmit={handleAnswerSubmit}
            onLikeQuestion={(id) => likeQuestion(id, user?.address || '')}
            onLikeAnswer={(questionId, answerId) => likeAnswer(questionId, answerId, user?.address || '')}
            currentUser={user}
          />
        )}

        {currentView === 'profile' && user && (
          <UserProfile
            user={user}
            questions={questions.filter(q => q.author.address === user.address)}
            totalAnswers={questions.reduce((acc, q) => acc + q.answers.filter(a => a.author.address === user.address).length, 0)}
            quizAttempts={userQuizAttempts}
            createdQuizzes={quizzes.filter(q => q.author.address === user.address)}
            reputation={reputation}
            totalEarned={totalEarned}
          />
        )}
      </main>
    </div>
  );
}

export default App;