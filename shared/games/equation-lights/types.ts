import { Difficulty } from '../../types/game';

export type CellStatus = 'green' | 'yellow' | 'red';

export interface GuessRow {
  guess: string;
  feedback: CellStatus[];
}

export interface EquationLightsState {
  difficulty: Difficulty;
  secret: string;
  guesses: GuessRow[];
  maxAttempts: number;
  status: 'playing' | 'won' | 'lost';
  startedAt: number;
  finishedAt?: number;
}

export interface EquationLightsMove {
  guess: string;
}
