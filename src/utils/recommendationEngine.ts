import { Activity, ContextData, UserAssessment, UserProgress } from '../types';
import { activitiesData } from '../data/activities';

export class RecommendationEngine {
  private static instance: RecommendationEngine;
  
  static getInstance(): RecommendationEngine {
    if (!RecommendationEngine.instance) {
      RecommendationEngine.instance = new RecommendationEngine();
    }
    return RecommendationEngine.instance;
  }

  async getRecommendations(
    context: ContextData,
    userAssessment: UserAssessment,
    userProgress: UserProgress[] = []
  ): Promise<Activity[]> {
    // Filter activities by context suitability
    const contextSuitableActivities = activitiesData.filter(activity => 
      this.isContextSuitable(activity, context, userAssessment)
    );

    // Score and rank activities
    const scoredActivities = contextSuitableActivities.map(activity => ({
      activity,
      score: this.calculateActivityScore(activity, context, userAssessment, userProgress)
    }));

    // Sort by score and return top recommendations
    scoredActivities.sort((a, b) => b.score - a.score);
    
    return scoredActivities.slice(0, 6).map(item => item.activity);
  }

  private isContextSuitable(
    activity: Activity,
    context: ContextData,
    userAssessment: UserAssessment
  ): boolean {
    const suitability = activity.contextSuitability;
    
    // Check duration compatibility
    if (activity.estimatedDuration > userAssessment.availableTime) {
      return false;
    }

    // Check noise level compatibility
    if (!suitability.noiseLevels.includes(userAssessment.noiseLevel)) {
      return false;
    }

    // Check social context compatibility
    if (!suitability.socialContexts.includes(userAssessment.socialContext)) {
      return false;
    }

    // Check environment compatibility
    if (!suitability.environments.includes(context.environment)) {
      return false;
    }

    return true;
  }

  private calculateActivityScore(
    activity: Activity,
    context: ContextData,
    userAssessment: UserAssessment,
    userProgress: UserProgress[]
  ): number {
    let score = 0;

    // Base score from context confidence
    score += context.confidence * 100;

    // Difficulty matching user energy level
    const difficultyMatch = 1 - Math.abs(activity.difficultyLevel - userAssessment.energyLevel) / 5;
    score += difficultyMatch * 50;

    // Duration optimization (prefer activities that use most of available time)
    const durationUtilization = activity.estimatedDuration / userAssessment.availableTime;
    score += Math.min(durationUtilization, 1) * 30;

    // User progress consideration
    const userSkillProgress = userProgress.find(p => p.skillCategory === activity.category);
    if (userSkillProgress) {
      // Slightly prefer activities in categories user is progressing in
      score += userSkillProgress.level * 5;
      
      // Avoid activities too far below user's level
      if (activity.difficultyLevel < userSkillProgress.level - 2) {
        score -= 20;
      }
    }

    // Mood-based adjustments
    if (userAssessment.mood <= 2 && activity.category === 'Mental Wellness') {
      score += 25; // Boost wellness activities for low mood
    }
    
    if (userAssessment.mood >= 4 && activity.category === 'Creative') {
      score += 15; // Boost creative activities for good mood
    }

    // Add some randomness to avoid always showing the same activities
    score += Math.random() * 10;

    return score;
  }

  getActivityIcon(category: string): string {
    const icons: Record<string, string> = {
      'Skill Building': '🎯',
      'Creative': '🎨',
      'Physical': '💪',
      'Mental Wellness': '🧘',
      'Social': '👥',
      'Practical': '📋',
      'Learning': '📚',
      'Language': '🗣️',
      'Technology': '💻',
      'Finance': '💰'
    };
    return icons[category] || '📝';
  }
}