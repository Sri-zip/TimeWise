import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Activity, ActivitySession as ActivitySessionType } from '../types';

interface ActivitySessionProps {
  activity: Activity;
  session: ActivitySessionType;
  onComplete: (completed: boolean) => void;
  onBack: () => void;
}

export const ActivitySession: React.FC<ActivitySessionProps> = ({
  activity,
  session,
  onComplete,
  onBack
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (activity.content.steps && currentStep < activity.content.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else if (activity.content.questions && currentStep < activity.content.questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Activity completed
      onComplete(true);
    }
  };

  const handleSkip = () => {
    onComplete(false);
  };

  const renderContent = () => {
    if (activity.content.steps && currentStep < activity.content.steps.length) {
      return (
        <div className="text-center">
          <div className="mb-6">
            <div className="text-sm text-gray-500 mb-2">
              Step {currentStep + 1} of {activity.content.steps.length}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / activity.content.steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <p className="text-lg text-gray-800 leading-relaxed">
              {activity.content.steps[currentStep]}
            </p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={handleNext}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              {currentStep === activity.content.steps.length - 1 ? 'Complete' : 'Next Step'}
            </button>
          </div>
        </div>
      );
    }

    if (activity.content.questions && currentStep < activity.content.questions.length) {
      const question = activity.content.questions[currentStep];
      const questionIndex = currentStep - (activity.content.steps?.length || 0);
      
      return (
        <div className="text-center">
          <div className="mb-6">
            <div className="text-sm text-gray-500 mb-2">
              Question {questionIndex + 1} of {activity.content.questions.length}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((questionIndex + 1) / activity.content.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">
              {question.text}
            </h3>
            
            {question.type === 'multiple_choice' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(question.id, option)}
                    className={`w-full p-3 rounded-lg border-2 transition-colors text-left ${
                      answers[question.id] === option
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
            
            {question.type === 'text' && (
              <input
                type="text"
                placeholder="Enter your answer..."
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            )}
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={handleNext}
              disabled={!answers[question.id]}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {questionIndex === activity.content.questions.length - 1 ? 'Complete' : 'Next Question'}
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <div className="flex items-center space-x-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{formatTime(timeElapsed)}</span>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{activity.title}</h1>
          <p className="text-gray-600">{activity.content.instructions}</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          {renderContent()}
        </div>

        {/* Actions */}
        <div className="flex justify-center">
          <button
            onClick={handleSkip}
            className="text-gray-500 hover:text-gray-700 text-sm"
          >
            Skip this activity
          </button>
        </div>
      </div>
    </div>
  );
};