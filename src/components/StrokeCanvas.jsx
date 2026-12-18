import { useCallback, useEffect, useRef, useState } from 'react';
import { Undo2, Trash2, Eye, EyeOff, Volume2 } from 'lucide-react';
import { STROKE_HINTS } from '../data/kana.js';

/**
 * Kanvas latihan menulis kana (sentuh/mouse) lengkap dengan garis bantu genkouyoushi,
 * panduan huruf tipis (bisa disembunyikan), penghitung goresan, undo, dan hapus.
 */
export function StrokeCanvas({
  kana,
  script = 'hira',
  kanaFont = 'sans',
  onSpeak,
  compact = false,
}) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef([]);
  const currentStrokeRef = useRef([]);

  const [strokeCount, setStrokeCount] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  const glyph = kana ? (script === 'kata' ? kana.kata : kana.hira) : '';
  const hintEntry = kana ? STROKE_HINTS[kana.id]?.[script === 'kata' ? 'kata' : 'hira'] : null;
  const expectedStrokes = hintEntry?.[0] || null;
  const hintText = hintEntry?.[1] || 'Tarik goresan dari atas ke bawah, lalu kiri ke kanan.';
  const fontClass = kanaFont === 'serif' ? 'font-kanaSerif' : 'font-kanaSans';

  const getInkColor = useCallback(() => {
    const isDark =
      typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
    return isDark ? '#F1F5F9' : '#1D2434';
  }, []);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = compact ? 10 : 14;
    ctx.strokeStyle = getInkColor();

    for (const stroke of strokesRef.current) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      if (stroke.length === 1) {
        ctx.arc(stroke[0].x, stroke[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = getInkColor();
        ctx.fill();
        continue;
      }
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i += 1) {
        const prev = stroke[i - 1];
        const curr = stroke[i];
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
      }
      const last = stroke[stroke.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
  }, [compact, getInkColor]);

  // Reset kanvas saat huruf atau script berganti
  useEffect(() => {
    strokesRef.current = [];
    currentStrokeRef.current = [];
    setStrokeCount(0);
    redraw();
  }, [kana?.id, script, redraw]);

  useEffect(() => {
    const onResize = () => redraw();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [redraw]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e) => {
    if (!canvasRef.current) return;
    e.preventDefault();
    canvasRef.current.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    currentStrokeRef.current = [pt];
    strokesRef.current = [...strokesRef.current, currentStrokeRef.current];
    redraw();
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const pt = getPoint(e);
    currentStrokeRef.current.push(pt);
    redraw();
  };

  const handlePointerUp = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    drawingRef.current = false;
    currentStrokeRef.current = [];
    setStrokeCount(strokesRef.current.length);
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handleClear = () => {
    strokesRef.current = [];
    currentStrokeRef.current = [];
    setStrokeCount(0);
    redraw();
  };

  return (
    <div className="space-y-3">
      {/* Kanvas kotak genkouyoushi */}
      <div
        className={`relative mx-auto w-full ${
          compact ? 'max-w-[260px]' : 'max-w-[320px]'
        } aspect-square rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev shadow-inner overflow-hidden select-none touch-none`}
      >
        {/* Garis bantu silang putus-putus */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="3 3"
            className="text-slate-300 dark:text-slate-600"
          />
          <line
            x1="0"
            y1="50"
            x2="100"
            y2="50"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="3 3"
            className="text-slate-300 dark:text-slate-600"
          />
        </svg>

        {/* Watermark huruf panduan */}
        {showGuide && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span
              lang="ja"
              className={`${fontClass} text-slate-200 dark:text-slate-700/80 leading-none`}
              style={{ fontSize: compact ? '10.5rem' : '13rem' }}
            >
              {glyph}
            </span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 w-full h-full cursor-crosshair block"
          aria-label={`Area menulis huruf ${kana?.romaji || ''}`}
        />

        {/* Penghitung goresan */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100/90 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
          {strokeCount}
          {expectedStrokes ? ` / ${expectedStrokes}` : ''} goresan
        </span>

        {onSpeak && (
          <button
            type="button"
            onClick={() => onSpeak(kana?.hira)}
            className="absolute top-2.5 right-2.5 z-20 h-8 w-8 rounded-full bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-200 hover:text-vermilion-500 transition-colors"
            aria-label={`Dengarkan ${kana?.romaji || ''}`}
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Tombol kontrol kanvas */}
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors"
        >
          {showGuide ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tutup Panduan</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Panduan</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleUndo}
          disabled={strokeCount === 0}
          className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 inline-flex items-center gap-1.5 transition-colors"
          aria-label="Batalkan goresan terakhir"
        >
          <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={handleClear}
          disabled={strokeCount === 0}
          className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkElev text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40 inline-flex items-center gap-1.5 transition-colors"
          aria-label="Hapus seluruh goresan"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hapus</span>
        </button>
      </div>

      {/* Petunjuk urutan goresan */}
      <div className="rounded-xl bg-slate-50 dark:bg-paper-darkElev border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-center">
        <span className="font-bold text-sumi dark:text-slate-100">Urutan goresan:</span> {hintText}
      </div>
    </div>
  );
}
