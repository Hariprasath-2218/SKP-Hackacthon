import React from 'react';
import { Coins, Trophy, TrendingUp, Award } from 'lucide-react';

interface TokenRewardsProps {
  balance: number;
  totalEarned: number;
  reputation: number;
}

export const TokenRewards: React.FC<TokenRewardsProps> = ({
  balance,
  totalEarned,
  reputation
}) => {
  const getReputationLevel = (rep: number) => {
    if (rep >= 1000) return { level: 'Expert', color: 'purple', progress: 100 };
    if (rep >= 500) return { level: 'Advanced', color: 'blue', progress: ((rep - 500) / 500) * 100 };
    if (rep >= 100) return { level: 'Contributor', color: 'green', progress: ((rep - 100) / 400) * 100 };
    return { level: 'Beginner', color: 'gray', progress: (rep / 100) * 100 };
  };

  const repLevel = getReputationLevel(reputation);

  return (
    <div className="space-y-6">
      {/* Token Balance */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Token Balance</h3>
          <Coins className="w-6 h-6 text-yellow-600" />
        </div>
        
        <div className="text-3xl font-bold text-yellow-700 mb-2">{balance}</div>
        <p className="text-sm text-yellow-600">KNC Tokens</p>
        
        <div className="mt-4 pt-4 border-t border-yellow-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-yellow-700">Total Earned</span>
            <span className="font-medium text-yellow-800">{totalEarned}</span>
          </div>
        </div>
      </div>

      {/* Reputation */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Reputation</h3>
          <Trophy className="w-6 h-6 text-purple-600" />
        </div>
        
        <div className="text-3xl font-bold text-purple-700 mb-1">{reputation}</div>
        <div className={`text-sm font-medium mb-3 ${
          repLevel.color === 'purple' ? 'text-purple-600' :
          repLevel.color === 'blue' ? 'text-blue-600' :
          repLevel.color === 'green' ? 'text-green-600' :
          'text-gray-600'
        }`}>
          {repLevel.level}
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div
            className={`h-2 rounded-full ${
              repLevel.color === 'purple' ? 'bg-purple-600' :
              repLevel.color === 'blue' ? 'bg-blue-600' :
              repLevel.color === 'green' ? 'bg-green-600' :
              'bg-gray-600'
            }`}
            style={{ width: `${repLevel.progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500">Progress to next level</p>
      </div>

      {/* Earning Opportunities */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Earn More</h3>
          <TrendingUp className="w-6 h-6 text-green-600" />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-700">Ask quality question</span>
            </div>
            <span className="text-sm font-medium text-green-600">+10 tokens</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-700">Provide helpful answer</span>
            </div>
            <span className="text-sm font-medium text-blue-600">+15 tokens</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-gray-700">Get answer accepted</span>
            </div>
            <span className="text-sm font-medium text-purple-600">+25 tokens</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-gray-700">Receive likes</span>
            </div>
            <span className="text-sm font-medium text-orange-600">+2 tokens</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
        
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-bold text-blue-700">8.9</div>
            <div className="text-xs text-blue-600">Avg Quality Score</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-bold text-green-700">94%</div>
            <div className="text-xs text-green-600">Answer Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};