# KnowChain Backend API

Backend server for the KnowChain blockchain-powered knowledge sharing platform.

## Features

- RESTful API for questions, quizzes, and user management
- Token reward system
- Reputation scoring
- Quiz attempt tracking
- In-memory storage (easily replaceable with database)

## API Endpoints

### Users
- `POST /api/users` - Create or get user
- `GET /api/users/:address` - Get user by address
- `GET /api/users/:address/balance` - Get user token balance and reputation
- `POST /api/users/:address/reward` - Reward user with tokens

### Questions
- `GET /api/questions` - Get all questions (with filtering)
- `POST /api/questions` - Create new question
- `POST /api/questions/:id/answers` - Add answer to question
- `POST /api/questions/:id/like` - Like/unlike question

### Quizzes
- `GET /api/quizzes` - Get all quizzes (with filtering)
- `POST /api/quizzes` - Create new quiz
- `GET /api/quizzes/:id` - Get specific quiz
- `POST /api/quizzes/:id/attempts` - Submit quiz attempt
- `GET /api/users/:userId/quiz-attempts` - Get user's quiz attempts
- `GET /api/quizzes/:quizId/attempts/:userId` - Get specific quiz attempt

### Health
- `GET /api/health` - Health check endpoint

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

The server will run on `http://localhost:3001` by default.

## Data Storage

Currently uses in-memory storage for simplicity. In production, you should replace this with a proper database like PostgreSQL, MongoDB, or integrate with blockchain storage.

## Token Rewards

- Ask question: +10 tokens, +5 reputation
- Answer question: +15 tokens, +10 reputation
- Create quiz: +10% of total quiz points as tokens, +15 reputation
- Complete quiz: Variable tokens based on score (10-50), reputation based on percentage

## Quiz Scoring

Quizzes are automatically scored based on correct answers. Each question has a point value, and the total score is calculated by summing points for correct answers.

## Error Handling

The API includes comprehensive error handling and returns appropriate HTTP status codes with error messages.