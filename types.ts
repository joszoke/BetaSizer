
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced/Elite';
export type Terrain = 'Bouldering' | 'Sport Climbing' | 'Traditional/Crack' | 'Indoor Gym';
export type FootShape = 'Egyptian' | 'Greek' | 'Square';
export type FootWidth = 'Narrow' | 'Average' | 'Wide';
export type HeelVolume = 'Low' | 'Average' | 'High';
export type InstepHeight = 'Low' | 'Normal' | 'High';
export type FitPreference = 'Comfortable' | 'Performance (Tight)' | 'Aggressive (Downsized)';
export type ClosureSystem = 'Velcro' | 'Laces' | 'Slipper';

export interface UserProfile {
  skillLevel: SkillLevel;
  primaryTerrain: Terrain;
  footShape: FootShape;
  footWidth: FootWidth;
  heelVolume: HeelVolume;
  instepHeight: InstepHeight;
  fitPreference: FitPreference;
  closureSystem: ClosureSystem;
  streetSize: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface RecommendationResult {
  text: string;
  sources: GroundingSource[];
}
