import { Question } from '../types';

class AiModerationService {
  async assessQuality(content: string): Promise<number> {
    // Simulate AI quality assessment
    await new Promise(resolve => setTimeout(resolve, 200));
    
    let score = 50; // Base score
    
    // Increase score for longer, more detailed content
    if (content.length > 100) score += 15;
    if (content.length > 300) score += 15;
    
    // Increase score for technical terms
    const technicalTerms = ['blockchain', 'smart contract', 'solidity', 'ethereum', 'defi', 'nft'];
    const foundTerms = technicalTerms.filter(term => 
      content.toLowerCase().includes(term)
    ).length;
    score += foundTerms * 5;
    
    // Increase score for proper formatting (question marks, code blocks, etc.)
    if (content.includes('?')) score += 5;
    if (content.includes('```') || content.includes('`')) score += 10;
    
    // Add some randomness
    score += Math.random() * 20 - 10;
    
    return Math.min(100, Math.max(0, Math.round(score)));
  }

  async detectSpam(content: string): Promise<boolean> {
    // Simulate AI spam detection
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const spamKeywords = ['buy now', 'click here', 'free money', 'guaranteed profit', 'scam', 'pump and dump'];
    const hasSpamKeywords = spamKeywords.some(keyword => 
      content.toLowerCase().includes(keyword)
    );
    
    // Very short content might be spam
    const tooShort = content.trim().length < 20;
    
    // All caps might be spam
    const allCaps = content.length > 10 && content === content.toUpperCase();
    
    return hasSpamKeywords || tooShort || allCaps;
  }

  async findDuplicate(title: string, existingQuestions: Question[]): Promise<string | undefined> {
    // Simulate AI duplicate detection
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const titleWords = title.toLowerCase().split(' ');
    
    for (const question of existingQuestions) {
      const questionWords = question.title.toLowerCase().split(' ');
      const commonWords = titleWords.filter(word => 
        word.length > 3 && questionWords.includes(word)
      );
      
      // If more than 70% of words are common, consider it a duplicate
      if (commonWords.length / titleWords.length > 0.7) {
        return question.id;
      }
    }
    
    return undefined;
  }
}

export const aiModerationService = new AiModerationService();