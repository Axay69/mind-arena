import { Difficulty } from '../../types/game';

export type PlayerId = 'P1' | 'P2';
export type CellValue = PlayerId | null;
export type PlayMode = 'vs-bot' | 'pass-and-play';

export interface Coord {
  r: number;
  c: number;
}

export interface RoundReveal {
  round: number;
  chooser: PlayerId;
  spots: [Coord, Coord, Coord];
  p1Bids: [number, number, number];
  p2Bids: [number, number, number];
  winners: [PlayerId, PlayerId, PlayerId];
}

export interface PointGomokuState {
  board: CellValue[][];
  round: number;
  chooser: PlayerId;
  phase: 'picking' | 'bidding_p1' | 'privacy_curtain' | 'bidding_p2' | 'reveal' | 'finished';
  mode: PlayMode;
  difficulty: Difficulty;
  points: Record<PlayerId, number>;
  selectedSpots: Coord[];
  p1Bids: [number, number, number] | null;
  p2Bids: [number, number, number] | null;
  lastReveal: RoundReveal | null;
  winner: PlayerId | 'DRAW' | null;
  winReason: string | null;
}
