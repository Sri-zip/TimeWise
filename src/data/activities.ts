import { Activity } from '../types';

export const activitiesData: Activity[] = [
  {
    id: '1',
    title: 'Quick Spanish Vocabulary',
    description: 'Learn 10 new Spanish words with flashcards',
    category: 'Language',
    subcategory: 'Spanish',
    difficultyLevel: 2,
    estimatedDuration: 8,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate'],
      mobilityStates: ['stationary', 'moving'],
      socialContexts: ['alone', 'with_others'],
      environments: ['public_transport', 'waiting_room', 'cafe', 'home']
    },
    content: {
      instructions: 'Review these Spanish vocabulary words and their meanings.',
      steps: [
        'Look at each Spanish word',
        'Try to recall the English meaning',
        'Check your answer',
        'Mark if you got it right or wrong'
      ],
      questions: [
        {
          id: 'q1',
          text: 'What does "hola" mean?',
          type: 'multiple_choice',
          options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
          correctAnswer: 'Hello'
        },
        {
          id: 'q2',
          text: 'What does "gracias" mean?',
          type: 'multiple_choice',
          options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
          correctAnswer: 'Thank you'
        }
      ]
    },
    experiencePoints: 25
  },
  {
    id: '2',
    title: 'Breathing Exercise',
    description: '5-minute mindfulness breathing technique',
    category: 'Mental Wellness',
    subcategory: 'Mindfulness',
    difficultyLevel: 1,
    estimatedDuration: 5,
    contentType: 'exercise',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate', 'noisy'],
      mobilityStates: ['stationary'],
      socialContexts: ['alone'],
      environments: ['public_transport', 'waiting_room', 'airport', 'home', 'office']
    },
    content: {
      instructions: 'Follow this guided breathing exercise to reduce stress and increase focus.',
      steps: [
        'Sit comfortably with your back straight',
        'Close your eyes or soften your gaze',
        'Breathe in slowly for 4 counts',
        'Hold your breath for 4 counts',
        'Exhale slowly for 6 counts',
        'Repeat for 5 minutes'
      ]
    },
    experiencePoints: 20
  },
  {
    id: '3',
    title: 'Creative Writing Prompt',
    description: 'Write a short story based on a random prompt',
    category: 'Creative',
    subcategory: 'Writing',
    difficultyLevel: 3,
    estimatedDuration: 15,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate'],
      mobilityStates: ['stationary'],
      socialContexts: ['alone'],
      environments: ['cafe', 'home', 'library', 'waiting_room']
    },
    content: {
      instructions: 'Write a 100-word story based on this prompt: "The last person on Earth receives a phone call."',
      steps: [
        'Read the writing prompt carefully',
        'Brainstorm ideas for 2 minutes',
        'Write your story (aim for 100 words)',
        'Review and edit your work'
      ]
    },
    experiencePoints: 40
  },
  {
    id: '4',
    title: 'Neck and Shoulder Stretches',
    description: 'Simple stretches to relieve tension',
    category: 'Physical',
    subcategory: 'Stretching',
    difficultyLevel: 1,
    estimatedDuration: 7,
    contentType: 'exercise',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate', 'noisy'],
      mobilityStates: ['stationary'],
      socialContexts: ['alone', 'with_others'],
      environments: ['office', 'home', 'waiting_room']
    },
    content: {
      instructions: 'Perform these gentle stretches to relieve neck and shoulder tension.',
      steps: [
        'Sit up straight in your chair',
        'Slowly roll your shoulders backward 5 times',
        'Gently tilt your head to the right, hold for 15 seconds',
        'Repeat on the left side',
        'Slowly look up and down 5 times',
        'Finish with gentle neck circles'
      ]
    },
    experiencePoints: 15
  },
  {
    id: '5',
    title: 'Mental Math Challenge',
    description: 'Solve arithmetic problems to sharpen your mind',
    category: 'Skill Building',
    subcategory: 'Mathematics',
    difficultyLevel: 2,
    estimatedDuration: 10,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate', 'noisy'],
      mobilityStates: ['stationary', 'moving'],
      socialContexts: ['alone'],
      environments: ['public_transport', 'waiting_room', 'cafe', 'home', 'office']
    },
    content: {
      instructions: 'Solve these mental math problems as quickly as possible.',
      questions: [
        {
          id: 'math1',
          text: '47 + 38 = ?',
          type: 'text',
          correctAnswer: '85'
        },
        {
          id: 'math2',
          text: '156 - 89 = ?',
          type: 'text',
          correctAnswer: '67'
        },
        {
          id: 'math3',
          text: '12 × 7 = ?',
          type: 'text',
          correctAnswer: '84'
        }
      ]
    },
    experiencePoints: 30
  },
  {
    id: '6',
    title: 'Daily Expense Tracker',
    description: 'Log and categorize your daily expenses',
    category: 'Practical',
    subcategory: 'Finance',
    difficultyLevel: 1,
    estimatedDuration: 5,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate', 'noisy'],
      mobilityStates: ['stationary', 'moving'],
      socialContexts: ['alone'],
      environments: ['public_transport', 'waiting_room', 'cafe', 'home', 'office']
    },
    content: {
      instructions: 'Record your expenses from today and categorize them.',
      steps: [
        'Think about what you spent money on today',
        'Enter each expense amount',
        'Categorize each expense (food, transport, entertainment, etc.)',
        'Review your total spending'
      ]
    },
    experiencePoints: 20
  },
  {
    id: '7',
    title: 'Code Review Practice',
    description: 'Review JavaScript code and identify improvements',
    category: 'Technology',
    subcategory: 'Programming',
    difficultyLevel: 4,
    estimatedDuration: 20,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate'],
      mobilityStates: ['stationary'],
      socialContexts: ['alone'],
      environments: ['cafe', 'home', 'library', 'office']
    },
    content: {
      instructions: 'Review this JavaScript function and identify potential improvements.',
      steps: [
        'Read the code carefully',
        'Identify any bugs or issues',
        'Suggest performance improvements',
        'Consider code readability enhancements'
      ]
    },
    experiencePoints: 50
  },
  {
    id: '8',
    title: 'Gratitude Reflection',
    description: 'Practice gratitude by listing positive things',
    category: 'Mental Wellness',
    subcategory: 'Mindfulness',
    difficultyLevel: 1,
    estimatedDuration: 6,
    contentType: 'interactive',
    contextSuitability: {
      noiseLevels: ['quiet', 'moderate', 'noisy'],
      mobilityStates: ['stationary', 'moving'],
      socialContexts: ['alone'],
      environments: ['public_transport', 'waiting_room', 'home', 'office', 'outdoor']
    },
    content: {
      instructions: 'Take a moment to reflect on positive aspects of your life.',
      steps: [
        'Think of 3 things you\'re grateful for today',
        'Write them down or mentally note them',
        'Consider why each one is meaningful to you',
        'Take a moment to feel appreciation'
      ]
    },
    experiencePoints: 15
  }
];