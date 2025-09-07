import React, { useState } from 'react';
import { Smile, Battery, Clock, Volume2, Users } from 'lucide-react';
import { UserAssessment as UserAssessmentType, NoiseLevel, SocialContext } from '../types';

interface UserAssessmentProps {
  onAssessmentComplete: (assessment: UserAssessmentType) => void;
}

export const UserAssessment: React.FC<UserAssessmentProps> = ({ onAssessmentComplete }) => {
  const [mood, setMood] = useState(3);
  const [energyLevel, setEnergyLevel] = useState(3);
  const [availableTime, setAvailableTime] = useState(15);
  const [noiseLevel, setNoiseLevel] = useState<NoiseLevel>('moderate');
  const [socialContext, setSocialContext] = useState<SocialContext>('alone');

  const handleSubmit = () => {
    const assessment: UserAssessmentType = {
      mood,
      energyLevel,
      availableTime,
      noiseLevel,
      socialContext
    };
    onAssessmentComplete(assessment);
  };

  const moodEmojis = ['😔', '😐', '🙂', '😊', '😄'];
  const energyEmojis = ['🪫', '🔋', '🔋', '🔋', '🔋'];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">How are you feeling right now?</h2>
      
      <div className="space-y-6">
        {/* Mood Slider */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-700">Mood</label>
            <span className="text-2xl">{moodEmojis[mood - 1]}</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={mood}
            onChange={(e) => setMood(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        {/* Energy Level Slider */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-700">Energy Level</label>
            <span className="text-2xl">{energyEmojis[energyLevel - 1]}</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Tired</span>
            <span>Energetic</span>
          </div>
        </div>

        {/* Available Time */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            How much time do you have?
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[5, 10, 15, 30, 45, 60].map((time) => (
              <button
                key={time}
                onClick={() => setAvailableTime(time)}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  availableTime === time
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {time}m
              </button>
            ))}
          </div>
        </div>

        {/* Noise Level */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Noise Level
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['quiet', 'moderate', 'noisy', 'very_noisy'] as NoiseLevel[]).map((level) => (
              <button
                key={level}
                onClick={() => setNoiseLevel(level)}
                className={`p-3 rounded-lg border-2 transition-colors capitalize ${
                  noiseLevel === level
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {level.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Social Context */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Social Context
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['alone', 'with_others', 'professional'] as SocialContext[]).map((context) => (
              <button
                key={context}
                onClick={() => setSocialContext(context)}
                className={`p-3 rounded-lg border-2 transition-colors capitalize ${
                  socialContext === context
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {context.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Get My Recommendations
        </button>
      </div>
    </div>
  );
};