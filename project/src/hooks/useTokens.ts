import { useState, useEffect } from 'react';

export const useTokens = () => {
  const [balance, setBalance] = useState(1000); // Initial balance
  const [totalEarned, setTotalEarned] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('tokenData');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setBalance(data.balance || 1000);
        setTotalEarned(data.totalEarned || 0);
      } catch (error) {
        console.error('Failed to load token data:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tokenData', JSON.stringify({ balance, totalEarned }));
  }, [balance, totalEarned]);

  const rewardUser = async (userAddress: string, amount: number) => {
    // Simulate blockchain transaction delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setBalance(prev => prev + amount);
    setTotalEarned(prev => prev + amount);
    
    // Show reward notification (could trigger a toast here)
    console.log(`Rewarded ${amount} tokens to ${userAddress}`);
  };

  const spendTokens = (amount: number) => {
    if (balance >= amount) {
      setBalance(prev => prev - amount);
      return true;
    }
    return false;
  };

  return {
    balance,
    totalEarned,
    rewardUser,
    spendTokens
  };
};