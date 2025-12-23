
import { WorldlineType, WorldlineData } from './types';

export const WORLDLINES: Record<WorldlineType, WorldlineData> = {
  [WorldlineType.ALPHA]: {
    divergence: '0.571024%',
    description: 'The attractor field of convergence. A world governed by a tragic inevitability.',
    mood: 'Melancholic / Oppressive',
    color: 'border-red-900 shadow-red-500/20'
  },
  [WorldlineType.BETA]: {
    divergence: '1.130205%',
    description: 'The path of sacrifice. Where one life is traded for the fate of billions.',
    mood: 'Regretful / Heavy',
    color: 'border-blue-900 shadow-blue-500/20'
  },
  [WorldlineType.STEINS_GATE]: {
    divergence: '1.048596%',
    description: 'The unseen horizon. Neither Alpha nor Beta. A future yet to be written.',
    mood: 'Nostalgic / Hopeful',
    color: 'border-amber-600 shadow-amber-500/40'
  }
};
