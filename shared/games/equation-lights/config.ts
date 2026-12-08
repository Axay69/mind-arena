import { GameConfig, Difficulty } from '../../types/game';

export const EQUATION_LIGHTS_LENGTH = 9;

export const ALLOWED_SYMBOLS = [
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  '+', '-', '*', '/', '^', '(', ')', '=',
] as const;

export type EquationSymbol = (typeof ALLOWED_SYMBOLS)[number];

export const DIFFICULTY_META: Record<Difficulty, { label: string }> = {
  easy: { label: 'Easy' },
  medium: { label: 'Medium' },
  hard: { label: 'Hard' },
};

export const equationLightsConfig: GameConfig = {
  id: 'equation-lights',
  name: 'Equation Lights',
  tagline: 'Crack the hidden 9-cell equation using traffic-light deduction.',
  enabled: true,
  showInLobby: true,
  vibe: 'Pure Logic & Math',
  minPlayers: 1,
  maxPlayers: 2,
  supportsSolo: true,
  supportsAI: false,
  supportsOnline: true,
  icon: 'Calculator',
};
