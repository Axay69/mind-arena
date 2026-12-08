import { useEffect, useState } from 'react';
import {
  Bot,
  Eye,
  HelpCircle,
  LogOut,
  RotateCcw,
  Trophy,
  Users,
  Plus,
  Minus,
} from 'lucide-react';
import {
  BOARD_SIZE,
  MIN_BID_PER_SPOT,
  chooseBotBids,
  chooseBotSpots,
  createInitialState,
  isConsecutiveThree,
  resolveRound,
  validateBids,
  type Coord,
  type Difficulty,
  type PlayMode,
  type PointGomokuState,
} from '@mind-arena/shared';
import { PointGomokuRulesModal } from './RulesModal';

interface PointGomokuViewProps {
  onQuit: () => void;
}

const STORAGE_KEY = 'mind_arena_point_gomoku_v1';

function loadSavedState(): PointGomokuState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PointGomokuState;
  } catch {
    return null;
  }
}

export function PointGomokuView({ onQuit }: PointGomokuViewProps) {
  const [state, setState] = useState<PointGomokuState>(
    () => loadSavedState() ?? createInitialState('vs-bot', 'medium')
  );
  const [bids, setBids] = useState<[number, number, number]>([1, 1, 1]);
  const [hoveredSpot, setHoveredSpot] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [rulesOpen, setRulesOpen] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  function startNewGame(mode: PlayMode, difficulty: Difficulty) {
    setState(createInitialState(mode, difficulty));
    setBids([1, 1, 1]);
    setError('');
  }

  // Bot picking phase
  useEffect(() => {
    if (state.mode === 'vs-bot' && state.phase === 'picking' && state.chooser === 'P2') {
      const timer = window.setTimeout(() => {
        const spots = chooseBotSpots(state.board, state.difficulty);
        if (spots.length === 3) {
          setState((prev) => ({
            ...prev,
            selectedSpots: spots,
            phase: 'bidding_p1',
          }));
          setBids([1, 1, 1]);
        }
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [state.mode, state.phase, state.chooser, state.board, state.difficulty]);

  function handleCellClick(r: number, c: number) {
    if (state.phase !== 'picking') return;
    if (state.mode === 'vs-bot' && state.chooser === 'P2') return;
    if (state.board[r][c] !== null) return;

    setError('');
    const existingIdx = state.selectedSpots.findIndex((s) => s.r === r && s.c === c);
    if (existingIdx !== -1) {
      setState((prev) => ({
        ...prev,
        selectedSpots: prev.selectedSpots.filter((_, i) => i !== existingIdx),
      }));
      return;
    }

    if (state.selectedSpots.length >= 3) {
      setError('You already selected 3 spots. Click a badged spot to deselect it.');
      return;
    }

    const nextSpots = [...state.selectedSpots, { r, c }];
    setState((prev) => ({ ...prev, selectedSpots: nextSpots }));
  }

  function confirmSpots() {
    if (!isConsecutiveThree(state.board, state.selectedSpots)) {
      setError('Select 3 empty, consecutive intersections in a straight line (H, V, or D).');
      return;
    }
    setError('');
    setBids([1, 1, 1]);
    setState((prev) => ({ ...prev, phase: 'bidding_p1' }));
  }

  const activeBidder = state.phase === 'bidding_p2' ? 'P2' : 'P1';
  const availablePoints = state.points[activeBidder];
  const totalBid = bids[0] + bids[1] + bids[2];
  const remaining = availablePoints - totalBid;

  function adjustBid(idx: 0 | 1 | 2, delta: number) {
    setError('');
    setBids((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      const target = next[idx] + delta;
      if (target < MIN_BID_PER_SPOT) return prev;
      const newSum = next[0] + next[1] + next[2] - next[idx] + target;
      if (newSum > availablePoints) return prev;
      next[idx] = target;
      return next;
    });
  }

  function maxBid(idx: 0 | 1 | 2) {
    if (remaining <= 0) return;
    setError('');
    setBids((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] += remaining;
      return next;
    });
  }

  function clearBid(idx: 0 | 1 | 2) {
    setError('');
    setBids((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = MIN_BID_PER_SPOT;
      return next;
    });
  }

  function submitBid() {
    const check = validateBids(bids, availablePoints);
    if (!check.valid) {
      setError(check.error ?? 'Invalid bid.');
      return;
    }
    setError('');

    if (state.phase === 'bidding_p1') {
      if (state.mode === 'vs-bot') {
        const botBids = chooseBotBids(
          state.board,
          state.selectedSpots,
          state.points.P2,
          state.difficulty
        );
        const ready: PointGomokuState = {
          ...state,
          p1Bids: bids,
          p2Bids: botBids,
        };
        setState(resolveRound(ready));
      } else {
        setState((prev) => ({
          ...prev,
          p1Bids: bids,
          phase: 'privacy_curtain',
        }));
      }
    } else if (state.phase === 'bidding_p2') {
      const ready: PointGomokuState = {
        ...state,
        p2Bids: bids,
      };
      setState(resolveRound(ready));
    }
  }

  function nextRound() {
    setBids([1, 1, 1]);
    setError('');
    setState((prev) => ({
      ...prev,
      round: prev.round + 1,
      chooser: prev.chooser === 'P1' ? 'P2' : 'P1',
      phase: 'picking',
      selectedSpots: [],
      p1Bids: null,
      p2Bids: null,
    }));
  }

  const p2Label = state.mode === 'vs-bot' ? `Bot (${state.difficulty})` : 'Player 2';

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Point Gomoku</h1>
          <p className="text-xs text-slate-400">
            15×15 • Exact 5 wins (6+ overline invalid) • Round {state.round}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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

      {/* Mode & Difficulty Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 rounded-xl border border-slate-800 bg-slate-900/70 p-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => startNewGame('vs-bot', state.difficulty)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              state.mode === 'vs-bot'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            Vs Bot
          </button>
          <button
            type="button"
            onClick={() => startNewGame('pass-and-play', state.difficulty)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              state.mode === 'pass-and-play'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Pass &amp; Play
          </button>

          {state.mode === 'vs-bot' && (
            <div className="flex gap-1 ml-2 pl-2 border-l border-slate-800">
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => startNewGame('vs-bot', d)}
                  className={`px-2.5 py-1 rounded-md text-xs capitalize transition cursor-pointer ${
                    state.difficulty === d
                      ? 'bg-slate-800 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => startNewGame(state.mode, state.difficulty)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          New Match
        </button>
      </div>

      {/* Main Layout: 15x15 Board + Side Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
        {/* 15x15 Board */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4 overflow-x-auto">
          <div
            className="grid gap-0.5 mx-auto"
            style={{
              gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))`,
              maxWidth: '540px',
            }}
          >
            {state.board.map((row, r) =>
              row.map((cell, c) => {
                const spotIdx = state.selectedSpots.findIndex((s) => s.r === r && s.c === c);
                const isSelected = spotIdx !== -1;
                const isHovered = hoveredSpot !== null && hoveredSpot === spotIdx;

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleCellClick(r, c)}
                    className={`aspect-square rounded-[4px] border flex items-center justify-center text-[11px] font-bold transition ${
                      isSelected
                        ? isHovered
                          ? 'bg-cyan-500/30 border-cyan-300 text-cyan-200 ring-2 ring-cyan-400'
                          : 'bg-amber-500/25 border-amber-400 text-amber-300'
                        : 'bg-slate-950/80 border-slate-800/90 hover:border-slate-600'
                    } ${state.phase === 'picking' && cell === null ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    {cell === 'P1' && (
                      <span className="w-3/4 h-3/4 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
                    )}
                    {cell === 'P2' && (
                      <span className="w-3/4 h-3/4 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                    )}
                    {cell === null && isSelected && <span>{spotIdx + 1}</span>}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Side Control Panel */}
        <div className="space-y-4">
          {/* Scoreboard */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-400" />
                <span className="font-semibold text-white">Player 1</span>
                {state.chooser === 'P1' && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-amber-300">
                    Chooser
                  </span>
                )}
              </div>
              <span className="font-mono font-bold text-cyan-300">{state.points.P1} pts</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="font-semibold text-white">{p2Label}</span>
                {state.chooser === 'P2' && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-amber-300">
                    Chooser
                  </span>
                )}
              </div>
              <span className="font-mono font-bold text-amber-300">{state.points.P2} pts</span>
            </div>
          </div>

          {/* Phase Panel */}
          {state.phase === 'picking' && (
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <h2 className="text-sm font-bold text-white">
                {state.mode === 'vs-bot' && state.chooser === 'P2'
                  ? 'Bot is choosing 3 spots...'
                  : `${state.chooser === 'P1' ? 'Player 1' : 'Player 2'}: Pick 3 Spots`}
              </h2>
              <p className="text-xs text-slate-400">
                Click 3 empty consecutive intersections in a straight line ({state.selectedSpots.length}/3).
              </p>
              {error && <p className="text-xs text-red-400">{error}</p>}
              {!(state.mode === 'vs-bot' && state.chooser === 'P2') && (
                <button
                  type="button"
                  disabled={state.selectedSpots.length !== 3}
                  onClick={confirmSpots}
                  className="w-full rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-semibold py-2 text-xs transition cursor-pointer"
                >
                  Lock 3 Spots &amp; Bid
                </button>
              )}
            </div>
          )}

          {(state.phase === 'bidding_p1' || state.phase === 'bidding_p2') && (
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">
                  {activeBidder === 'P1' ? 'Player 1' : 'Player 2'} Secret Bid
                </h2>
                <span className="font-mono text-xs font-bold text-cyan-300">
                  Remaining: {remaining} / {availablePoints}
                </span>
              </div>

              <div className="space-y-2">
                {([0, 1, 2] as const).map((idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredSpot(idx)}
                    onMouseLeave={() => setHoveredSpot(null)}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-2"
                  >
                    <span className="text-xs font-semibold text-amber-300">Spot #{idx + 1}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustBid(idx, -1)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-mono text-sm font-bold text-white">
                        {bids[idx]}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustBid(idx, 1)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => maxBid(idx)}
                        className="ml-1 px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-cyan-300 cursor-pointer"
                      >
                        Max
                      </button>
                      <button
                        type="button"
                        onClick={() => clearBid(idx)}
                        className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-400 cursor-pointer"
                      >
                        Clr
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {error && <p className="text-xs text-red-400">{error}</p>}

              <button
                type="button"
                onClick={submitBid}
                className="w-full rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-2 text-xs transition cursor-pointer"
              >
                Submit Secret Bid
              </button>
            </div>
          )}

          {state.phase === 'privacy_curtain' && (
            <div className="rounded-xl border border-cyan-500/40 bg-slate-900 p-5 text-center space-y-3">
              <Eye className="w-6 h-6 text-cyan-400 mx-auto" />
              <h2 className="text-sm font-bold text-white">Pass Device to Player 2</h2>
              <p className="text-xs text-slate-400">
                Player 1&apos;s bids are hidden. Click below when Player 2 is ready.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBids([1, 1, 1]);
                  setState((prev) => ({ ...prev, phase: 'bidding_p2' }));
                }}
                className="w-full rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold py-2 text-xs transition cursor-pointer"
              >
                Ready — Player 2 Bid
              </button>
            </div>
          )}

          {(state.phase === 'reveal' || state.phase === 'finished') && state.lastReveal && (
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <h2 className="text-sm font-bold text-white">
                Round {state.lastReveal.round} Reveal
              </h2>
              <div className="space-y-1.5 text-xs">
                {([0, 1, 2] as const).map((i) => {
                  const w = state.lastReveal!.winners[i];
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg bg-slate-950/70 px-2.5 py-1.5 border border-slate-800"
                    >
                      <span className="text-slate-400">Spot #{i + 1}</span>
                      <span className="font-mono">
                        P1: <strong>{state.lastReveal!.p1Bids[i]}</strong> vs{' '}
                        {state.mode === 'vs-bot' ? 'Bot' : 'P2'}:{' '}
                        <strong>{state.lastReveal!.p2Bids[i]}</strong>
                      </span>
                      <span className={w === 'P1' ? 'text-cyan-400 font-bold' : 'text-amber-400 font-bold'}>
                        {w === 'P1' ? 'P1' : state.mode === 'vs-bot' ? 'Bot' : 'P2'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {state.phase === 'finished' ? (
                <div className="rounded-lg border border-green-500/40 bg-green-500/10 p-3 text-center space-y-2">
                  <Trophy className="w-5 h-5 text-green-400 mx-auto" />
                  <p className="text-xs font-bold text-white">{state.winReason}</p>
                  <button
                    type="button"
                    onClick={() => startNewGame(state.mode, state.difficulty)}
                    className="w-full rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-2 text-xs transition cursor-pointer"
                  >
                    Play Again
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={nextRound}
                  className="w-full rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-2 text-xs transition cursor-pointer"
                >
                  Next Round
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <PointGomokuRulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
