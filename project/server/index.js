const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let users = [];
let questions = [];
let quizzes = [];
let quizAttempts = [];
let tokenBalances = {};
let reputationScores = {};

// Helper functions
const generateId = () => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

const calculateQuizScore = (quiz, answers) => {
  let score = 0;
  quiz.questions.forEach(question => {
    const selectedOptionId = answers[question.id];
    const selectedOption = question.options.find(opt => opt.id === selectedOptionId);
    if (selectedOption?.isCorrect) {
      score += question.points;
    }
  });
  return score;
};

// Routes

// User Management
app.post('/api/users', (req, res) => {
  try {
    const { address, username, avatar } = req.body;
    
    let user = users.find(u => u.address === address);
    if (!user) {
      user = {
        address,
        username,
        avatar,
        joinDate: new Date().toISOString()
      };
      users.push(user);
      
      // Initialize token balance and reputation
      tokenBalances[address] = 1000; // Starting balance
      reputationScores[address] = 0;
    }
    
    res.json({
      user,
      balance: tokenBalances[address] || 0,
      reputation: reputationScores[address] || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:address', (req, res) => {
  try {
    const { address } = req.params;
    const user = users.find(u => u.address === address);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      user,
      balance: tokenBalances[address] || 0,
      reputation: reputationScores[address] || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Questions
app.get('/api/questions', (req, res) => {
  try {
    const { category, search } = req.query;
    let filteredQuestions = [...questions];
    
    if (category && category !== 'all') {
      filteredQuestions = filteredQuestions.filter(q => q.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredQuestions = filteredQuestions.filter(q => 
        q.title.toLowerCase().includes(searchLower) ||
        q.content.toLowerCase().includes(searchLower) ||
        q.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    res.json(filteredQuestions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/questions', (req, res) => {
  try {
    const { title, content, category, tags, bounty, author } = req.body;
    
    const question = {
      id: generateId(),
      title,
      content,
      category,
      tags,
      bounty,
      author,
      timestamp: new Date().toISOString(),
      likes: [],
      answers: [],
      aiQualityScore: Math.floor(Math.random() * 30) + 70, // Mock AI score
      isSpam: false
    };
    
    questions.push(question);
    
    // Reward user for asking question
    tokenBalances[author.address] = (tokenBalances[author.address] || 0) + 10;
    reputationScores[author.address] = (reputationScores[author.address] || 0) + 5;
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/questions/:id/answers', (req, res) => {
  try {
    const { id } = req.params;
    const { content, author } = req.body;
    
    const questionIndex = questions.findIndex(q => q.id === id);
    if (questionIndex === -1) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    const answer = {
      id: generateId(),
      content,
      author,
      timestamp: new Date().toISOString(),
      likes: [],
      isAccepted: false,
      aiQualityScore: Math.floor(Math.random() * 30) + 70
    };
    
    questions[questionIndex].answers.push(answer);
    
    // Reward user for answering
    tokenBalances[author.address] = (tokenBalances[author.address] || 0) + 15;
    reputationScores[author.address] = (reputationScores[author.address] || 0) + 10;
    
    res.json(answer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/questions/:id/like', (req, res) => {
  try {
    const { id } = req.params;
    const { userAddress } = req.body;
    
    const questionIndex = questions.findIndex(q => q.id === id);
    if (questionIndex === -1) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    const question = questions[questionIndex];
    const likeIndex = question.likes.indexOf(userAddress);
    
    if (likeIndex === -1) {
      question.likes.push(userAddress);
    } else {
      question.likes.splice(likeIndex, 1);
    }
    
    res.json({ likes: question.likes.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Quizzes
app.get('/api/quizzes', (req, res) => {
  try {
    const { category, search } = req.query;
    let filteredQuizzes = [...quizzes];
    
    if (category && category !== 'all') {
      filteredQuizzes = filteredQuizzes.filter(q => q.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredQuizzes = filteredQuizzes.filter(q => 
        q.title.toLowerCase().includes(searchLower) ||
        q.description.toLowerCase().includes(searchLower)
      );
    }
    
    res.json(filteredQuizzes.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quizzes', (req, res) => {
  try {
    const { title, description, category, duration, questions: quizQuestions, author } = req.body;
    
    const totalPoints = quizQuestions.reduce((sum, q) => sum + q.points, 0);
    
    const quiz = {
      id: generateId(),
      title,
      description,
      category,
      duration,
      questions: quizQuestions,
      author,
      timestamp: new Date().toISOString(),
      totalPoints,
      participants: 0,
      averageScore: 0
    };
    
    quizzes.push(quiz);
    
    // Reward user for creating quiz
    const rewardAmount = Math.floor(totalPoints * 0.1);
    tokenBalances[author.address] = (tokenBalances[author.address] || 0) + rewardAmount;
    reputationScores[author.address] = (reputationScores[author.address] || 0) + 15;
    
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/quizzes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const quiz = quizzes.find(q => q.id === id);
    
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quizzes/:id/attempts', (req, res) => {
  try {
    const { id } = req.params;
    const { userId, answers, timeSpent } = req.body;
    
    const quiz = quizzes.find(q => q.id === id);
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    
    // Check if user already attempted this quiz
    const existingAttempt = quizAttempts.find(a => a.quizId === id && a.userId === userId);
    if (existingAttempt) {
      return res.status(400).json({ error: 'Quiz already attempted' });
    }
    
    const score = calculateQuizScore(quiz, answers);
    
    const attempt = {
      id: generateId(),
      quizId: id,
      userId,
      answers,
      score,
      totalPoints: quiz.totalPoints,
      completedAt: new Date().toISOString(),
      timeSpent
    };
    
    quizAttempts.push(attempt);
    
    // Update quiz statistics
    const quizIndex = quizzes.findIndex(q => q.id === id);
    const allQuizAttempts = quizAttempts.filter(a => a.quizId === id);
    const uniqueParticipants = new Set(allQuizAttempts.map(a => a.userId)).size;
    const averageScore = allQuizAttempts.reduce((sum, a) => sum + (a.score / a.totalPoints) * 100, 0) / allQuizAttempts.length;
    
    quizzes[quizIndex].participants = uniqueParticipants;
    quizzes[quizIndex].averageScore = Math.round(averageScore);
    
    // Reward user based on performance
    const percentage = (score / quiz.totalPoints) * 100;
    let rewardAmount = 0;
    
    if (percentage >= 90) rewardAmount = 50;
    else if (percentage >= 80) rewardAmount = 40;
    else if (percentage >= 70) rewardAmount = 30;
    else if (percentage >= 60) rewardAmount = 20;
    else rewardAmount = 10; // Participation reward
    
    tokenBalances[userId] = (tokenBalances[userId] || 0) + rewardAmount;
    reputationScores[userId] = (reputationScores[userId] || 0) + Math.floor(percentage / 10);
    
    res.json(attempt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId/quiz-attempts', (req, res) => {
  try {
    const { userId } = req.params;
    const userAttempts = quizAttempts.filter(a => a.userId === userId);
    res.json(userAttempts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/quizzes/:quizId/attempts/:userId', (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const attempt = quizAttempts.find(a => a.quizId === quizId && a.userId === userId);
    
    if (!attempt) {
      return res.status(404).json({ error: 'Attempt not found' });
    }
    
    res.json(attempt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Token and Reputation
app.get('/api/users/:address/balance', (req, res) => {
  try {
    const { address } = req.params;
    res.json({
      balance: tokenBalances[address] || 0,
      reputation: reputationScores[address] || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/:address/reward', (req, res) => {
  try {
    const { address } = req.params;
    const { amount, reason } = req.body;
    
    tokenBalances[address] = (tokenBalances[address] || 0) + amount;
    
    res.json({
      balance: tokenBalances[address],
      message: `Rewarded ${amount} tokens for ${reason}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;