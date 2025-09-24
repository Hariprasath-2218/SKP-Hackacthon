import { useState, useEffect } from 'react';

interface ReputationData {
  [address: string]: number;
}

export const useReputation = () => {
  const [reputationData, setReputationData] = useState<ReputationData>({});

  useEffect(() => {
    const stored = localStorage.getItem('reputation');
    if (stored) {
      try {
        setReputationData(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to load reputation data:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('reputation', JSON.stringify(reputationData));
  }, [reputationData]);

  const updateReputation = (address: string, points: number) => {
    setReputationData(prev => ({
      ...prev,
      [address]: (prev[address] || 0) + points
    }));
  };

  const getReputation = (address: string) => {
    return reputationData[address] || 0;
  };

  // Get user's own reputation (assuming first user in reputationData)
  const reputation = Object.values(reputationData)[0] || 0;

  return {
    reputation,
    updateReputation,
    getReputation,
    reputationData
  };
};