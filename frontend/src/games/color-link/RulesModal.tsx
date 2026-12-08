import { X, HelpCircle } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export function ColorLinkRulesModal({ open, onClose }: RulesModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">How to Play — Color Link</h2>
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

        <div className="space-y-3 text-sm text-slate-300">
          <p>
            First player to win <strong className="text-white">3 rounds</strong> wins the match.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-white">Placing Pieces:</strong> The first player places{' '}
              <strong>1 piece</strong> on their opening turn. Every turn after that places{' '}
              <strong>2 pieces of different colors</strong> (A–N). Each color has 2 pieces total.
            </li>
            <li>
              <strong className="text-white">Routing Rule:</strong> Every placed pair (and any
              preset <code className="text-amber-300">X</code> /{' '}
              <code className="text-amber-300">Y</code>) must remain connectable by a{' '}
              <strong>non-crossing orthogonal path</strong> of at least{' '}
              <strong>6 squares</strong> (including endpoints).
            </li>
            <li>
              <strong className="text-white">Calling Impossible!:</strong> On your turn, if you
              believe no valid non-crossing routing exists, click{' '}
              <strong className="text-red-400">Impossible!</strong>. The other player must{' '}
              <strong>Prove It</strong> by dragging paths on the board!
            </li>
          </ul>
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
