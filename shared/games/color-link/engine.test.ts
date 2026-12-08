import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRoundState, isValidProvenSolution } from './engine.ts';

describe('Color Link Engine', () => {
  it('validates a non-crossing 6+ square path between a pair', () => {
    const state = createRoundState(5, 1, 'P1', { P1: 0, P2: 0 }, 'pass-and-play');
    state.board[0][0] = { type: 'piece', letter: 'A' };
    state.board[0][5] = { type: 'piece', letter: 'A' };

    const valid = isValidProvenSolution(state.board, {
      A: [
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 },
        { r: 0, c: 5 },
      ],
    });
    assert.equal(valid.valid, true);
  });

  it('rejects paths shorter than 6 squares', () => {
    const state = createRoundState(5, 1, 'P1', { P1: 0, P2: 0 }, 'pass-and-play');
    state.board[0][0] = { type: 'piece', letter: 'A' };
    state.board[0][2] = { type: 'piece', letter: 'A' };

    const res = isValidProvenSolution(state.board, {
      A: [
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
      ],
    });
    assert.equal(res.valid, false);
  });
});
