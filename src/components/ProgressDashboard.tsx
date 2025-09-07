import React from 'react';
import { Trophy, Target, Flame, Clock, TrendingUp } from 'lucide-react';
import { UserProgress } from '../types';

interface ProgressDashboardProps {
  userProgress: UserProgress[];
  totalSessions: number;
  totalTime: number;
  currentStreak: number;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  userProgress,
  totalSessions,
  totalTime,
  currentStreak
}) => {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getProgressPercentage = (xp: number, level: number) => {
    const xpForNextLevel = level * 100; // Simple formula: level * 100 XP needed
    const xpForCurrentLevel = (level - 1) * 100;
    const progressInLevel = xp - xpForCurrentLevel;
    const xpNeededForLevel = xpForNextLevel - xpForCurrentLevel;
    return Math.min((progressInLevel / xpNeededForLevel) * 100, 100);
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl mb-2">🎯</div>
          <div className="text-2xl font-bold text-gray-800">{totalSessions}</div>
          <div className="text-sm text-gray-500">Sessions</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl mb-2">⏱️</div>
          <div className="text-2xl font-bold text-gray-800">{formatTime(totalTime)}</div>
          <div className="text-sm text-gray-500">Total Time</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl mb-2">🔥</div>
          <div className="text-2xl font-bold text-gray-800">{currentStreak}</div>
          <div className="text-sm text-gray-500">Day Streak</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl mb-2">📈</div>
          <div className="text-2xl font-bold text-gray-800">
            {userProgress.reduce((sum, p) => sum + p.level, 0)}
          </div>
          <div className="text-sm text-gray-500">Total Levels</div>
        </div>
      </div>

      {/* Skill Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Skill Progress</h2>
        
        {userProgress.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🌱</div>
            <p className="text-gray-500">Start completing activities to see your progress!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {userProgress.map((progress) => (
              <div key={progress.skillCategory} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-800">{progress.skillCategory}</h3>
                    <p className="text-sm text-gray-500">
                      Level {progress.level} • {progress.experiencePoints} XP
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">
                      {progress.completedActivities} activities
                    </div>
                    <div className="text-sm text-gray-500">
                      {progress.streakDays} day streak
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${getProgressPercentage(progress.experiencePoints, progress.level)}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{progress.experiencePoints} XP</span>
                  <span>{progress.level * 100} XP</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Achievements</h2>
        
        <div className="space-y-3">
          {currentStreak >= 7 && (
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl">🏆</div>
              <div>
                <p className="font-medium text-gray-800">Week Warrior</p>
                <p className="text-sm text-gray-600">Maintained a 7-day streak!</p>
              </div>
            </div>
          )}
          
          {totalSessions >= 10 && (
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">🎯</div>
              <div>
                <p className="font-medium text-gray-800">Getting Started</p>
                <p className="text-sm text-gray-600">Completed 10 activities!</p>
              </div>
            </div>
          )}
          
          {totalTime >= 60 && (
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="text-2xl">⏰</div>
              <div>
                <p className="font-medium text-gray-800">Time Master</p>
                <p className="text-sm text-gray-600">Spent over 1 hour being productive!</p>
              </div>
            </div>
          )}
          
          {userProgress.some(p => p.level >= 3) && (
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl">📚</div>
              <div>
                <p className="font-medium text-gray-800">Skill Builder</p>
                <p className="text-sm text-gray-600">Reached level 3 in a skill!</p>
              </div>
            </div>
          )}
        </div>
        
        {currentStreak < 7 && totalSessions < 10 && totalTime < 60 && !userProgress.some(p => p.level >= 3) && (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🏅</div>
            <p className="text-gray-500">Complete more activities to unlock achievements!</p>
          </div>
        )}
      </div>
    </div>
  );
};