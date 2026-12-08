import { useState } from 'react';
import { X, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

const TOTAL_STEPS = 4;

export function RulesModal({ open, onClose }: RulesModalProps) {
  const [step, setStep] = useState(1);

  if (!open) return null;

  return (
    <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">How to Play — Equation Lights</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {step} / {TOTAL_STEPS}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              aria-label="Close rules"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step Content */}
        <div className="min-h-[250px] space-y-3 text-sm text-slate-300">
          {step === 1 && (
            <>
              <h3 className="text-base font-semibold text-amber-400">
                1. Goal &amp; Free-Form Guesses
              </h3>
              <p>
                Crack the hidden <strong className="text-white">9-character equation</strong> as
                fast as you can.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-white">Secret Equation:</strong> Always contains{' '}
                  <code className="text-amber-300">=</code>, is mathematically true, and follows{' '}
                  <strong className="text-white">BODMAS</strong>:{' '}
                  <code className="text-amber-300">()</code> →{' '}
                  <code className="text-amber-300">^</code> →{' '}
                  <code className="text-amber-300">/ *</code> →{' '}
                  <code className="text-amber-300">+ -</code>.
                </li>
                <li>
                  <strong className="text-white">Scouting Guesses Allowed:</strong> Your guesses do{' '}
                  <em>not</em> need to be valid equations. You can probe any 9 symbols!
                </li>
              </ul>
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3 font-mono text-xs">
                <span className="text-slate-400">Valid probe: </span>
                <span className="text-cyan-300">12345+*=9</span>
                <span className="text-slate-500 ml-2">(allowed!)</span>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="text-base font-semibold text-amber-400">
                2. Green, Yellow &amp; Red
              </h3>
              <p>After each 9-symbol guess, every cell lights up:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-slate-950/70 p-2.5 border border-slate-800">
                  <span className="w-8 h-8 rounded-md bg-green-500 text-slate-950 font-mono font-bold flex items-center justify-center shrink-0">
                    7
                  </span>
                  <span>
                    <strong className="text-green-400">Green:</strong> Right symbol in the{' '}
                    <strong>exact right spot</strong>.
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-slate-950/70 p-2.5 border border-slate-800">
                  <span className="w-8 h-8 rounded-md bg-yellow-400 text-slate-950 font-mono font-bold flex items-center justify-center shrink-0">
                    +
                  </span>
                  <span>
                    <strong className="text-yellow-400">Yellow:</strong> Symbol is in the equation,
                    but in a <strong>wrong spot</strong>.
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-slate-950/70 p-2.5 border border-slate-800">
                  <span className="w-8 h-8 rounded-md bg-red-500 text-white font-mono font-bold flex items-center justify-center shrink-0">
                    9
                  </span>
                  <span>
                    <strong className="text-red-400">Red:</strong> Symbol is{' '}
                    <strong>not present</strong> in the equation.
                  </span>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="text-base font-semibold text-amber-400">
                3. Duplicate &amp; Priority Edge Cases
              </h3>
              <p>
                <strong className="text-white">Green matches are always checked first.</strong>{' '}
                Remaining copies are marked <strong className="text-yellow-400">Yellow</strong>{' '}
                only up to how many times that symbol appears in the secret. Extra copies become{' '}
                <strong className="text-red-400">Red</strong>.
              </p>
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3 space-y-2 font-mono text-xs">
                <div>
                  <span className="text-slate-400">Secret: </span>
                  <span className="text-white">48+75=123</span>
                  <span className="text-slate-500 ml-2">(only one 7)</span>
                </div>
                <div>
                  <span className="text-slate-400">Guess:  </span>
                  <span className="text-yellow-300">7</span>
                  <span className="text-red-400">7</span>
                  <span className="text-slate-300">+12=190</span>
                </div>
                <p className="font-sans text-slate-400 pt-1">
                  The first <code className="text-yellow-300">7</code> is{' '}
                  <strong className="text-yellow-400">Yellow</strong> (wrong spot); the second{' '}
                  <code className="text-red-400">7</code> is{' '}
                  <strong className="text-red-400">Red</strong> because the secret only has one{' '}
                  <code>7</code>.
                </p>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h3 className="text-base font-semibold text-amber-400">
                4. Math &amp; Mode Edge Cases
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-white">Powers &amp; Identities:</strong>{' '}
                  <code className="text-amber-300">8^0 = 1</code> and{' '}
                  <code className="text-amber-300">5^1 = 5</code>. Multi-digit numbers never start
                  with <code className="text-amber-300">0</code> (e.g. no <code>05</code>).
                </li>
                <li>
                  <strong className="text-white">Flexible <code className="text-amber-300">=</code> Position:</strong>{' '}
                  <code className="text-amber-300">=</code> isn&apos;t always at cell 7 or 8 (e.g.{' '}
                  <code className="text-slate-200">(8+4)/3=4</code>).
                </li>
                <li>
                  <strong className="text-white">Difficulty Modes:</strong>{' '}
                  <strong>Easy</strong> (single op <code>+ - * /</code>),{' '}
                  <strong>Medium</strong> (2 ops with BODMAS), <strong>Hard</strong> (brackets{' '}
                  <code>()</code> and/or powers <code>^</code>).
                </li>
                <li>
                  <strong className="text-white">Rows &amp; Timer:</strong> New rows unlock one by
                  one as you submit, while the timer tracks your solve speed.
                </li>
              </ul>
            </>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="mt-6 flex items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none px-3 py-2 text-xs font-medium text-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={step === TOTAL_STEPS}
              onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
              className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none px-3 py-2 text-xs font-medium text-slate-200 transition cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 text-xs transition cursor-pointer"
          >
            Got it, let&apos;s play
          </button>
        </div>
      </div>
    </div>
  );
}
