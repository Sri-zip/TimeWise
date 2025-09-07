import React from 'react';
import { useState, useEffect } from 'react';
import { Brain, BarChart3, Settings, User } from 'lucide-react';
import { ContextDisplay } from './components/ContextDisplay';
import { UserAssessment } from './components/UserAssessment';
import { ActivityCard } from './components/ActivityCard';
import { ActivitySession } from './components/ActivitySession';
import { ProgressDashboard } from './components/ProgressDashboard';
import { ContextDetectionService } from './utils/contextDetection';
import { RecommendationEngine } from './utils/recommendationEngine';
import { useLocalStorage } from './hooks/useLocalStorage';
import { 
  ContextData, 
  UserAssessment as UserAssessmentType, 
  Activity, 
  ActivitySession as ActivitySessionType,
  UserProgress 
} from './types';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'assessment' | 'recommendations' | 'activity' | 'progress'>('home');
  const [context, setContext] = useState<ContextData | null>(null);
  const [userAssessment, setUserAssessment] = useState<UserAssessmentType | null>(null);
  const [recommendations, setRecommendations] = useState<Activity[]>([]);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [currentSession, setCurrentSession] = useState<ActivitySessionType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Persistent data
  const [userProgress, setUserProgress] = useLocalStorage<UserProgress[]>('timewise_progress', []);
  const [completedSessions, setCompletedSessions] = useLocalStorage<ActivitySessionType[]>('timewise_sessions', []);
  const [currentStreak, setCurrentStreak] = useLocalStorage<number>('timewise_streak', 0);

  const contextService = ContextDetectionService.getInstance();
  const recommendationEngine = RecommendationEngine.getInstance();

  useEffect(() => {
    // Auto-detect context when app loads
    handleDetectContext();
  }, []);

  const handleDetectContext = async () => {
    setIsLoading(true);
    try {
      const detectedContext = await contextService.analyzeEnvironment();
      setContext(detectedContext);
      setCurrentView('assessment');
    } catch (error) {
      console.error('Context detection failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssessmentComplete = async (assessment: UserAssessmentType) => {
    setUserAssessment(assessment);
    setIsLoading(true);
    
    try {
      if (context) {
        const recs = await recommendationEngine.getRecommendations(context, assessment, userProgress);
        setRecommendations(recs);
        setCurrentView('recommendations');
      }
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartActivity = (activity: Activity) => {
    const session: ActivitySessionType = {
      id: Date.now().toString(),
      userId: 'user1', // In a real app, this would come from auth
      activityId: activity.id,
      contextData: context!,
      userAssessment: userAssessment!,
      startedAt: new Date(),
      completionStatus: 'started',
      progress: 0
    };
    
    setCurrentActivity(activity);
    setCurrentSession(session);
    setCurrentView('activity');
  };

  const handleActivityComplete = (completed: boolean) => {
    if (currentSession && currentActivity) {
      const updatedSession: ActivitySessionType = {
        ...currentSession,
        completedAt: new Date(),
        completionStatus: completed ? 'completed' : 'abandoned',
        progress: completed ? 100 : 50
      };
      
      // Save session
      setCompletedSessions(prev => [...prev, updatedSession]);
      
      if (completed) {
        // Update user progress
        setUserProgress(prev => {
          const existingProgress = prev.find(p => p.skillCategory === currentActivity.category);
          
          if (existingProgress) {
            return prev.map(p => 
              p.skillCategory === currentActivity.category
                ? {
                    ...p,
                    experiencePoints: p.experiencePoints + currentActivity.experiencePoints,
                    completedActivities: p.completedActivities + 1,
                    level: Math.floor((p.experiencePoints + currentActivity.experiencePoints) / 100) + 1,
                    streakDays: p.streakDays + 1
                  }
                : p
            );
          } else {
            return [...prev, {
              skillCategory: currentActivity.category,
              level: 1,
              experiencePoints: currentActivity.experiencePoints,
              completedActivities: 1,
              streakDays: 1
            }];
          }
        });
        
        // Update streak
        setCurrentStreak(prev => prev + 1);
      }
      
      // Return to recommendations
      setCurrentView('recommendations');
      setCurrentActivity(null);
      setCurrentSession(null);
    }
  };

  const handleBackToActivity = () => {
    setCurrentView('recommendations');
    setCurrentActivity(null);
    setCurrentSession(null);
  };

  const totalSessions = completedSessions.length;
  const totalTime = completedSessions.reduce((sum, session) => {
    if (session.completedAt && session.startedAt) {
      return sum + Math.floor((session.completedAt.getTime() - session.startedAt.getTime()) / 60000);
    }
    return sum;
  }, 0);

  const renderContent = () => {
    if (currentView === 'activity' && currentActivity && currentSession) {
      return (
        <ActivitySession
          activity={currentActivity}
          session={currentSession}
          onComplete={handleActivityComplete}
          onBack={handleBackToActivity}
        />
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">TimeWise</h1>
                  <p className="text-sm text-gray-500">Context-Aware Productivity</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentView('home')}
                  className={`p-2 rounded-lg transition-colors ${
                    currentView === 'home' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Brain className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentView('progress')}
                  className={`p-2 rounded-lg transition-colors ${
                    currentView === 'progress' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <BarChart3 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-6">
          {currentView === 'home' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-6">🎯</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Transform Your Waiting Time
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                TimeWise uses AI to analyze your environment and suggest the perfect micro-productivity 
                activities for your current situation and available time.
              </p>
              
              {context && (
                <div className="mb-8" key={JSON.stringify(context)}>
                  <ContextDisplay 
                    context={context} 
                    onContextChange={(changes) => {
                      setContext(prev => {
                        if (!prev) return null;
                        const newContext = { ...prev, ...changes };
                        // Trigger recommendations update when context changes
                        if (userAssessment) {
                          recommendationEngine
                            .getRecommendations(newContext, userAssessment, userProgress)
                            .then(setRecommendations)
                            .catch(console.error);
                        }
                        return newContext;
                      });
                    }} 
                  />
                </div>
              )}
              
              <button
                onClick={handleDetectContext}
                disabled={isLoading}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Analyzing Context...' : 'Start Smart Session'}
              </button>
              
              {completedSessions.length > 0 && (
                <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{totalSessions}</div>
                    <div className="text-sm text-gray-500">Sessions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{totalTime}m</div>
                    <div className="text-sm text-gray-500">Time Saved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{currentStreak}</div>
                    <div className="text-sm text-gray-500">Day Streak</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentView === 'assessment' && context && (
            <div>
              <ContextDisplay 
                context={context} 
                onContextChange={(changes) => setContext(prev => prev ? { ...prev, ...changes } : null)}
              />
              <UserAssessment onAssessmentComplete={handleAssessmentComplete} />
            </div>
          )}

          {currentView === 'recommendations' && (
            <div>
              {context && (
                <ContextDisplay 
                  context={context} 
                  onContextChange={(changes) => setContext(prev => prev ? { ...prev, ...changes } : null)}
                />
              )}
              
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Recommended Activities
                </h2>
                <p className="text-gray-600">
                  Based on your current context and preferences
                </p>
              </div>
              
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-gray-600">Finding perfect activities for you...</p>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2">
                  {recommendations.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      onStartActivity={handleStartActivity}
                    />
                  ))}
                </div>
              )}
              
              <div className="text-center mt-8">
                <button
                  onClick={() => setCurrentView('home')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ← Back to Home
                </button>
              </div>
            </div>
          )}

          {currentView === 'progress' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Your Progress
                </h2>
                <p className="text-gray-600">
                  Track your productivity journey and skill development
                </p>
              </div>
              
              <ProgressDashboard
                userProgress={userProgress}
                totalSessions={totalSessions}
                totalTime={totalTime}
                currentStreak={currentStreak}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      {renderContent()}
    </div>
  );
}

export default App;
