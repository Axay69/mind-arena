import { GameConfig } from '../../types/game';

export const BOARD_SIZE = 15;
export const BASE_ROUND_POINTS = 10;
export const MIN_BID_PER_SPOT = 1;

export const pointGomokuConfig: GameConfig = {
  id: 'point-gomoku',
  name: 'Point Gomoku',
  tagline: 'Pick 3 consecutive spots, secretly bid points, and connect an exact 5-in-a-row.',
  enabled: true,
  showInLobby: true,
  vibe: 'Board & Territory',
  minPlayers: 2,
  maxPlayers: 2,
  supportsSolo: true,
  supportsAI: true,
  supportsOnline: true,
  icon: 'Grid3x3',
};
