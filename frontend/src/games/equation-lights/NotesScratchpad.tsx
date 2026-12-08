import { useEffect, useRef } from 'react';
import { Eraser, PenTool } from 'lucide-react';
import { EQUATION_LIGHTS_LENGTH } from '@mind-arena/shared';

interface NotesScratchpadProps {
  open: boolean;
  noteBoxes: string[];
  focusedNoteIndex: number | null;
  onFocusNote: (index: number) => void;
  onChangeNote: (index: number, value: string) => void;
  onClearInk: () => void;
}

export function NotesScratchpad({
  open,
  noteBoxes,
  focusedNoteIndex,
  onFocusNote,
  onChangeNote,
  onClearInk,
}: NotesScratchpadProps) {
  if (!open) return null;

  return (
    <div className="mt-4 rounded-xl border border-cyan-500/30 bg-slate-900/90 p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
          <PenTool className="w-3.5 h-3.5" />
          <span>Scratchpad ({EQUATION_LIGHTS_LENGTH} slots • draw on background)</span>
        </div>
        <button
          type="button"
          onClick={onClearInk}
          className="flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 hover:bg-slate-700 px-2 py-1 text-[11px] text-slate-300 transition cursor-pointer"
        >
          <Eraser className="w-3 h-3" />
          Clear Ink
        </button>
      </div>

      {/* Dynamic 9-box note strip matching guess grid size */}
      <div className="grid grid-cols-9 gap-1.5 sm:gap-2">
        {noteBoxes.map((val, idx) => {
          const isFocused = focusedNoteIndex === idx;
          return (
            <input
              key={idx}
              type="text"
              maxLength={4}
              value={val}
              onFocus={() => onFocusNote(idx)}
              onClick={() => onFocusNote(idx)}
              onChange={(e) => onChangeNote(idx, e.target.value)}
              className={`aspect-square w-full rounded-lg border-2 text-center font-mono text-sm sm:text-base font-bold transition focus:outline-none ${
                isFocused
                  ? 'bg-slate-800 border-cyan-400 text-white ring-1 ring-cyan-400/50'
                  : 'bg-slate-950 border-slate-700/80 text-slate-200'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

interface BackgroundInkCanvasProps {
  open: boolean;
  clearSignal: number;
}

export function BackgroundInkCanvas({ open, clearSignal }: BackgroundInkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  // Resize canvas to match viewport whenever Notes opens or window resizes
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = Math.max(0, window.innerHeight - 56);
    }
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [open]);

  // Clear ink when Notes mode turns off or Clear Ink is clicked
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  }, [open, clearSignal]);

  if (!open) return null;

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)'; // amber-400
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    canvasRef.current?.releasePointerCapture(e.pointerId);
  }

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="fixed inset-x-0 top-14 bottom-0 w-screen h-[calc(100vh-3.5rem)] z-0 touch-none cursor-crosshair"
    />
  );
}
