import { Difficulty } from '../../types/game';
import {
  BASE_ROUND_POINTS,
  BOARD_SIZE,
  MIN_BID_PER_SPOT,
} from './config';
import {
  CellValue,
  Coord,
  PlayerId,
  PlayMode,
  PointGomokuState,
  RoundReveal,
} from './types';

const DIRS: Array<[number, number]> = [
  [0, 1],  // horizontal
  [1, 0],  // vertical
  [1, 1],  // diag down-right
  [1, -1], // diag down-left
];

export function createEmptyBoard(): CellValue[][] {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array<CellValue>(BOARD_SIZE).fill(null)
  );
}

export function createInitialState(
  mode: PlayMode = 'vs-bot',
  difficulty: Difficulty = 'medium'
): PointGomokuState {
  return {
    board: createEmptyBoard(),
    round: 1,
    chooser: 'P1',
    phase: 'picking',
    mode,
    difficulty,
    points: { P1: BASE_ROUND_POINTS, P2: BASE_ROUND_POINTS },
    selectedSpots: [],
    p1Bids: null,
    p2Bids: null,
    lastReveal: null,
    winner: null,
    winReason: null,
  };
}

export function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE;
}

/**
 * Checks if 3 coordinates are distinct, empty on the board, and form
 * 3 consecutive intersections in a straight line (H, V, or D).
 */
export function isConsecutiveThree(board: CellValue[][], spots: Coord[]): boolean {
  if (spots.length !== 3) return false;
  for (const s of spots) {
    if (!inBounds(s.r, s.c) || board[s.r][s.c] !== null) return false;
  }

  // Sort by r then c to check step consistency
  const sorted = [...spots].sort((a, b) => (a.r !== b.r ? a.r - b.r : a.c - b.c));
  const dr1 = sorted[1].r - sorted[0].r;
  const dc1 = sorted[1].c - sorted[0].c;
  const dr2 = sorted[2].r - sorted[1].r;
  const dc2 = sorted[2].c - sorted[1].c;

  if (dr1 !== dr2 || dc1 !== dc2) return false;
  if (dr1 === 0 && dc1 === 0) return false;
  return Math.abs(dr1) <= 1 && Math.abs(dc1) <= 1;
}

/**
 * Returns true if at least one consecutive 3-empty-cell line exists on the board.
 */
export function hasAnyValidThreeLine(board: CellValue[][]): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] !== null) continue;
      for (const [dr, dc] of DIRS) {
        const r1 = r + dr;
        const c1 = c + dc;
        const r2 = r + 2 * dr;
        const c2 = c + 2 * dc;
        if (
          inBounds(r1, c1) &&
          inBounds(r2, c2) &&
          board[r1][c1] === null &&
          board[r2][c2] === null
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

export function validateBids(
  bids: [number, number, number],
  availablePoints: number
): { valid: boolean; error?: string } {
  let sum = 0;
  for (const b of bids) {
    if (!Number.isInteger(b) || b < MIN_BID_PER_SPOT) {
      return { valid: false, error: `Minimum bid per spot is ${MIN_BID_PER_SPOT}.` };
    }
    sum += b;
  }
  if (sum > availablePoints) {
    return { valid: false, error: `Total bid (${sum}) exceeds available points (${availablePoints}).` };
  }
  return { valid: true };
}

/**
 * Counts distinct exact-5 lines for a player.
 * Overlines (6 or more consecutive stones) are NOT counted.
 */
export function countExactFiveLines(board: CellValue[][], player: PlayerId): number {
  let count = 0;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] !== player) continue;
      for (const [dr, dc] of DIRS) {
        // Only start counting from the beginning of a run
        const prevR = r - dr;
        const prevC = c - dc;
        if (inBounds(prevR, prevC) && board[prevR][prevC] === player) continue;

        let len = 0;
        let cr = r;
        let cc = c;
        while (inBounds(cr, cc) && board[cr][cc] === player) {
          len++;
          cr += dr;
          cc += dc;
        }
        if (len === 5) {
          count++;
        }
      }
    }
  }
  return count;
}

