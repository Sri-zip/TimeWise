import React from 'react';
import { Clock, Star, Play } from 'lucide-react';
import { Activity } from '../types';
import { RecommendationEngine } from '../utils/recommendationEngine';

interface ActivityCardProps {
  activity: Activity;
  onStartActivity: (activity: Activity) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onStartActivity }) => {
  const recommendationEngine = RecommendationEngine.getInstance();
  
  const getDifficultyColor = (level: number) => {
    if (level <= 2) return 'text-green-600 bg-green-100';
    if (level <= 3) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getDifficultyText = (level: number) => {
    if (level <= 2) return 'Easy';
    if (level <= 3) return 'Medium';
    return 'Hard';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">
            {recommendationEngine.getActivityIcon(activity.category)}
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg">{activity.title}</h3>
            <p className="text-sm text-gray-500">{activity.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-gray-600">
            {activity.experiencePoints} XP
          </span>
        </div>
      </div>

      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
        {activity.description}
      </p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{activity.estimatedDuration}m</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficultyLevel)}`}>
            {getDifficultyText(activity.difficultyLevel)}
          </span>
        </div>
      </div>

      <button
        onClick={() => onStartActivity(activity)}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
      >
        <Play className="w-4 h-4" />
        <span>Start Activity</span>
      </button>
    </div>
  );
};