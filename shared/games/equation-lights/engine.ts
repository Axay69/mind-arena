import { Difficulty, GameModule, GameResult } from '../../types/game';
import {
  ALLOWED_SYMBOLS,
  EQUATION_LIGHTS_LENGTH,
  equationLightsConfig,
} from './config';
import { CellStatus, EquationLightsMove, EquationLightsState } from './types';

const ALLOWED_SET = new Set<string>(ALLOWED_SYMBOLS);
const OPERATORS = new Set(['+', '-', '*', '/', '^']);

/**
 * Evaluates an arithmetic expression string following full BODMAS:
 * Brackets (), Orders ^, Division/Multiplication / *, Addition/Subtraction + -.
 * Returns null if syntactically invalid, has leading zeros, or divides by zero.
 */
export function evaluateExpression(expr: string): number | null {
  if (!expr || expr.length === 0) return null;

  let pos = 0;

  function parseExpr(): number | null {
    let left = parseTerm();
    if (left === null) return null;
    while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
      const op = expr[pos++];
      const right = parseTerm();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number | null {
    let left = parsePower();
    if (left === null) return null;
    while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/')) {
      const op = expr[pos++];
      const right = parsePower();
      if (right === null) return null;
      if (op === '/') {
        if (right === 0 || left % right !== 0) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parsePower(): number | null {
    const base = parseFactor();
    if (base === null) return null;
    if (pos < expr.length && expr[pos] === '^') {
      pos++;
      const exp = parsePower();
      if (exp === null || exp < 0 || exp > 12 || (base === 0 && exp === 0)) return null;
      const val = Math.pow(base, exp);
      if (!Number.isFinite(val) || !Number.isInteger(val)) return null;
      return val;
    }
    return base;
  }

  function parseFactor(): number | null {
    if (pos >= expr.length) return null;
    if (expr[pos] === '(') {
      pos++;
      const val = parseExpr();
      if (val === null || pos >= expr.length || expr[pos] !== ')') return null;
      pos++;
      return val;
    }
    if (expr[pos] >= '0' && expr[pos] <= '9') {
      let numStr = '';
      while (pos < expr.length && expr[pos] >= '0' && expr[pos] <= '9') {
        numStr += expr[pos++];
      }
      if (numStr.length > 1 && numStr.startsWith('0')) return null;
      return Number(numStr);
    }
    return null;
  }

  const result = parseExpr();
  if (result === null || pos !== expr.length || !Number.isFinite(result)) {
    return null;
  }
  return result;
}

/**
 * Validates that a 9-cell string is a mathematically valid secret equation.
 */
export function isValidSecretEquation(eq: string): boolean {
  if (eq.length !== EQUATION_LIGHTS_LENGTH) return false;
  for (const ch of eq) {
    if (!ALLOWED_SET.has(ch)) return false;
  }
  const parts = eq.split('=');
  if (parts.length !== 2) return false;
  const [lhs, rhs] = parts;
  // Ensure no empty side and no leading operator
  if (!lhs || !rhs || OPERATORS.has(lhs[0]) || OPERATORS.has(rhs[0])) return false;
  const leftVal = evaluateExpression(lhs);
  const rightVal = evaluateExpression(rhs);
  return leftVal !== null && rightVal !== null && leftVal === rightVal;
}

/**
 * Frequency-aware Wordle evaluator.
 * - green: exact symbol at exact position
 * - yellow: symbol exists in secret at another position (respecting remaining count)
 * - red: absent or excess duplicate
 */
export function evaluateGuess(secret: string, guess: string): CellStatus[] {
  const result: CellStatus[] = new Array(EQUATION_LIGHTS_LENGTH).fill('red');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < EQUATION_LIGHTS_LENGTH; i++) {
    if (guess[i] === secret[i]) {
      result[i] = 'green';
    } else {
      remaining[secret[i]] = (remaining[secret[i]] ?? 0) + 1;
    }
  }

  for (let i = 0; i < EQUATION_LIGHTS_LENGTH; i++) {
    if (result[i] === 'green') continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = 'yellow';
      remaining[ch] -= 1;
    }
  }

  return result;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a random valid 9-cell secret equation for the given difficulty.
 */
export function generateSecretEquation(difficulty: Difficulty): string {
  for (let attempt = 0; attempt < 8000; attempt++) {
    let candidate = '';

    if (difficulty === 'easy') {
      // Single operation: +, -, *, /
      const op = ['+', '-', '*', '/'][randInt(0, 3)];
      if (op === '+') {
        const a = randInt(10, 99);
        const b = randInt(10, 99);
        candidate = `${a}+${b}=${a + b}`;
      } else if (op === '-') {
        const a = randInt(100, 199);
        const b = randInt(10, 99);
        candidate = `${a}-${b}=${a - b}`;
      } else if (op === '*') {
        const a = randInt(10, 49);
        const b = randInt(10, 49);
        candidate = `${a}*${b}=${a * b}`;
      } else {
        const b = randInt(10, 25);
        const c = randInt(10, 25);
        candidate = `${b * c}/${b}=${c}`;
      }
    } else if (difficulty === 'medium') {
      // Two operations following BODMAS (* or / with + or -)
      const highOp = Math.random() < 0.5 ? '*' : '/';
      const lowOp = Math.random() < 0.5 ? '+' : '-';
      const highFirst = Math.random() < 0.5;

      if (highOp === '*') {
        const a = randInt(2, 19);
        const b = randInt(2, 19);
        const c = randInt(1, 30);
        const prod = a * b;
        if (highFirst) {
          const rhs = lowOp === '+' ? prod + c : prod - c;
          if (rhs >= 0) candidate = `${a}*${b}${lowOp}${c}=${rhs}`;
        } else {
          const rhs = lowOp === '+' ? c + prod : c - prod;
          if (rhs >= 0) candidate = `${c}${lowOp}${a}*${b}=${rhs}`;
        }
      } else {
        const b = randInt(2, 12);
        const q = randInt(2, 19);
        const a = b * q;
        const c = randInt(1, 30);
        if (highFirst) {
          const rhs = lowOp === '+' ? q + c : q - c;
          if (rhs >= 0) candidate = `${a}/${b}${lowOp}${c}=${rhs}`;
        } else {
          const rhs = lowOp === '+' ? c + q : c - q;
          if (rhs >= 0) candidate = `${c}${lowOp}${a}/${b}=${rhs}`;
        }
      }
    } else {
      // Hard: Brackets () and/or Orders ^ with BODMAS
      const pattern = randInt(0, 2);
      if (pattern === 0) {
        // (a+b)/c=d or (a-b)*c=d
        const innerOp = Math.random() < 0.5 ? '+' : '-';
        const outerOp = Math.random() < 0.5 ? '*' : '/';
        const a = randInt(2, 15);
        const b = randInt(1, 9);
        const inner = innerOp === '+' ? a + b : a - b;
        if (inner > 0) {
          const c = randInt(1, 9);
          if (outerOp === '*') {
            candidate = `(${a}${innerOp}${b})*${c}=${inner * c}`;
          } else if (inner % c === 0) {
            candidate = `(${a}${innerOp}${b})/${c}=${inner / c}`;
          }
        }
      } else if (pattern === 1) {
        // a^b+c=d or a^b-c=d
        const base = randInt(2, 9);
        const exp = randInt(2, 5);
        const powVal = Math.pow(base, exp);
        const op = Math.random() < 0.5 ? '+' : '-';
        const c = randInt(10, 50);
        const rhs = op === '+' ? powVal + c : powVal - c;
        if (rhs >= 0) candidate = `${base}^${exp}${op}${c}=${rhs}`;
      } else {
        // a^b+c^d=e
        const b1 = randInt(2, 5);
        const e1 = randInt(2, 3);
        const b2 = randInt(2, 9);
        const e2 = randInt(0, 2);
        const rhs = Math.pow(b1, e1) + Math.pow(b2, e2);
        candidate = `${b1}^${e1}+${b2}^${e2}=${rhs}`;
      }
    }

    if (candidate.length === EQUATION_LIGHTS_LENGTH && isValidSecretEquation(candidate)) {
      return candidate;
    }
  }

  const fallbacks: Record<Difficulty, string> = {
    easy: '48+75=123',
    medium: '72/8+6=15',
    hard: '(8+4)/3=4',
  };
  return fallbacks[difficulty];
}

export const equationLightsModule: GameModule<EquationLightsState, EquationLightsMove> = {
  config: equationLightsConfig,

  initState(options) {
    const difficulty = options?.difficulty ?? 'easy';
    const secret = options?.secret ?? generateSecretEquation(difficulty);
    return {
      difficulty,
      secret,
      guesses: [],
      maxAttempts: 0, // unlimited progressive rows
      status: 'playing',
      startedAt: Date.now(),
    };
  },

  validateMove(state, move) {
    if (state.status !== 'playing') {
      return { valid: false, error: 'Game is already finished.' };
    }
    if (!move.guess || move.guess.length !== EQUATION_LIGHTS_LENGTH) {
      return { valid: false, error: `Guess must be exactly ${EQUATION_LIGHTS_LENGTH} symbols.` };
    }
    for (const ch of move.guess) {
      if (!ALLOWED_SET.has(ch)) {
        return { valid: false, error: `Invalid symbol "${ch}".` };
      }
    }
    return { valid: true };
  },

  applyMove(state, move) {
    const feedback = evaluateGuess(state.secret, move.guess);
    const guesses = [...state.guesses, { guess: move.guess, feedback }];
    const isWin = feedback.every((c) => c === 'green');

    return {
      ...state,
      guesses,
      status: isWin ? 'won' : 'playing',
      finishedAt: isWin ? Date.now() : undefined,
    };
  },

  getResult(state): GameResult {
    const elapsedSeconds = state.finishedAt
      ? Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000))
      : undefined;
    return {
      finished: state.status !== 'playing',
      won: state.status === 'won',
      attempts: state.guesses.length,
      elapsedSeconds,
    };
  },
};