export function resolveRound(state: PointGomokuState): PointGomokuState {
  if (state.selectedSpots.length !== 3 || !state.p1Bids || !state.p2Bids) {
    return state;
  }

  const nextBoard = state.board.map((row) => [...row]);
  const spots = state.selectedSpots as [Coord, Coord, Coord];
  const winners: [PlayerId, PlayerId, PlayerId] = ['P1', 'P1', 'P1'];

  for (let i = 0; i < 3; i++) {
    const p1b = state.p1Bids[i];
    const p2b = state.p2Bids[i];
    let spotWinner: PlayerId;
    if (state.chooser === 'P1') {
      spotWinner = p1b > p2b ? 'P1' : 'P2'; // ties go to non-chooser (P2)
    } else {
      spotWinner = p2b > p1b ? 'P2' : 'P1'; // ties go to non-chooser (P1)
    }
    winners[i] = spotWinner;
    nextBoard[spots[i].r][spots[i].c] = spotWinner;
  }

  const reveal: RoundReveal = {
    round: state.round,
    chooser: state.chooser,
    spots,
    p1Bids: state.p1Bids,
    p2Bids: state.p2Bids,
    winners,
  };

  // Check exact-5 win conditions
  const p1Lines = countExactFiveLines(nextBoard, 'P1');
  const p2Lines = countExactFiveLines(nextBoard, 'P2');

  let winner: PlayerId | 'DRAW' | null = null;
  let winReason: string | null = null;

  if (p1Lines > 0 || p2Lines > 0) {
    if (p1Lines > p2Lines) {
      winner = 'P1';
      winReason = `Player 1 connected an exact 5-in-a-row!`;
    } else if (p2Lines > p1Lines) {
      winner = 'P2';
      winReason = `${state.mode === 'vs-bot' ? 'Bot' : 'Player 2'} connected an exact 5-in-a-row!`;
    } else {
      winner = 'DRAW';
      winReason = `Both players formed ${p1Lines} exact-5 line(s) in the same round — Draw!`;
    }
  } else if (!hasAnyValidThreeLine(nextBoard)) {
    winner = 'DRAW';
    winReason = 'No valid 3-spot lines remain on the board — Draw!';
  }

  const p1Spent = state.p1Bids[0] + state.p1Bids[1] + state.p1Bids[2];
  const p2Spent = state.p2Bids[0] + state.p2Bids[1] + state.p2Bids[2];
  const nextPoints: Record<PlayerId, number> = {
    P1: BASE_ROUND_POINTS + Math.floor((state.points.P1 - p1Spent) / 2),
    P2: BASE_ROUND_POINTS + Math.floor((state.points.P2 - p2Spent) / 2),
  };

  return {
    ...state,
    board: nextBoard,
    points: nextPoints,
    lastReveal: reveal,
    winner,
    winReason,
    phase: winner ? 'finished' : 'reveal',
  };
}

// --- Bot AI (Easy / Medium / Hard) ---

function scoreCellHeuristic(board: CellValue[][], r: number, c: number, player: PlayerId): number {
  let score = 0;
  // Prefer center early
  const centerDist = Math.abs(r - 7) + Math.abs(c - 7);
  score += Math.max(0, 14 - centerDist) * 0.5;

  for (const [dr, dc] of DIRS) {
    let own = 0;
    let opp = 0;
    for (let step = -4; step <= 4; step++) {
      if (step === 0) continue;
      const nr = r + dr * step;
      const nc = c + dc * step;
      if (!inBounds(nr, nc)) continue;
      const v = board[nr][nc];
      if (v === player) own++;
      else if (v !== null) opp++;
    }
    score += own * own * 3 + opp * opp * 2.5;
  }
  return score;
}

export function chooseBotSpots(board: CellValue[][], difficulty: Difficulty): Coord[] {
  const candidates: Array<{ spots: [Coord, Coord, Coord]; score: number }> = [];

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] !== null) continue;
      for (const [dr, dc] of DIRS) {
        const s1 = { r, c };
        const s2 = { r: r + dr, c: c + dc };
        const s3 = { r: r + 2 * dr, c: c + 2 * dc };
        if (
          inBounds(s2.r, s2.c) &&
          inBounds(s3.r, s3.c) &&
          board[s2.r][s2.c] === null &&
          board[s3.r][s3.c] === null
        ) {
          const s =
            scoreCellHeuristic(board, s1.r, s1.c, 'P2') +
            scoreCellHeuristic(board, s2.r, s2.c, 'P2') +
            scoreCellHeuristic(board, s3.r, s3.c, 'P2');
          candidates.push({ spots: [s1, s2, s3], score: s });
        }
      }
    }
  }

  if (candidates.length === 0) return [];
  candidates.sort((a, b) => b.score - a.score);

  if (difficulty === 'easy') {
    const pool = candidates.slice(0, Math.min(25, candidates.length));
    return pool[Math.floor(Math.random() * pool.length)].spots;
  }
  if (difficulty === 'medium') {
    const pool = candidates.slice(0, Math.min(6, candidates.length));
    return pool[Math.floor(Math.random() * pool.length)].spots;
  }
  return candidates[0].spots;
}

export function chooseBotBids(
  board: CellValue[][],
  spots: Coord[],
  availablePoints: number,
  difficulty: Difficulty
): [number, number, number] {
  if (availablePoints <= 3) return [1, 1, 1];

  const weights = spots.map((s) =>
    Math.max(1, scoreCellHeuristic(board, s.r, s.c, 'P2'))
  );

  if (difficulty === 'easy') {
    // Random split leaving 0-2 points unspent
    const spend = Math.max(3, availablePoints - Math.floor(Math.random() * 3));
    let rem = spend - 3;
    const bids: [number, number, number] = [1, 1, 1];
    while (rem > 0) {
      bids[Math.floor(Math.random() * 3)]++;
      rem--;
    }
    return bids;
  }

  const totalW = weights[0] + weights[1] + weights[2];
  const spend = difficulty === 'hard' ? availablePoints : Math.max(3, availablePoints - 1);
  const extra = spend - 3;
  const b0 = 1 + Math.round((weights[0] / totalW) * extra);
  const b1 = 1 + Math.round((weights[1] / totalW) * extra);
  let b2 = spend - b0 - b1;
  if (b2 < 1) {
    b2 = 1;
  }
  const sum = b0 + b1 + b2;
  if (sum > availablePoints) {
    return [1, 1, Math.max(1, availablePoints - 2)];
  }
  return [b0, b1, b2];
}
