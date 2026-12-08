import {
  COLOR_LINK_SIZE,
  MIN_PATH_LENGTH,
  PIECE_LETTERS,
  WINNING_ROUND_POINTS,
  type MarkerLetter,
  type PieceLetter,
} from './config';
import { COLOR_LINK_MAPS } from './maps';
import {
  CellContent,
  ColorLinkState,
  Coord,
  PlayerId,
  PlayMode,
} from './types';

export function createRoundState(
  mapIndex: number,
  round: number,
  firstPlayer: PlayerId,
  scores: Record<PlayerId, number>,
  mode: PlayMode
): ColorLinkState {
  const map = COLOR_LINK_MAPS[mapIndex % COLOR_LINK_MAPS.length];
  const board: CellContent[][] = Array.from({ length: COLOR_LINK_SIZE }, () =>
    Array.from({ length: COLOR_LINK_SIZE }, () => ({ type: 'empty' }))
  );

  for (const w of map.walls) {
    board[w.r][w.c] = { type: 'wall' };
  }
  for (const p of map.presetPieces) {
    board[p.r][p.c] = { type: 'piece', letter: p.letter };
  }

  return {
    board,
    mapId: map.id,
    mapName: map.name,
    round,
    firstPlayer,
    currentTurn: firstPlayer,
    turnNumber: 1,
    placementsThisTurn: [],
    requiredPlacements: 1, // Opening turn places 1 piece
    scores: { ...scores },
    mode,
    phase: 'playing',
    challenger: null,
    defender: null,
    roundWinner: null,
    roundMessage: null,
    provenPaths: {},
  };
}

export function getPiecePositions(
  board: CellContent[][]
): Record<string, Coord[]> {
  const map: Record<string, Coord[]> = {};
  for (let r = 0; r < COLOR_LINK_SIZE; r++) {
    for (let c = 0; c < COLOR_LINK_SIZE; c++) {
      const cell = board[r][c];
      if (cell.type === 'piece') {
        if (!map[cell.letter]) map[cell.letter] = [];
        map[cell.letter].push({ r, c });
      }
    }
  }
  return map;
}

export function isAdjacent(a: Coord, b: Coord): boolean {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}

export function coordKey(c: Coord): string {
  return `${c.r},${c.c}`;
}

/**
 * Validates that every active letter on the board has a valid, non-crossing
 * orthogonal path of length >= 6 squares.
 */
export function isValidProvenSolution(
  board: CellContent[][],
  paths: Record<string, Coord[]>
): { valid: boolean; reason?: string } {
  const positions = getPiecePositions(board);
  const activeLetters = Object.keys(positions);
  const usedCells = new Set<string>();

  for (const letter of activeLetters) {
    const pts = positions[letter];
    const path = paths[letter];
    if (!path || path.length < MIN_PATH_LENGTH) {
      return {
        valid: false,
        reason: `${letter} needs at least ${MIN_PATH_LENGTH} squares.`,
      };
    }

    // Check start/end
    const first = path[0];
    const last = path[path.length - 1];
    if (pts.length === 2) {
      const matchForward =
        first.r === pts[0].r && first.c === pts[0].c &&
        last.r === pts[1].r && last.c === pts[1].c;
      const matchReverse =
        first.r === pts[1].r && first.c === pts[1].c &&
        last.r === pts[0].r && last.c === pts[0].c;
      if (!matchForward && !matchReverse) {
        return { valid: false, reason: `${letter} path must connect both ${letter} pieces.` };
      }
    } else if (pts.length === 1) {
      const startsAtPiece = first.r === pts[0].r && first.c === pts[0].c;
      const endsAtEmpty = board[last.r][last.c].type === 'empty';
      if (!startsAtPiece || !endsAtEmpty) {
        return {
          valid: false,
          reason: `Lone ${letter} must start on ${letter} and end on an empty square.`,
        };
      }
    }

    // Check adjacency, walls, and no-crossing
    for (let i = 0; i < path.length; i++) {
      const curr = path[i];
      if (board[curr.r][curr.c].type === 'wall') {
        return { valid: false, reason: `${letter} path crosses a wall.` };
      }
      if (i > 0 && !isAdjacent(path[i - 1], curr)) {
        return { valid: false, reason: `${letter} path must be orthogonal.` };
      }
      // Intermediate cells cannot be other pieces
      if (i > 0 && i < path.length - 1 && board[curr.r][curr.c].type === 'piece') {
        return { valid: false, reason: `${letter} path cannot pass through another piece.` };
      }
      const key = coordKey(curr);
      if (usedCells.has(key)) {
        return { valid: false, reason: `Paths cannot cross or overlap.` };
      }
      usedCells.add(key);
    }
  }

  return { valid: true };
}

export function awardRoundPoint(
  state: ColorLinkState,
  winner: PlayerId,
  message: string
): ColorLinkState {
  const nextScores = {
    ...state.scores,
    [winner]: state.scores[winner] + 1,
  };
  const matchOver = nextScores[winner] >= WINNING_ROUND_POINTS;
  return {
    ...state,
    scores: nextScores,
    roundWinner: winner,
    roundMessage: message,
    phase: matchOver ? 'match_over' : 'round_over',
  };
}

/**
 * Simple AI placement: picks required number of open cells using available letters.
 */
export function botPickPlacements(
  state: ColorLinkState
): Array<{ r: number; c: number; letter: PieceLetter }> {
  const counts = getPiecePositions(state.board);
  const availableLetters = PIECE_LETTERS.filter(
    (l) => (counts[l]?.length ?? 0) < 2
  );
  const emptyCells: Coord[] = [];
  for (let r = 0; r < COLOR_LINK_SIZE; r++) {
    for (let c = 0; c < COLOR_LINK_SIZE; c++) {
      if (state.board[r][c].type === 'empty') {
        emptyCells.push({ r, c });
      }
    }
  }

  const picks: Array<{ r: number; c: number; letter: PieceLetter }> = [];
  const usedLetters = new Set<MarkerLetter>();

  for (let i = 0; i < state.requiredPlacements; i++) {
    const letterPool = availableLetters.filter((l) => !usedLetters.has(l));
    if (letterPool.length === 0 || emptyCells.length === 0) break;

    const letter = letterPool[Math.floor(Math.random() * letterPool.length)];
    const cellIdx = Math.floor(Math.random() * emptyCells.length);
    const cell = emptyCells.splice(cellIdx, 1)[0];
    usedLetters.add(letter);
    picks.push({ r: cell.r, c: cell.c, letter });
  }

  return picks;
}
