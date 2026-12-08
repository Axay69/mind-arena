import { useEffect, useState, useCallback } from 'react';
import {
  Clock,
  HelpCircle,
  LogOut,
  RotateCcw,
  Delete,
  CornerDownLeft,
  Trophy,
  PenTool,
  Eraser,
} from 'lucide-react';
import {
  ALLOWED_SYMBOLS,
  EQUATION_LIGHTS_LENGTH,
  equationLightsModule,
  type CellStatus,
  type Difficulty,
  type EquationLightsState,
} from '@mind-arena/shared';
import { RulesModal } from './RulesModal';
import { BackgroundInkCanvas, NotesScratchpad } from './NotesScratchpad';

interface EquationLightsViewProps {
  onQuit: () => void;
}

function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const CELL_STYLES: Record<CellStatus, string> = {
  green: 'bg-green-500 border-green-400 text-slate-950',
  yellow: 'bg-yellow-400 border-yellow-300 text-slate-950',
  red: 'bg-red-500 border-red-400 text-white',
};

export function EquationLightsView({ onQuit }: EquationLightsViewProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [gameState, setGameState] = useState<EquationLightsState>(() =>
    equationLightsModule.initState({ difficulty: 'easy' })
  );
  const [slots, setSlots] = useState<string[]>(() =>
    Array(EQUATION_LIGHTS_LENGTH).fill('')
  );
  const [activeSlot, setActiveSlot] = useState(0);
  const [error, setError] = useState('');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [rulesOpen, setRulesOpen] = useState(false);

  // Notes state
  const [notesMode, setNotesMode] = useState(false);
  const [noteBoxes, setNoteBoxes] = useState<string[]>(() =>
    Array(EQUATION_LIGHTS_LENGTH).fill('')
  );
  const [focusedNoteIndex, setFocusedNoteIndex] = useState<number | null>(null);
  const [clearInkSignal, setClearInkSignal] = useState(0);

  const startNewGame = useCallback((diff: Difficulty) => {
    setDifficulty(diff);
    setGameState(equationLightsModule.initState({ difficulty: diff }));
    setSlots(Array(EQUATION_LIGHTS_LENGTH).fill(''));
    setActiveSlot(0);
    setError('');
    setElapsedSec(0);
  }, []);

  // Clear note boxes when Notes mode is turned off
  useEffect(() => {
    if (!notesMode) {
      setNoteBoxes(Array(EQUATION_LIGHTS_LENGTH).fill(''));
      setFocusedNoteIndex(null);
    }
  }, [notesMode]);

  // Live timer while playing
  useEffect(() => {
    if (gameState.status !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - gameState.startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameState.status, gameState.startedAt]);

  const handleSymbol = useCallback(
    (sym: string) => {
      // If a note box is focused, type into the note box instead of the main guess row
      if (notesMode && focusedNoteIndex !== null) {
        setNoteBoxes((prev) => {
          const next = [...prev];
          const curr = next[focusedNoteIndex] ?? '';
          if (curr.length < 4) {
            next[focusedNoteIndex] = curr + sym;
          }
          return next;
        });
        return;
      }

      if (gameState.status !== 'playing') return;
      setError('');
      setSlots((prev) => {
        const next = [...prev];
        next[activeSlot] = sym;
        return next;
      });
      setActiveSlot((prev) => Math.min(EQUATION_LIGHTS_LENGTH - 1, prev + 1));
    },
    [notesMode, focusedNoteIndex, gameState.status, activeSlot]
  );

  const handleBackspace = useCallback(() => {
    if (notesMode && focusedNoteIndex !== null) {
      setNoteBoxes((prev) => {
        const next = [...prev];
        next[focusedNoteIndex] = (next[focusedNoteIndex] ?? '').slice(0, -1);
        return next;
      });
      return;
    }

    if (gameState.status !== 'playing') return;
    setError('');
    setSlots((prev) => {
      const next = [...prev];
      if (next[activeSlot]) {
        next[activeSlot] = '';
      } else if (activeSlot > 0) {
        next[activeSlot - 1] = '';
        setActiveSlot(activeSlot - 1);
      }
      return next;
    });
  }, [notesMode, focusedNoteIndex, gameState.status, activeSlot]);

  const handleClearRow = useCallback(() => {
    if (notesMode && focusedNoteIndex !== null) {
      setNoteBoxes((prev) => {
        const next = [...prev];
        next[focusedNoteIndex] = '';
        return next;
      });
      return;
    }

    if (gameState.status !== 'playing') return;
    setError('');
    setSlots(Array(EQUATION_LIGHTS_LENGTH).fill(''));
    setActiveSlot(0);
  }, [notesMode, focusedNoteIndex, gameState.status]);

  const handleSubmit = useCallback(() => {
    if (gameState.status !== 'playing') return;
    const guess = slots.join('');
    const check = equationLightsModule.validateMove(gameState, { guess });
    if (!check.valid) {
      setError(check.error ?? 'Invalid guess');
      return;
    }
    const next = equationLightsModule.applyMove(gameState, { guess });
    setGameState(next);
    setSlots(Array(EQUATION_LIGHTS_LENGTH).fill(''));
    setActiveSlot(0);
    setError('');
  }, [gameState, slots]);

  // Physical keyboard support (disabled when typing in Notes inputs)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (rulesOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveSlot((s) => Math.max(0, s - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveSlot((s) => Math.min(EQUATION_LIGHTS_LENGTH - 1, s + 1));
      } else if ((ALLOWED_SYMBOLS as readonly string[]).includes(e.key)) {
        e.preventDefault();
        handleSymbol(e.key);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [rulesOpen, handleSubmit, handleBackspace, handleSymbol]);

  // Determine symbols that are confirmed ruled-out (only ever Red, never Green/Yellow)
  const ruledOutSymbols = new Set<string>();
  const validSeenSymbols = new Set<string>();
  for (const row of gameState.guesses) {
    for (let i = 0; i < row.guess.length; i++) {
      const ch = row.guess[i];
      const st = row.feedback[i];
      if (st === 'green' || st === 'yellow') {
        validSeenSymbols.add(ch);
        ruledOutSymbols.delete(ch);
      } else if (st === 'red' && !validSeenSymbols.has(ch)) {
        ruledOutSymbols.add(ch);
      }
    }
  }

  const totalVisibleRows =
    gameState.guesses.length + (gameState.status === 'playing' ? 1 : 0);

  return (
    <div
      className="relative min-h-[calc(100vh-3.5rem)] transition-colors"
      style={
        notesMode
          ? {
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }
          : undefined
      }
    >
      {/* Background freehand drawing canvas when Notes mode is ON */}
      <BackgroundInkCanvas open={notesMode} clearSignal={clearInkSignal} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6 pointer-events-none">
        {/* Top HUD */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1 className="text-xl font-bold text-white">Equation Lights</h1>
            <p className="text-xs text-slate-400">9 cells • Follow BODMAS</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-sm text-cyan-400">
              <Clock className="w-4 h-4" />
              <span>{formatTime(elapsedSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => setNotesMode((v) => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition cursor-pointer ${
                notesMode
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-300'
                  : 'border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200'
              }`}
            >
              <PenTool className="w-4 h-4" />
              Notes
            </button>

            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 text-sm text-slate-200 transition cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              Rules
            </button>

            <button
              type="button"
              onClick={onQuit}
              className="flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 text-sm text-red-300 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Quit
            </button>
          </div>
        </div>

        {/* Difficulty Selector */}
        <div className="pointer-events-auto flex items-center justify-between gap-2 mb-5 rounded-xl border border-slate-800 bg-slate-900/70 p-2">
          <div className="flex gap-1.5">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => startNewGame(diff)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition cursor-pointer ${
                  difficulty === diff
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => startNewGame(difficulty)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Puzzle
          </button>
        </div>

        {/* Progressive 9-Cell Guess Grid */}
        <div className="pointer-events-auto space-y-2 mb-5">
          {Array.from({ length: totalVisibleRows }).map((_, rowIdx) => {
            const submitted = gameState.guesses[rowIdx];
            const isCurrent = rowIdx === gameState.guesses.length && gameState.status === 'playing';
            const chars = submitted ? submitted.guess.split('') : slots;

            return (
              <div
                key={rowIdx}
                className={`grid grid-cols-9 gap-1.5 sm:gap-2 rounded-xl p-1 transition ${
                  isCurrent ? 'ring-1 ring-cyan-400/40 bg-slate-900/60' : ''
                }`}
              >
                {chars.map((ch, colIdx) => {
                  const status = submitted?.feedback[colIdx];
                  const isFocused = isCurrent && focusedNoteIndex === null && colIdx === activeSlot;
                  const cellClass = status
                    ? CELL_STYLES[status]
                    : isFocused
                    ? 'bg-slate-800 border-cyan-400 text-white ring-1 ring-cyan-400/50'
                    : ch
                    ? 'bg-slate-900/80 border-slate-700/80 text-white'
                    : 'bg-slate-900/80 border-slate-700/80 text-slate-400';

                  return (
                    <button
                      key={colIdx}
                      type="button"
                      disabled={!isCurrent}
                      onClick={() => {
                        if (!isCurrent) return;
                        setFocusedNoteIndex(null);
                        setActiveSlot(colIdx);
                      }}
                      className={`aspect-square rounded-lg border-2 flex items-center justify-center font-mono text-lg sm:text-xl font-bold transition-all ${
                        isCurrent ? 'cursor-pointer' : 'cursor-default'
                      } ${cellClass}`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Error / Result Banner */}
        {error && <p className="text-center text-sm text-red-400 mb-3">{error}</p>}

        {gameState.status === 'won' && (
          <div className="pointer-events-auto mb-5 rounded-xl border border-green-500/40 bg-green-500/10 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-green-400 shrink-0" />
              <div>
                <p className="font-bold text-white">
                  Solved in {gameState.guesses.length} attempts ({formatTime(elapsedSec)})!
                </p>
                <p className="text-xs text-slate-300">
                  Secret equation:{' '}
                  <span className="font-mono font-bold text-amber-300">{gameState.secret}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startNewGame(difficulty)}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 text-xs transition cursor-pointer"
            >
              Play Again
            </button>
          </div>
        )}

        {/* Neutral Virtual Keypad (ruled-out Red symbols dimmed, no strikethrough) */}
        <div className="pointer-events-auto rounded-xl border border-slate-800 bg-slate-900/85 p-3 space-y-2">
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => {
              const ruledOut = ruledOutSymbols.has(digit);
              return (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleSymbol(digit)}
                  title={ruledOut ? 'Ruled out (still clickable)' : undefined}
                  className={`py-2.5 rounded-lg border font-mono font-bold text-sm transition cursor-pointer ${
                    ruledOut
                      ? 'border-slate-800 bg-slate-950/60 text-slate-600 opacity-40 hover:opacity-75'
                      : 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  {digit}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5">
            {['+', '-', '*', '/', '^', '(', ')', '='].map((op) => {
              const ruledOut = ruledOutSymbols.has(op);
              return (
                <button
                  key={op}
                  type="button"
                  onClick={() => handleSymbol(op)}
                  title={ruledOut ? 'Ruled out (still clickable)' : undefined}
                  className={`py-2.5 rounded-lg border font-mono font-bold text-sm transition cursor-pointer ${
                    ruledOut
                      ? 'border-slate-800 bg-slate-950/60 text-slate-600 opacity-40 hover:opacity-75'
                      : 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-amber-300'
                  }`}
                >
                  {op}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleClearRow}
              className="py-2.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition cursor-pointer"
              aria-label="Clear row"
              title="Clear row"
            >
              <Eraser className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleBackspace}
              className="py-2.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition cursor-pointer"
              aria-label="Backspace"
              title="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="py-2.5 rounded-lg border border-amber-400 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold flex items-center justify-center transition cursor-pointer"
              aria-label="Submit guess"
              title="Submit guess"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic 9-box Notes Scratchpad */}
        <div className="pointer-events-auto">
          <NotesScratchpad
            open={notesMode}
            noteBoxes={noteBoxes}
            focusedNoteIndex={focusedNoteIndex}
            onFocusNote={(idx) => setFocusedNoteIndex(idx)}
            onChangeNote={(idx, val) => {
              setNoteBoxes((prev) => {
                const next = [...prev];
                next[idx] = val;
                return next;
              });
            }}
            onClearInk={() => setClearInkSignal((s) => s + 1)}
          />
        </div>

        <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
      </div>
    </div>
  );
}
