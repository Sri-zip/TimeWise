import { ContextData, EnvironmentType, NoiseLevel, LightingCondition, SocialContext } from '../types';

export class ContextDetectionService {
  private static instance: ContextDetectionService;
  
  static getInstance(): ContextDetectionService {
    if (!ContextDetectionService.instance) {
      ContextDetectionService.instance = new ContextDetectionService();
    }
    return ContextDetectionService.instance;
  }

  async analyzeEnvironment(): Promise<ContextData> {
    // Simulate context detection with realistic data
    const environments: EnvironmentType[] = [
      'public_transport', 'waiting_room', 'airport', 'cafe', 'home', 'office', 'outdoor', 'library'
    ];
    
    const noiseLevels: NoiseLevel[] = ['quiet', 'moderate', 'noisy', 'very_noisy'];
    const lightingConditions: LightingCondition[] = ['bright', 'moderate', 'dim'];
    const socialContexts: SocialContext[] = ['alone', 'with_others', 'professional'];

    // Simulate ML model prediction with weighted probabilities
    const environment = this.getWeightedRandom(environments, [0.25, 0.15, 0.1, 0.2, 0.15, 0.1, 0.03, 0.02]);
    const confidence = 0.7 + Math.random() * 0.25; // 70-95% confidence
    
    return {
      environment,
      confidence,
      noiseLevel: this.getRandomElement(noiseLevels),
      lightingCondition: this.getRandomElement(lightingConditions),
      socialContext: this.getRandomElement(socialContexts),
      availableTime: this.estimateAvailableTime(environment),
      timestamp: new Date()
    };
  }

  private getWeightedRandom<T>(items: T[], weights: number[]): T {
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    let random = Math.random() * totalWeight;
    
    for (let i = 0; i < items.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        return items[i];
      }
    }
    
    return items[items.length - 1];
  }

  private getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private estimateAvailableTime(environment: EnvironmentType): number {
    const timeRanges = {
      public_transport: [15, 45],
      waiting_room: [10, 30],
      airport: [30, 120],
      cafe: [20, 60],
      home: [15, 90],
      office: [5, 20],
      outdoor: [10, 30],
      library: [30, 120]
    };

    const [min, max] = timeRanges[environment];
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  async detectNoiseLevel(): Promise<NoiseLevel> {
    // Simulate microphone-based noise detection
    const levels: NoiseLevel[] = ['quiet', 'moderate', 'noisy', 'very_noisy'];
    return this.getRandomElement(levels);
  }

  getEnvironmentIcon(environment: EnvironmentType): string {
    const icons = {
      public_transport: '🚌',
      waiting_room: '🏥',
      airport: '✈️',
      cafe: '☕',
      home: '🏠',
      office: '🏢',
      outdoor: '🌳',
      library: '📚'
    };
    return icons[environment];
  }

  getEnvironmentDescription(environment: EnvironmentType): string {
    const descriptions = {
      public_transport: 'On public transport',
      waiting_room: 'In a waiting room',
      airport: 'At the airport',
      cafe: 'In a café',
      home: 'At home',
      office: 'At the office',
      outdoor: 'Outdoors',
      library: 'In a library'
    };
    return descriptions[environment];
  }
}