const API_BASE_URL = 'http://localhost:3001/api';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Users
  async createOrGetUser(userData: { address: string; username: string; avatar: string }) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getUserByAddress(address: string) {
    return this.request(`/users/${address}`);
  }

  async getUserBalance(address: string) {
    return this.request(`/users/${address}/balance`);
  }

  async rewardUser(address: string, amount: number, reason: string) {
    return this.request(`/users/${address}/reward`, {
      method: 'POST',
      body: JSON.stringify({ amount, reason }),
    });
  }

  // Questions
  async getQuestions(category?: string, search?: string) {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    
    const query = params.toString();
    return this.request(`/questions${query ? `?${query}` : ''}`);
  }

  async createQuestion(questionData: any) {
    return this.request('/questions', {
      method: 'POST',
      body: JSON.stringify(questionData),
    });
  }

  async addAnswer(questionId: string, answerData: { content: string; author: any }) {
    return this.request(`/questions/${questionId}/answers`, {
      method: 'POST',
      body: JSON.stringify(answerData),
    });
  }

  async likeQuestion(questionId: string, userAddress: string) {
    return this.request(`/questions/${questionId}/like`, {
      method: 'POST',
      body: JSON.stringify({ userAddress }),
    });
  }

  // Quizzes
  async getQuizzes(category?: string, search?: string) {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    
    const query = params.toString();
    return this.request(`/quizzes${query ? `?${query}` : ''}`);
  }

  async createQuiz(quizData: any) {
    return this.request('/quizzes', {
      method: 'POST',
      body: JSON.stringify(quizData),
    });
  }

  async getQuiz(quizId: string) {
    return this.request(`/quizzes/${quizId}`);
  }

  async submitQuizAttempt(quizId: string, attemptData: { userId: string; answers: any; timeSpent: number }) {
    return this.request(`/quizzes/${quizId}/attempts`, {
      method: 'POST',
      body: JSON.stringify(attemptData),
    });
  }

  async getUserQuizAttempts(userId: string) {
    return this.request(`/users/${userId}/quiz-attempts`);
  }

  async getQuizAttempt(quizId: string, userId: string) {
    return this.request(`/quizzes/${quizId}/attempts/${userId}`);
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiService = new ApiService();