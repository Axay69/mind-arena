import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateExpression,
  evaluateGuess,
  generateSecretEquation,
  isValidSecretEquation,
  equationLightsModule,
} from './engine.ts';

describe('Equation Lights Engine', () => {
  it('evaluates arithmetic expressions with full BODMAS including brackets', () => {
    assert.equal(evaluateExpression('2+3*4'), 14);
    assert.equal(evaluateExpression('(8+4)/3'), 4);
    assert.equal(evaluateExpression('2^3+8^0'), 9);
    assert.equal(evaluateExpression('12/3-2'), 2);
    assert.equal(evaluateExpression('05+1'), null); // leading zero invalid
    assert.equal(evaluateExpression('5/0'), null); // div by zero invalid
  });

  it('validates 9-cell secret equations', () => {
    assert.equal(isValidSecretEquation('48+75=123'), true);
    assert.equal(isValidSecretEquation('72/8+6=15'), true);
    assert.equal(isValidSecretEquation('(8+4)/3=4'), true);
    assert.equal(isValidSecretEquation('45+55=101'), false);
    assert.equal(isValidSecretEquation('1+2=3'), false); // not 9 chars
  });

  it('handles duplicate symbols accurately in Wordle feedback', () => {
    // Secret has one '7' at index 0; guess has two '7's
    const feedback = evaluateGuess('7+12=19+0', '77+12=190');
    assert.equal(feedback[0], 'green');
    assert.equal(feedback[1], 'red'); // extra 7 must be red
  });

  it('generates valid 9-cell equations for all difficulties', () => {
    for (const diff of ['easy', 'medium', 'hard'] as const) {
      const eq = generateSecretEquation(diff);
      assert.equal(eq.length, 9, `Expected 9 chars for ${diff}, got ${eq}`);
      assert.equal(isValidSecretEquation(eq), true, `Invalid equation ${eq} for ${diff}`);
    }
  });

  it('allows non-equation probes as guesses and detects wins', () => {
    const state0 = equationLightsModule.initState({ secret: '48+75=123' });
    const invalidLen = equationLightsModule.validateMove(state0, { guess: '123' });
    assert.equal(invalidLen.valid, false);

    const probe = equationLightsModule.validateMove(state0, { guess: '123456789' });
    assert.equal(probe.valid, true);

    const state1 = equationLightsModule.applyMove(state0, { guess: '48+75=123' });
    assert.equal(state1.status, 'won');
    assert.equal(equationLightsModule.getResult(state1).won, true);
  });
});
