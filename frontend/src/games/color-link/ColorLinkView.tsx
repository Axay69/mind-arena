import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  HelpCircle,
  LogOut,
  RotateCcw,
  Trophy,
  Users,
} from 'lucide-react';
import {
  COLOR_LINK_SIZE,
  PIECE_COLORS,
  PIECE_LETTERS,
  WINNING_ROUND_POINTS,
  awardRoundPoint,
  botPickPlacements,
  coordKey,
  createRoundState,
  getPiecePositions,
  isAdjacent,
  isValidProvenSolution,
  type ColorLinkState,
  type Coord,
  type MarkerLetter,
  type PieceLetter,
  type PlayMode,
} from '@mind-arena/shared';
import { ColorLinkRulesModal } from './RulesModal';

interface ColorLinkViewProps {
  onQuit: () => void;
}

export function ColorLinkView({ onQuit }: ColorLinkViewProps) {
  const [state, setState] = useState<ColorLinkState>(() =>
    createRoundState(0, 1, 'P1', { P1: 0, P2: 0 }, 'vs-bot')
  );
  const [selectedLetter, setSelectedLetter] = useState<PieceLetter>('A');
  const [rulesOpen, setRulesOpen] = useState(false);
  const [error, setError] = useState('');

  // Prove-It mode state
  const [paths, setPaths] = useState<Record<string, Coord[]>>({});
  const [activeDragLetter, setActiveDragLetter] = useState<string | null>(null);
  const [lastTurnPlacements, setLastTurnPlacements] = useState<Coord[]>([]);

  const piecePositions = getPiecePositions(state.board);

  function startMatch(mode: PlayMode) {
    setState(createRoundState(0, 1, 'P1', { P1: 0, P2: 0 }, mode));
    setSelectedLetter('A');
    setPaths({});
    setActiveDragLetter(null);
    setError('');
  }

  function startNextRound() {
    const nextFirst = state.firstPlayer === 'P1' ? 'P2' : 'P1';
    const nextRound = state.round + 1;
    setState(
      createRoundState(nextRound - 1, nextRound, nextFirst, state.scores, state.mode)
    );
    setSelectedLetter('A');
    setPaths({});
    setActiveDragLetter(null);
    setError('');
  }

  // Bot turn in Vs Bot mode
  useEffect(() => {
    if (
      state.mode === 'vs-bot' &&
      state.phase === 'playing' &&
      state.currentTurn === 'P2'
    ) {
      const timer = window.setTimeout(() => {
        const picks = botPickPlacements(state);
        if (picks.length === 0) {
          // Bot calls Impossible!
          setState((prev) => ({
            ...prev,
            phase: 'prove_it',
            challenger: 'P2',
            defender: 'P1',
          }));
          return;
        }
        const nextBoard = state.board.map((row) => [...row]);
        for (const p of picks) {
          nextBoard[p.r][p.c] = { type: 'piece', letter: p.letter };
        }
        setLastTurnPlacements(picks.map((p) => ({ r: p.r, c: p.c })));
        setState((prev) => ({
          ...prev,
          board: nextBoard,
          currentTurn: 'P1',
          turnNumber: prev.turnNumber + 1,
          placementsThisTurn: [],
          requiredPlacements: 2,
        }));
      }, 500);
      return () => window.clearTimeout(timer);
    }
  }, [state.mode, state.phase, state.currentTurn, state.board, state.requiredPlacements]);

  function handleCellClick(r: number, c: number) {
    if (state.phase !== 'playing') return;
    if (state.mode === 'vs-bot' && state.currentTurn === 'P2') return;

    // Allow undoing a piece placed during the current turn before clicking Done
    const placedIdx = state.placementsThisTurn.findIndex((p) => p.r === r && p.c === c);
    if (placedIdx !== -1) {
      setError('');
      const nextBoard = state.board.map((row) => [...row]);
      nextBoard[r][c] = { type: 'empty' };
      setState((prev) => ({
        ...prev,
        board: nextBoard,
        placementsThisTurn: prev.placementsThisTurn.filter((_, i) => i !== placedIdx),
      }));
      return;
    }

    if (state.board[r][c].type !== 'empty') return;

    if (state.placementsThisTurn.length >= state.requiredPlacements) {
      setError(`You already placed ${state.requiredPlacements} piece(s). Click Done.`);
      return;
    }

    const alreadyUsedThisTurn = state.placementsThisTurn.some(
      (p) => p.letter === selectedLetter
    );
    if (alreadyUsedThisTurn && state.requiredPlacements > 1) {
      setError(`Place 2 different colors in the same turn.`);
      return;
    }

    const count = piecePositions[selectedLetter]?.length ?? 0;
    if (count >= 2) {
      setError(`All ${selectedLetter} pieces are already on the board.`);
      return;
    }

    setError('');
    const nextBoard = state.board.map((row) => [...row]);
    nextBoard[r][c] = { type: 'piece', letter: selectedLetter };

    setState((prev) => ({
      ...prev,
      board: nextBoard,
      placementsThisTurn: [
        ...prev.placementsThisTurn,
        { r, c, letter: selectedLetter },
      ],
    }));
  }

  function handleDoneTurn() {
    if (state.placementsThisTurn.length < state.requiredPlacements) {
      setError(`Place ${state.requiredPlacements - state.placementsThisTurn.length} more piece(s).`);
      return;
    }
    setError('');
    setLastTurnPlacements(state.placementsThisTurn.map((p) => ({ r: p.r, c: p.c })));
    setState((prev) => ({
      ...prev,
      currentTurn: prev.currentTurn === 'P1' ? 'P2' : 'P1',
      turnNumber: prev.turnNumber + 1,
      placementsThisTurn: [],
      requiredPlacements: 2,
    }));
  }

  function handleCallImpossible() {
    if (state.phase !== 'playing') return;
    const challenger = state.currentTurn;
    const defender = challenger === 'P1' ? 'P2' : 'P1';
    setError('');
    setPaths({});
    setActiveDragLetter(null);
    setState((prev) => ({
      ...prev,
      phase: 'prove_it',
      challenger,
      defender,
    }));
  }

  // Prove-It pointer handlers
  function startDragAt(r: number, c: number) {
    if (state.phase !== 'prove_it') return;
    const cell = state.board[r][c];
    if (cell.type === 'piece') {
      setActiveDragLetter(cell.letter);
      setPaths((prev) => ({ ...prev, [cell.letter]: [{ r, c }] }));
      setError('');
    }
  }

  function extendDragAt(r: number, c: number) {
    if (state.phase !== 'prove_it' || !activeDragLetter) return;
    if (state.board[r][c].type === 'wall') return;

    setPaths((prev) => {
      const currPath = prev[activeDragLetter] ?? [];
      if (currPath.length === 0) return prev;
      const last = currPath[currPath.length - 1];
      if (last.r === r && last.c === c) return prev;
      if (!isAdjacent(last, { r, c })) return prev;

      // Allow backtracking 1 step
      if (
        currPath.length >= 2 &&
        currPath[currPath.length - 2].r === r &&
        currPath[currPath.length - 2].c === c
      ) {
        return { ...prev, [activeDragLetter]: currPath.slice(0, -1) };
      }

      // Prevent self-overlap
      if (currPath.some((p) => p.r === r && p.c === c)) return prev;

      return { ...prev, [activeDragLetter]: [...currPath, { r, c }] };
    });
  }

  function submitProof() {
    const check = isValidProvenSolution(state.board, paths);
    if (!check.valid) {
      setError(check.reason ?? 'Paths are not valid yet.');
      return;
    }
    const winner = state.defender ?? 'P1';
    setState((prev) =>
      awardRoundPoint(
        prev,
        winner,
        `${winner === 'P1' ? 'Player 1' : state.mode === 'vs-bot' ? 'AI' : 'Player 2'} proved a valid routing!`
      )
    );
  }

  function giveUpProof() {
    const winner = state.challenger ?? 'P2';
    setState((prev) =>
      awardRoundPoint(
        prev,
        winner,
        `${winner === 'P1' ? 'Player 1' : state.mode === 'vs-bot' ? 'AI' : 'Player 2'} won the Impossible! challenge.`
      )
    );
  }

  // Map each cell to its drawn path color in Prove-It mode
  const cellPathLetter: Record<string, string> = {};
  for (const [letter, pts] of Object.entries(paths)) {
    for (const pt of pts) {
      cellPathLetter[coordKey(pt)] = letter;
    }
  }

  const p2Label = state.mode === 'vs-bot' ? 'AI' : 'Player 2';
  const remaining = state.requiredPlacements - state.placementsThisTurn.length;

  function isLetterSatisfied(letter: string): boolean {
    const pts = piecePositions[letter] ?? [];
    const path = paths[letter] ?? [];
    if (path.length < 6) return false;
    const first = path[0];
    const last = path[path.length - 1];
    if (pts.length === 2) {
      return (
        (first.r === pts[0].r && first.c === pts[0].c && last.r === pts[1].r && last.c === pts[1].c) ||
        (first.r === pts[1].r && first.c === pts[1].c && last.r === pts[0].r && last.c === pts[0].c)
      );
    }
    if (pts.length === 1) {
      return (
        first.r === pts[0].r &&
        first.c === pts[0].c &&
        state.board[last.r][last.c].type === 'empty'
      );
    }
    return false;
  }

  return (
    <div
      className="max-w-xl mx-auto px-4 py-5 select-none"
      onPointerUp={() => setActiveDragLetter(null)}
    >
      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h1 className="text-xl font-bold text-white">Color Link</h1>
          <p className="text-xs text-slate-400">
            Round {state.round} • {state.mapName}
          </p>
        </div>

        <div className="flex items-center gap-2">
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

      {/* Mode Bar */}
      <div className="flex items-center justify-between gap-2 mb-4 rounded-xl border border-slate-800 bg-slate-900/70 p-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => startMatch('vs-bot')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              state.mode === 'vs-bot'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            Vs AI
          </button>
          <button
            type="button"
            onClick={() => startMatch('pass-and-play')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              state.mode === 'pass-and-play'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Pass &amp; Play
          </button>
        </div>
        <button
          type="button"
          onClick={() => startMatch(state.mode)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Score & First-Player Strip */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {(['P1', 'P2'] as const).map((pid) => {
          const isTurn = state.phase === 'playing' && state.currentTurn === pid;
          return (
            <div
              key={pid}
              className={`rounded-xl border px-3 py-2 flex items-center justify-between ${
                isTurn
                  ? 'border-cyan-400 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">
                  {pid === 'P1' ? 'Player 1' : p2Label}
                </span>
                {state.firstPlayer === pid && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-[10px] font-semibold text-amber-300">
                    First
                  </span>
                )}
              </div>
              <div className="flex gap-1">
                {Array.from({ length: WINNING_ROUND_POINTS }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full border ${
                      i < state.scores[pid]
                        ? 'bg-amber-400 border-amber-300'
                        : 'border-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 9x9 Board (seamless grid lines, no gaps) */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 mb-4">
        <div
          className="grid gap-0 mx-auto border-t border-l border-slate-800 rounded-lg overflow-hidden"
          style={{
            gridTemplateColumns: `repeat(${COLOR_LINK_SIZE}, minmax(0, 1fr))`,
            maxWidth: '400px',
          }}
        >
          {state.board.map((row, r) =>
            row.map((cell, c) => {
              const pathLetter = cellPathLetter[coordKey({ r, c })];
              const pathColor = pathLetter
                ? PIECE_COLORS[pathLetter as MarkerLetter]
                : undefined;
              const isLastPlaced = lastTurnPlacements.some((p) => p.r === r && p.c === c);
              const isPlacedThisTurn = state.placementsThisTurn.some((p) => p.r === r && p.c === c);

              // Directional path connectors for smooth Prove-It lines
              const pathArr = pathLetter ? paths[pathLetter] ?? [] : [];
              const pathIdx = pathArr.findIndex((p) => p.r === r && p.c === c);
              const neighbors = [pathArr[pathIdx - 1], pathArr[pathIdx + 1]].filter(Boolean);
              const connUp = neighbors.some((n) => n.r === r - 1 && n.c === c);
              const connDown = neighbors.some((n) => n.r === r + 1 && n.c === c);
              const connLeft = neighbors.some((n) => n.r === r && n.c === c - 1);
              const connRight = neighbors.some((n) => n.r === r && n.c === c + 1);

              return (
                <div
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  onPointerDown={() => startDragAt(r, c)}
                  onPointerEnter={() => extendDragAt(r, c)}
                  className={`aspect-square border-r border-b border-slate-800 flex items-center justify-center relative transition ${
                    cell.type === 'wall'
                      ? 'bg-slate-700'
                      : 'bg-slate-950/90 hover:bg-slate-900'
                  } ${
                    state.phase === 'playing' && (cell.type === 'empty' || isPlacedThisTurn)
                      ? 'cursor-pointer'
                      : state.phase === 'prove_it'
                      ? 'cursor-crosshair'
                      : 'cursor-default'
                  }`}
                >
                  {/* Smooth directional path connectors */}
                  {pathColor && (
                    <>
                      {connUp && (
                        <span
                          className="absolute top-0 bottom-1/2 left-1/2 -translate-x-1/2 w-1.5"
                          style={{ backgroundColor: pathColor }}
                        />
                      )}
                      {connDown && (
                        <span
                          className="absolute top-1/2 bottom-0 left-1/2 -translate-x-1/2 w-1.5"
                          style={{ backgroundColor: pathColor }}
                        />
                      )}
                      {connLeft && (
                        <span
                          className="absolute left-0 right-1/2 top-1/2 -translate-y-1/2 h-1.5"
                          style={{ backgroundColor: pathColor }}
                        />
                      )}
                      {connRight && (
                        <span
                          className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 h-1.5"
                          style={{ backgroundColor: pathColor }}
                        />
                      )}
                    </>
                  )}

                  {cell.type === 'piece' && (
                    <span
                      className={`relative z-10 w-[70%] h-[70%] rounded-full flex items-center justify-center font-bold text-[11px] shadow transition-shadow ${
                        state.phase === 'prove_it' && isLetterSatisfied(cell.letter)
                          ? 'ring-2 ring-green-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]'
                          : isPlacedThisTurn
                          ? 'ring-2 ring-amber-300'
                          : isLastPlaced
                          ? 'ring-2 ring-cyan-400'
                          : cell.letter === 'X'
                          ? 'ring-1 ring-slate-400'
                          : ''
                      }`}
                      style={{
                        backgroundColor: PIECE_COLORS[cell.letter],
                        color: cell.letter === 'Y' ? '#0F172A' : '#FFFFFF',
                      }}
                    >
                      {cell.letter}
                    </span>
                  )}
                  {cell.type === 'empty' && pathColor && (() => {
                    const isLoneEnd =
                      (piecePositions[pathLetter]?.length ?? 0) === 1 &&
                      pathIdx === pathArr.length - 1 &&
                      pathArr.length > 1;
                    if (isLoneEnd) {
                      const satisfied = isLetterSatisfied(pathLetter);
                      return (
                        <span
                          className={`relative z-10 w-[68%] h-[68%] rounded-full flex items-center justify-center font-bold text-[10px] opacity-75 border border-dashed border-white ${
                            satisfied ? 'ring-2 ring-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)] opacity-95' : ''
                          }`}
                          style={{
                            backgroundColor: pathColor,
                            color: pathLetter === 'Y' ? '#0F172A' : '#FFFFFF',
                          }}
                        >
                          {pathLetter}
                        </span>
                      );
                    }
                    return (
                      <span
                        className="relative z-10 w-3 h-3 rounded-full"
                        style={{ backgroundColor: pathColor }}
                      />
                    );
                  })()}
                </div>
              );
            })
          )}
        </div>
      </div>

      {error && <p className="text-center text-xs text-red-400 mb-3">{error}</p>}

      {/* Playing Controls */}
      {state.phase === 'playing' && (
        <div className="space-y-3">
          <div className="text-center text-xs text-slate-300">
            <strong className="text-white">
              {state.currentTurn === 'P1' ? 'Player 1' : p2Label}
            </strong>{' '}
            places • <span className="text-cyan-300 font-semibold">{remaining} to go</span>
          </div>

          {/* 14-Color Palette (A-N) */}
          <div className="flex flex-wrap justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
            {PIECE_LETTERS.map((letter) => {
              const count = piecePositions[letter]?.length ?? 0;
              const exhausted = count >= 2;
              const isSelected = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={exhausted}
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center transition ${
                    exhausted
                      ? 'opacity-25 cursor-not-allowed'
                      : isSelected
                      ? 'ring-2 ring-white scale-110 cursor-pointer'
                      : 'opacity-85 hover:opacity-100 cursor-pointer'
                  }`}
                  style={{
                    backgroundColor: PIECE_COLORS[letter],
                    color: '#FFFFFF',
                  }}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCallImpossible}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/15 hover:bg-red-500/25 py-2.5 text-sm font-semibold text-red-300 transition cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              Impossible!
            </button>
            <button
              type="button"
              disabled={remaining > 0}
              onClick={handleDoneTurn}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed py-2.5 text-sm font-semibold text-slate-950 transition cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Done
            </button>
          </div>
        </div>
      )}

      {/* Prove-It Mode */}
      {state.phase === 'prove_it' && (
        <div className="rounded-xl border border-amber-500/40 bg-slate-900/90 p-4 space-y-3">
          <div className="text-center">
            <p className="text-sm font-bold text-amber-300">
              {state.challenger === 'P1' ? 'Player 1' : p2Label} called Impossible!
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Drag a path out of each piece (min 6 squares, no crossing).
            </p>
          </div>

          {/* Status Chips */}
          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(piecePositions).map((letter) => {
              const len = paths[letter]?.length ?? 0;
              const satisfied = isLetterSatisfied(letter);
              return (
                <span
                  key={letter}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-mono transition ${
                    satisfied
                      ? 'border-green-400 bg-green-500/15 text-green-300 shadow-[0_0_10px_rgba(74,222,128,0.35)]'
                      : 'border-slate-700 bg-slate-950 text-slate-200'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold"
                    style={{
                      backgroundColor: PIECE_COLORS[letter as MarkerLetter],
                      color: letter === 'Y' ? '#0F172A' : '#FFFFFF',
                    }}
                  >
                    {letter}
                  </span>
                  {len} sq
                </span>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => { setPaths({}); setError(''); }}
              className="rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 py-2 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={submitProof}
              className="rounded-lg bg-green-500 hover:bg-green-400 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              Prove Valid
            </button>
            <button
              type="button"
              onClick={giveUpProof}
              className="rounded-lg bg-red-500 hover:bg-red-400 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Give Up
            </button>
          </div>
        </div>
      )}

      {/* Round Over / Match Over */}
      {(state.phase === 'round_over' || state.phase === 'match_over') && (
        <div className="rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-center space-y-3">
          <Trophy className="w-6 h-6 text-green-400 mx-auto" />
          <p className="text-sm font-bold text-white">{state.roundMessage}</p>
          {state.phase === 'match_over' ? (
            <button
              type="button"
              onClick={() => startMatch(state.mode)}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 px-5 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              New Match
            </button>
          ) : (
            <button
              type="button"
              onClick={startNextRound}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 px-5 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              Next Round
            </button>
          )}
        </div>
      )}

      <ColorLinkRulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
