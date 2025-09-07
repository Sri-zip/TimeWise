export interface User {
  id: string;
  email: string;
  username: string;
  subscriptionTier: 'free' | 'premium' | 'enterprise';
  preferences: UserPreferences;
  progress: UserProgress[];
  createdAt: Date;
}

export interface UserPreferences {
  skillCategories: string[];
  difficultyLevel: number;
  sessionDuration: number;
  notificationsEnabled: boolean;
  offlineMode: boolean;
}

export interface UserProgress {
  skillCategory: string;
  level: number;
  experiencePoints: number;
  completedActivities: number;
  streakDays: number;
}

export interface ContextData {
  environment: EnvironmentType;
  confidence: number;
  noiseLevel: NoiseLevel;
  lightingCondition: LightingCondition;
  socialContext: SocialContext;
  availableTime: number;
  timestamp: Date;
}

export type EnvironmentType = 
  | 'public_transport' 
  | 'waiting_room' 
  | 'airport' 
  | 'cafe' 
  | 'home' 
  | 'office' 
  | 'outdoor' 
  | 'library';

export type NoiseLevel = 'quiet' | 'moderate' | 'noisy' | 'very_noisy';
export type LightingCondition = 'bright' | 'moderate' | 'dim';
export type SocialContext = 'alone' | 'with_others' | 'professional';

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  difficultyLevel: number;
  estimatedDuration: number;
  contentType: 'interactive' | 'reading' | 'video' | 'exercise';
  contextSuitability: ContextSuitability;
  content: ActivityContent;
  experiencePoints: number;
}

export interface ContextSuitability {
  noiseLevels: NoiseLevel[];
  mobilityStates: string[];
  socialContexts: SocialContext[];
  environments: EnvironmentType[];
}

export interface ActivityContent {
  instructions: string;
  steps?: string[];
  questions?: Question[];
  resources?: Resource[];
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'text' | 'rating';
  options?: string[];
  correctAnswer?: string;
}

export interface Resource {
  type: 'link' | 'image' | 'video';
  url: string;
  title: string;
}

export interface UserAssessment {
  mood: number; // 1-5
  energyLevel: number; // 1-5
  availableTime: number; // minutes
  noiseLevel: NoiseLevel;
  socialContext: SocialContext;
}

export interface ActivitySession {
  id: string;
  userId: string;
  activityId: string;
  contextData: ContextData;
  userAssessment: UserAssessment;
  startedAt: Date;
  completedAt?: Date;
  completionStatus: 'started' | 'completed' | 'abandoned';
  progress: number; // 0-100
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
  requirements: AchievementRequirement[];
  reward: Reward;
  unlockedAt?: Date;
}

export interface AchievementRequirement {
  type: 'sessions_completed' | 'streak_days' | 'skill_level' | 'total_time';
  value: number;
  skillCategory?: string;
}

export interface Reward {
  type: 'experience_points' | 'badge' | 'feature_unlock';
  value: number;
  description: string;
}