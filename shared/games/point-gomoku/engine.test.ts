import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  countExactFiveLines,
  createEmptyBoard,
  createInitialState,
  isConsecutiveThree,
  resolveRound,
  validateBids,
} from './engine.ts';

describe('Point Gomoku Engine', () => {
  it('validates 3 consecutive empty spots in H, V, and Diagonal', () => {
    const board = createEmptyBoard();
    assert.equal(isConsecutiveThree(board, [{ r: 7, c: 6 }, { r: 7, c: 7 }, { r: 7, c: 8 }]), true);
    assert.equal(isConsecutiveThree(board, [{ r: 5, c: 5 }, { r: 6, c: 6 }, { r: 7, c: 7 }]), true);
    assert.equal(isConsecutiveThree(board, [{ r: 0, c: 0 }, { r: 0, c: 2 }, { r: 0, c: 3 }]), false);
  });

  it('validates bids (min 1 per spot, sum <= available)', () => {
    assert.equal(validateBids([5, 3, 2], 10).valid, true);
    assert.equal(validateBids([0, 5, 5], 10).valid, false);
    assert.equal(validateBids([6, 3, 2], 10).valid, false);
  });

  it('resolves ties in favor of non-chooser and calculates half carryover', () => {
    const s0 = createInitialState('pass-and-play', 'medium');
    s0.selectedSpots = [{ r: 7, c: 6 }, { r: 7, c: 7 }, { r: 7, c: 8 }];
    s0.p1Bids = [5, 3, 1]; // spent 9 -> 1 unspent -> floor(1/2)=0 -> next 10
    s0.p2Bids = [2, 3, 4]; // spent 9 -> 1 unspent -> next 10
    const s1 = resolveRound(s0);
    assert.equal(s1.board[7][6], 'P1'); // 5 > 2
    assert.equal(s1.board[7][7], 'P2'); // tie 3==3 goes to non-chooser P2
    assert.equal(s1.board[7][8], 'P2'); // 4 > 1
    assert.equal(s1.points.P1, 10);
    assert.equal(s1.points.P2, 10);
  });

  it('counts exact 5-in-a-row as win and ignores 6+ overlines', () => {
    const board = createEmptyBoard();
    for (let c = 0; c < 5; c++) board[0][c] = 'P1';
    assert.equal(countExactFiveLines(board, 'P1'), 1);

    // Add 6th stone -> overline, should NOT count as exact 5
    board[0][5] = 'P1';
    assert.equal(countExactFiveLines(board, 'P1'), 0);
  });
});
