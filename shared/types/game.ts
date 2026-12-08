export type GameVibe =
  | 'Pure Logic & Math'
  | 'Bluffing & Psychology'
  | 'Board & Territory'
  | 'Memory & Speed';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameConfig {
  id: string;
  name: string;
  tagline: string;
  enabled: boolean;
  showInLobby: boolean;
  vibe: GameVibe;
  minPlayers: number;
  maxPlayers: number;
  supportsSolo: boolean;
  supportsAI: boolean;
  supportsOnline: boolean;
  icon: string;
}

export interface GameResult {
  finished: boolean;
  won: boolean;
  attempts: number;
  elapsedSeconds?: number;
}

export interface GameModule<TState = unknown, TMove = unknown> {
  config: GameConfig;
  initState: (options?: { difficulty?: Difficulty; secret?: string }) => TState;
  validateMove: (state: TState, move: TMove) => { valid: boolean; error?: string };
  applyMove: (state: TState, move: TMove) => TState;
  getResult: (state: TState) => GameResult;
}
