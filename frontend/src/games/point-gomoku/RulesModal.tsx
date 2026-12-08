import { useState } from 'react';
import { X, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

type Tab = 'basics' | 'examples' | 'edges';

export function PointGomokuRulesModal({ open, onClose }: RulesModalProps) {
  const [tab, setTab] = useState<Tab>('basics');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">How to Play — Point Gomoku</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
            aria-label="Close rules"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex rounded-lg bg-slate-950 p-1 mb-5 border border-slate-800">
          {([
            ['basics', 'Basics'],
            ['examples', 'Examples'],
            ['edges', 'Edge Cases'],
          ] as Array<[Tab, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                tab === id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[260px] text-sm text-slate-300 space-y-3">
          {tab === 'basics' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <p className="text-xs font-bold text-amber-400 mb-1">1. Pick 3 Spots</p>
                <p className="text-xs text-slate-300">
                  The active Chooser selects <strong>3 empty consecutive intersections</strong>{' '}
                  (1, 2, 3) in a straight line on the 15×15 board.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <p className="text-xs font-bold text-amber-400 mb-1">2. Secret Bid</p>
                <p className="text-xs text-slate-300">
                  Both players start with <strong>10 points</strong> and secretly bid at least{' '}
                  <strong>1 point</strong> per spot.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <p className="text-xs font-bold text-amber-400 mb-1">3. Reveal &amp; Claim</p>
                <p className="text-xs text-slate-300">
                  Higher bid claims each spot. <strong>Ties always go to the non-chooser</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <p className="text-xs font-bold text-amber-400 mb-1">4. Carryover &amp; Swap</p>
                <p className="text-xs text-slate-300">
                  Half of unspent points (rounded down) carry over:{' '}
                  <code className="text-cyan-300">10 + ⌊unspent/2⌋</code>. Chooser swaps each round.
                </p>
              </div>
            </div>
          )}

          {tab === 'examples' && (
            <div className="space-y-4">
              {/* Example A */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2">
                <p className="text-xs font-bold text-amber-400">
                  Example A — Bidding, Tie Rule &amp; Carryover
                </p>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                  <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                    <div className="text-slate-400 mb-1">Spot #1</div>
                    <div>You: <strong className="text-cyan-300">5</strong> | Opp: 2</div>
                    <div className="text-green-400 mt-1">You win (5 &gt; 2)</div>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                    <div className="text-slate-400 mb-1">Spot #2</div>
                    <div>You: 3 | Opp: <strong className="text-amber-300">3</strong></div>
                    <div className="text-red-400 mt-1">Opp wins (Tie)</div>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
                    <div className="text-slate-400 mb-1">Spot #3</div>
                    <div>You: 1 | Opp: <strong className="text-amber-300">4</strong></div>
                    <div className="text-red-400 mt-1">Opp wins (4 &gt; 1)</div>
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  Spent 9 of 10 → 1 unspent → <code>⌊1 / 2⌋ = 0</code> carried over → Next round: 10 pts.
                </p>
              </div>

              {/* Example B */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2">
                <p className="text-xs font-bold text-amber-400">
                  Example B — Exact 5 vs. Overline (6+)
                </p>
                <div className="flex flex-col sm:flex-row gap-3 text-xs">
                  <div className="flex-1 flex items-center gap-2 rounded-lg bg-green-500/10 border border-green-500/30 p-2.5">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                    <span>
                      <strong className="text-green-300">Exact 5:</strong> ● ● ● ● ● ={' '}
                      <strong>WIN</strong>
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 p-2.5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>
                      <strong className="text-red-300">6+ Overline:</strong> ● ● ● ● ● ● ={' '}
                      <strong>NOT a win</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'edges' && (
            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="font-semibold text-white mb-1">
                  What if both players make exact 5 in the same round?
                </p>
                <p className="text-slate-400">
                  Whoever formed more distinct exact-5 lines wins. If equal, the match is a{' '}
                  <strong className="text-slate-200">Draw</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="font-semibold text-white mb-1">
                  What if 6 or more stones connect?
                </p>
                <p className="text-slate-400">
                  Overlines do not count as a win; play continues until someone builds an exact 5.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="font-semibold text-white mb-1">
                  What if fewer than 3 consecutive empty spots exist?
                </p>
                <p className="text-slate-400">
                  The match ends in a <strong className="text-slate-200">Draw</strong> if no valid
                  3-spot line remains.
                </p>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-2.5 text-sm transition cursor-pointer"
        >
          Got it, let&apos;s play
        </button>
      </div>
    </div>
  );
}
