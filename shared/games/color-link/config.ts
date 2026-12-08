import { GameConfig } from '../../types/game';

export const COLOR_LINK_SIZE = 9;
export const MIN_PATH_LENGTH = 6;
export const WINNING_ROUND_POINTS = 3;

export const PIECE_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G',
  'H', 'I', 'J', 'K', 'L', 'M', 'N',
] as const;

export type PieceLetter = (typeof PIECE_LETTERS)[number];
export type MarkerLetter = PieceLetter | 'X' | 'Y';

export const PIECE_COLORS: Record<MarkerLetter, string> = {
  A: '#EF4444', // red
  B: '#F97316', // orange
  C: '#EAB308', // yellow
  D: '#84CC16', // lime
  E: '#16A34A', // green
  F: '#14B8A6', // teal
  G: '#06B6D4', // cyan
  H: '#3B82F6', // blue
  I: '#6366F1', // indigo
  J: '#EC4899', // pink
  K: '#A855F7', // purple
  L: '#F43F5E', // rose
  M: '#10B981', // emerald
  N: '#0EA5E9', // sky
  X: '#475569', // slate-600 (clearly visible on dark board)
  Y: '#F8FAFC', // light
};

export const colorLinkConfig: GameConfig = {
  id: 'color-link',
  name: 'Color Link',
  tagline: 'Place pairs on a 9×9 grid without breaking non-crossing 6+ square routes.',
  enabled: true,
  showInLobby: true,
  vibe: 'Board & Territory',
  minPlayers: 2,
  maxPlayers: 2,
  supportsSolo: true,
  supportsAI: true,
  supportsOnline: true,
  icon: 'Waypoints',
};
