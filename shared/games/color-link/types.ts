import { MarkerLetter } from './config';

export type PlayerId = 'P1' | 'P2';
export type PlayMode = 'vs-bot' | 'pass-and-play';

export interface Coord {
  r: number;
  c: number;
}

export type CellContent =
  | { type: 'empty' }
  | { type: 'wall' }
  | { type: 'piece'; letter: MarkerLetter };

export interface ColorLinkMap {
  id: string;
  name: string;
  walls: Coord[];
  presetPieces: Array<{ r: number; c: number; letter: MarkerLetter }>;
}

export interface ColorLinkState {
  board: CellContent[][];
  mapId: string;
  mapName: string;
  round: number;
  firstPlayer: PlayerId;
  currentTurn: PlayerId;
  turnNumber: number; // 1 = opening turn (1 placement), >=2 = 2 placements
  placementsThisTurn: Array<{ r: number; c: number; letter: MarkerLetter }>;
  requiredPlacements: number;
  scores: Record<PlayerId, number>;
  mode: PlayMode;
  phase: 'playing' | 'prove_it' | 'round_over' | 'match_over';
  challenger: PlayerId | null;
  defender: PlayerId | null;
  roundWinner: PlayerId | null;
  roundMessage: string | null;
  provenPaths: Record<string, Coord[]>;
}
