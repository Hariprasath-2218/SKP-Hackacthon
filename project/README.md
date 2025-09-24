# KnowChain - Blockchain-Powered Knowledge Sharing Platform

A decentralized Q&A and quiz platform that rewards users with tokens for sharing knowledge and participating in educational content.

## 🌟 Features

### Core Functionality
- **Decentralized Q&A System**: Ask questions, provide answers, and engage with the community
- **Interactive Quiz System**: Create and take quizzes to test knowledge
- **Token Rewards**: Earn tokens for quality contributions and quiz performance
- **Reputation System**: Build on-chain reputation through community engagement
- **AI Moderation**: Automated content quality assessment and spam detection

### Web3 Integration
- **Wallet Connection**: Connect with Web3 wallets for authentication
- **Token Economy**: Earn and spend tokens based on contributions
- **On-Chain Reputation**: Tamper-proof reputation scores
- **Smart Contract Rewards**: Automated token distribution

### User Experience
- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Real-time Updates**: Live token balance and reputation tracking
- **Category Filtering**: Organize content by blockchain, DeFi, AI, and more
- **Search Functionality**: Find relevant questions and quizzes quickly
- **Progress Tracking**: Monitor quiz performance and learning progress

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Modern web browser with Web3 support

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the server
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend API at `http://localhost:3001`.

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for styling and responsive design
- **Lucide React** for consistent iconography
- **Custom Hooks** for state management and Web3 integration

### Backend (Node.js + Express)
- **Express.js** RESTful API server
- **CORS** enabled for cross-origin requests
- **In-memory storage** (easily replaceable with database)
- **Comprehensive error handling** and validation

### Key Components
- **Question System**: Create, answer, and vote on questions
- **Quiz Engine**: Interactive quiz taking with real-time scoring
- **Token Economy**: Reward system with automatic payouts
- **User Profiles**: Comprehensive user statistics and achievements
- **AI Moderation**: Quality scoring and spam detection

## 📊 Token Economy

### Earning Tokens
- **Ask Quality Question**: +10 tokens, +5 reputation
- **Provide Helpful Answer**: +15 tokens, +10 reputation
- **Create Educational Quiz**: +10% of total quiz points
- **Complete Quiz**: 10-50 tokens based on performance
- **Receive Likes**: +2 tokens per like

### Reputation System
- **Beginner**: 0-99 points
- **Contributor**: 100-499 points
- **Advanced**: 500-999 points
- **Expert**: 1000+ points

## 🎯 Quiz System

### Quiz Features
- **Multiple Choice Questions**: 4 options per question
- **Difficulty Levels**: Easy, Medium, Hard
- **Time Limits**: Configurable quiz duration
- **Instant Feedback**: Explanations for correct answers
- **Performance Tracking**: Score history and statistics

### Quiz Creation
- **Rich Question Editor**: Add questions with explanations
- **Point System**: Assign points based on difficulty
- **Category Organization**: Organize by topic
- **Preview Mode**: Test quizzes before publishing

## 🔧 API Endpoints

### Users
- `POST /api/users` - Create or authenticate user
- `GET /api/users/:address` - Get user profile
- `GET /api/users/:address/balance` - Get token balance

### Questions
- `GET /api/questions` - List questions with filtering
- `POST /api/questions` - Create new question
- `POST /api/questions/:id/answers` - Add answer

### Quizzes
- `GET /api/quizzes` - List available quizzes
- `POST /api/quizzes` - Create new quiz
- `POST /api/quizzes/:id/attempts` - Submit quiz attempt

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb) - Trust and knowledge
- **Secondary**: Purple (#7c3aed) - Innovation and creativity
- **Success**: Green (#10b981) - Achievement and growth
- **Warning**: Orange (#f59e0b) - Attention and energy

### Typography
- **Headings**: Bold, clear hierarchy
- **Body Text**: Readable with proper line spacing
- **Code**: Monospace for technical content

### Components
- **Cards**: Clean borders with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Consistent styling with validation
- **Navigation**: Intuitive with active states

## 🔮 Future Enhancements

### Blockchain Integration
- **Smart Contracts**: Deploy actual token contracts
- **NFT Badges**: Achievement system with collectible badges
- **DAO Governance**: Community-driven platform decisions
- **Cross-Chain Support**: Multi-blockchain compatibility

### Advanced Features
- **Video Quizzes**: Multimedia learning content
- **Live Q&A Sessions**: Real-time community events
- **Mentorship System**: Connect learners with experts
- **Learning Paths**: Structured educational journeys

### Technical Improvements
- **Database Integration**: PostgreSQL or MongoDB
- **Caching Layer**: Redis for performance
- **Real-time Updates**: WebSocket integration
- **Mobile App**: React Native implementation

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details on how to:
- Report bugs and request features
- Submit pull requests
- Follow our coding standards
- Join our community discussions

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Blockchain Community**: For inspiration and technical guidance
- **Open Source Libraries**: React, Express, Tailwind CSS, and others
- **Design Inspiration**: Modern Web3 platforms and educational tools
- **Beta Testers**: Community members who provided valuable feedback

---

**Built with ❤️ for the decentralized future of education and knowledge sharing.**