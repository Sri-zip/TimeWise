import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Volume2, Users, Settings, HelpCircle, RotateCcw } from 'lucide-react';
import { ContextData, EnvironmentType, NoiseLevel, SocialContext } from '../types';
import { ContextDetectionService } from '../utils/contextDetection';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children }) => (
  <div className="group relative inline-block">
    {children}
    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute z-10 p-2 text-xs text-white bg-gray-800 rounded shadow-lg -top-2 left-full ml-2 w-48">
      {content}
    </div>
  </div>
);

interface ContextDisplayProps {
  context: ContextData;
  onContextChange: (newContext: Partial<ContextData>) => void;
}

export const ContextDisplay: React.FC<ContextDisplayProps> = ({ context, onContextChange }) => {
  const contextService = ContextDetectionService.getInstance();
  const [isManual, setIsManual] = useState(false);
  const [showResetAnimation, setShowResetAnimation] = useState(false);
  const [savedSettings, setSavedSettings] = useLocalStorage<Partial<ContextData>>('saved_context_settings', null);

  useEffect(() => {
    if (showResetAnimation) {
      const timer = setTimeout(() => setShowResetAnimation(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [showResetAnimation]);
  
  const getNoiseIcon = (level: string) => {
    const icons = {
      quiet: '🔇',
      moderate: '🔉',
      noisy: '🔊',
      very_noisy: '📢'
    };
    return icons[level as keyof typeof icons] || '🔊';
  };

  const getSocialIcon = (social: string) => {
    const icons = {
      alone: '👤',
      with_others: '👥',
      professional: '💼'
    };
    return icons[social as keyof typeof icons] || '👤';
  };

  const handleEnvironmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onContextChange({ environment: e.target.value as EnvironmentType });
  };

  const handleNoiseLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onContextChange({ noiseLevel: e.target.value as NoiseLevel });
  };

  const handleSocialContextChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onContextChange({ socialContext: e.target.value as SocialContext });
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onContextChange({ availableTime: parseInt(e.target.value) });
  };

  const handleReset = async () => {
    setShowResetAnimation(true);
    const newContext = await contextService.analyzeEnvironment();
    onContextChange(newContext);
  };

  const handleSaveSettings = () => {
    setSavedSettings({
      environment: context.environment,
      noiseLevel: context.noiseLevel,
      socialContext: context.socialContext,
      availableTime: context.availableTime
    });
  };

  const loadSavedSettings = () => {
    if (savedSettings) {
      onContextChange(savedSettings);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Current Context</h2>
        <div className="flex items-center gap-4">
          {isManual && (
            <>
              <Tooltip content="Reset to auto-detected values">
                <button
                  onClick={handleReset}
                  className={`flex items-center text-sm text-gray-600 hover:text-gray-800 transition-transform ${
                    showResetAnimation ? 'animate-spin' : ''
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </Tooltip>
              <Tooltip content="Save current settings as default">
                <button
                  onClick={handleSaveSettings}
                  className="flex items-center text-sm text-gray-600 hover:text-gray-800"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </Tooltip>
            </>
          )}
          <button
            onClick={() => setIsManual(!isManual)}
            className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Settings className="w-4 h-4 mr-1" />
            {isManual ? 'Auto Detect' : 'Manual Set'}
          </button>
          {!isManual && (
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              {Math.round(context.confidence * 100)}% confident
            </div>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 transition-all">
        <div className="flex items-center space-x-3 group">
          <div className="text-2xl transform transition-transform group-hover:scale-110">
            {contextService.getEnvironmentIcon(context.environment)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Location</p>
              <Tooltip content="Choose your current environment to get the most relevant activity suggestions">
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </Tooltip>
            </div>
            {isManual ? (
              <div className="relative mt-1">
                <select
                  value={context.environment}
                  onChange={handleEnvironmentChange}
                  className="w-full text-sm border-gray-300 rounded-md transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  {['public_transport', 'waiting_room', 'airport', 'cafe', 'home', 'office', 'outdoor', 'library'].map(env => (
                    <option key={env} value={env}>{contextService.getEnvironmentDescription(env as EnvironmentType)}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <MapPin className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ) : (
              <p className="font-medium text-gray-800 mt-1">
                {contextService.getEnvironmentDescription(context.environment)}
              </p>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-3 group">
          <Clock className="w-6 h-6 text-blue-500 transform transition-transform group-hover:scale-110" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Available Time</p>
              <Tooltip content="How much time do you have available? This helps us suggest activities that fit your schedule (5-120 minutes)">
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </Tooltip>
            </div>
            {isManual ? (
              <div className="relative mt-1">
                <input
                  type="number"
                  value={context.availableTime}
                  onChange={handleTimeChange}
                  min="5"
                  max="120"
                  step="5"
                  className="w-full text-sm border-gray-300 rounded-md transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="5-120 minutes"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-gray-400 text-sm">
                  min
                </div>
              </div>
            ) : (
              <p className="font-medium text-gray-800 mt-1">{context.availableTime} minutes</p>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-3 group">
          <div className="text-xl transform transition-transform group-hover:scale-110">
            {getNoiseIcon(context.noiseLevel)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Noise Level</p>
              <Tooltip content="How noisy is your current environment? This helps us suggest activities that are suitable for the noise level">
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </Tooltip>
            </div>
            {isManual ? (
              <div className="relative mt-1">
                <select
                  value={context.noiseLevel}
                  onChange={handleNoiseLevelChange}
                  className="w-full text-sm border-gray-300 rounded-md transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  {['quiet', 'moderate', 'noisy', 'very_noisy'].map(level => (
                    <option key={level} value={level}>{level.replace('_', ' ')}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <Volume2 className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ) : (
              <p className="font-medium text-gray-800 capitalize mt-1">{context.noiseLevel}</p>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-3 group">
          <div className="text-xl transform transition-transform group-hover:scale-110">
            {getSocialIcon(context.socialContext)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Social Context</p>
              <Tooltip content="Are you alone, with others, or in a professional setting? This helps us suggest appropriately social activities">
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </Tooltip>
            </div>
            {isManual ? (
              <div className="relative mt-1">
                <select
                  value={context.socialContext}
                  onChange={handleSocialContextChange}
                  className="w-full text-sm border-gray-300 rounded-md transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  {['alone', 'with_others', 'professional'].map(social => (
                    <option key={social} value={social}>{social.replace('_', ' ')}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <Users className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ) : (
              <p className="font-medium text-gray-800 capitalize mt-1">
                {context.socialContext.replace('_', ' ')}
              </p>
            )}
          </div>
        </div>
        
        {isManual && savedSettings && (
          <div className="col-span-2 mt-2">
            <button
              onClick={loadSavedSettings}
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              Load saved settings
            </button>
          </div>
        )}
      </div>
    </div>
  );
};