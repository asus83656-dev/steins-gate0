
export enum WorldlineType {
  ALPHA = 'ALPHA',
  BETA = 'BETA',
  STEINS_GATE = 'STEINS_GATE'
}

export interface MemoryFragment {
  id: string;
  sender: 'OKABE' | 'KURISU';
  text: string;
  divergence: string;
}

export interface WorldlineData {
  divergence: string;
  description: string;
  mood: string;
  color: string;
}
