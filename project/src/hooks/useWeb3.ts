import { useState, useEffect } from 'react';
import { User } from '../types';

export const useWeb3 = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // Simulate wallet connection
  const connectWallet = async () => {
    try {
      // Simulate wallet connection delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser: User = {
        address: '0x' + Math.random().toString(16).substr(2, 40),
        username: `user_${Math.random().toString(36).substr(2, 8)}`,
        avatar: `https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop`,
        joinDate: new Date()
      };
      
      setUser(mockUser);
      setIsConnected(true);
      
      // Store in localStorage to persist session
      localStorage.setItem('web3User', JSON.stringify(mockUser));
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const disconnectWallet = () => {
    setUser(null);
    setIsConnected(false);
    localStorage.removeItem('web3User');
  };

  useEffect(() => {
    // Check for existing connection
    const stored = localStorage.getItem('web3User');
    if (stored) {
      try {
        const userData = JSON.parse(stored);
        setUser(userData);
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to restore user session:', error);
      }
    }
  }, []);

  return {
    user,
    isConnected,
    connectWallet,
    disconnectWallet
  };
};