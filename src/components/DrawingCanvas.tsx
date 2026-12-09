import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Eye, EyeOff, RotateCcw } from 'lucide-react';

interface DrawingCanvasProps {
  ghostChar: string;
  showGhost: boolean;
  onToggleGhost?: () => void;
  allowGhostToggle?: boolean;
  label?: string;
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({
  ghostChar,
  showGhost,
  onToggleGhost,
  allowGhostToggle = true,
  label = 'Apple Pencil / Touch Writing Pad'
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#1C1917';
    }
  };

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => {
    clearCanvas();
  }, [ghostChar]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const { x, y, pressure } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = Math.max(5, Math.min(13, pressure * 14));
    setIsDrawing(true);
    setStrokeCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const { x, y, pressure } = getCoords(e);
    ctx.lineWidth = Math.max(5, Math.min(13, pressure * 14));
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span className="font-medium">{label}</span>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[11px] text-stone-600">
            Strokes drawn: {strokeCount}
          </span>
          {allowGhostToggle && onToggleGhost && (
            <button
              type="button"
              onClick={onToggleGhost}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 active:scale-95 transition"
            >
              {showGhost ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showGhost ? 'Hide Trace' : 'Show Trace'}
            </button>
          )}
          <button
            type="button"
            onClick={clearCanvas}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 active:scale-95 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="relative aspect-square w-full max-w-[360px] mx-auto overflow-hidden rounded-2xl border-2 border-stone-300 bg-[#FFFDF9] shadow-inner kanji-grid">
        {showGhost && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
            <span className="font-jp text-[210px] leading-none text-stone-300/75">
              {ghostChar}
            </span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 h-full w-full touch-none cursor-crosshair"
        />
      </div>
    </div>
  );
};
