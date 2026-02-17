
import React from 'react';
import { 
  UserProfile, 
  SkillLevel, 
  Terrain, 
  FootShape, 
  FootWidth, 
  HeelVolume, 
  InstepHeight,
  FitPreference, 
  ClosureSystem 
} from './types';

export const STEPS = [
  { id: 'skill', label: 'Skill Level', description: 'Your experience defines the shoe downturn.' },
  { id: 'terrain', label: 'Terrain', description: 'Where will you be climbing most?' },
  { id: 'shape', label: 'Foot Shape', description: 'Egyptian, Greek, or Square profile?' },
  { id: 'width', label: 'Volume', description: 'Width, heel, and instep characteristics.' },
  { id: 'preference', label: 'Fit & Closure', description: 'How do you like them to feel?' },
  { id: 'review', label: 'Review', description: 'Confirm your profile.' }
];

export const INITIAL_PROFILE: UserProfile = {
  skillLevel: 'Beginner',
  primaryTerrain: 'Indoor Gym',
  footShape: 'Egyptian',
  footWidth: 'Average',
  heelVolume: 'Average',
  instepHeight: 'Normal',
  fitPreference: 'Comfortable',
  closureSystem: 'Velcro',
  streetSize: '42.0'
};

export const FOOT_SHAPES: Record<FootShape, { description: string, image: string }> = {
  'Egyptian': { 
    description: 'First toe is the longest, followed by the others in descending order.',
    image: 'https://picsum.photos/seed/egyptian-foot/200/200'
  },
  'Greek': { 
    description: 'Second toe is longer than the big toe (Morton\'s toe).',
    image: 'https://picsum.photos/seed/greek-foot/200/200'
  },
  'Square': { 
    description: 'The first three toes are almost the same length.',
    image: 'https://picsum.photos/seed/square-foot/200/200'
  }
};
