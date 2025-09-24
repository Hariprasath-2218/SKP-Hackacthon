import React from 'react';
import { Wallet, Coins, Trophy, Menu, Home, MessageSquare, User, Plus } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType | null;
  isConnected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
  onNavigate: (view: 'home' | 'ask' | 'profile' | 'quizzes' | 'create-quiz') => void;
  currentView: string;
  balance: number;
  reputation: number;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  isConnected,
  onConnect,
  onDisconnect,
  onNavigate,
  currentView,
  balance,
  reputation
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  KnowChain
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === 'home'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>
            <button
              onClick={() => onNavigate('quizzes')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === 'quizzes'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Quizzes</span>
            </button>
            <button
              onClick={() => onNavigate('ask')}
              disabled={!isConnected}
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                !isConnected
                  ? 'text-gray-400 cursor-not-allowed'
                  : currentView === 'ask'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Question</span>
            </button>
            <button
              onClick={() => onNavigate('create-quiz')}
              disabled={!isConnected}
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                !isConnected
                  ? 'text-gray-400 cursor-not-allowed'
                  : currentView === 'create-quiz'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Create Quiz</span>
            </button>
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {isConnected && user ? (
              <>
                {/* Token Balance */}
                <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-100 to-orange-100 px-3 py-1 rounded-full">
                  <Coins className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-700">{balance}</span>
                </div>

                {/* Reputation */}
                <div className="flex items-center space-x-1 bg-gradient-to-r from-purple-100 to-blue-100 px-3 py-1 rounded-full">
                  <Trophy className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700">{reputation}</span>
                </div>

                {/* User Profile */}
                <button
                  onClick={() => onNavigate('profile')}
                  className="flex items-center space-x-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium text-gray-700">{user.username}</span>
                </button>

                <button
                  onClick={onDisconnect}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={onConnect}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                <Wallet className="w-4 h-4" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};