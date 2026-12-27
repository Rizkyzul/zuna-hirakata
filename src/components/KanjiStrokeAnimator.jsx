import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Hash,
  Loader2,
  AlertCircle,
} from 'lucide-react';

const svgCache = new Map();
const GROUP_PALETTE = [
  '#DB2777', // manusia pink
  '#0284C7', // alam blue
  '#16A34A', // tumbuhan green
  '#7C3AED', // tempat violet
  '#EA580C', // hewan orange
  '#0D9488', // gerak teal
  '#CA8A04', // benda amber
];

function kanjiToHex5(char) {
  const cp = String(char || '').codePointAt(0);
  if (!cp) return null;
  return cp.toString(16).toLowerCase().padStart(5, '0');
}

function parseKanjiVg(svgText) {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  const strokeGroup = doc.querySelector('g[id^="kvg:StrokePaths"]');
  const numberGroup = doc.querySelector('g[id^="kvg:StrokeNumbers"]');
  if (!strokeGroup) throw new Error('Format KanjiVG tidak valid.');

  const rootG = strokeGroup.querySelector('g');
  const topGroups = rootG ? Array.from(rootG.children).filter((el) => el.tagName.toLowerCase() === 'g') : [];

  const pathEls = Array.from(strokeGroup.querySelectorAll('path'));
  const strokes = pathEls.map((el, idx) => {
    let colorIdx = 0;
    if (topGroups.length > 1) {
      const found = topGroups.findIndex((g) => g.contains(el));
      if (found >= 0) colorIdx = found % GROUP_PALETTE.length;
    } else {
      colorIdx = idx % GROUP_PALETTE.length;
    }
    return {
      id: el.getAttribute('id') || `s-${idx}`,
      d: el.getAttribute('d') || '',
      color: GROUP_PALETTE[colorIdx],
    };
  });

  const numEls = numberGroup ? Array.from(numberGroup.querySelectorAll('text')) : [];
  const numbers = numEls.map((el, idx) => ({
    label: (el.textContent || String(idx + 1)).trim(),
    transform: el.getAttribute('transform') || '',
  }));

  return { strokes, numbers };
}

async function fetchKanjiVg(char) {
  const hex = kanjiToHex5(char);
  if (!hex) throw new Error('Karakter tidak valid');
  if (svgCache.has(hex)) return svgCache.get(hex);

  const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`;
  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`SVG tidak ditemukan (${res.status})`);
      return res.text();
    })
    .then(parseKanjiVg)
    .catch((err) => {
      svgCache.delete(hex);
      throw err;
    });

  svgCache.set(hex, promise);
  return promise;
}

export function KanjiStrokeAnimator({ char, size = 240 }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeIdx, setActiveIdx] = useState(0); // strokes 0..activeIdx-1 finished; activeIdx animating or shown
  const [progress, setProgress] = useState(1); // 0..1 for current stroke
  const [playing, setPlaying] = useState(false);
  const [showNums, setShowNums] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [colorMode, setColorMode] = useState(true);

  const rafRef = useRef(null);
  const pathRefs = useRef([]);
  const [lengths, setLengths] = useState([]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    setPlaying(false);
    setData(null);

    fetchKanjiVg(char)
      .then((parsed) => {
        if (!alive) return;
        setData(parsed);
        setActiveIdx(parsed.strokes.length - 1);
        setProgress(1);
        setLoading(false);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err.message || 'Gagal memuat KanjiVG');
        setLoading(false);
      });

    return () => {
      alive = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [char]);

  // Measure path lengths after SVG renders
  useEffect(() => {
    if (!data) return;
    const lens = data.strokes.map((_, i) => {
      try {
        return pathRefs.current[i]?.getTotalLength?.() || 120;
      } catch {
        return 120;
      }
    });
    setLengths(lens);
  }, [data]);

  // Sequential stroke playback animation
  useEffect(() => {
    if (!playing || !data || data.strokes.length === 0) return;

    const strokeDuration = Math.max(220, 520 / speed);
    const pauseBetween = Math.max(80, 160 / speed);
    let idx = activeIdx;
    let startTime = performance.now();
    let inPause = false;

    const tick = (now) => {
      const elapsed = now - startTime;
      if (!inPause) {
        const p = Math.min(1, elapsed / strokeDuration);
        setActiveIdx(idx);
        setProgress(p);
        if (p >= 1) {
          if (idx >= data.strokes.length - 1) {
            setPlaying(false);
            return;
          }
          inPause = true;
          startTime = now;
        }
      } else if (elapsed >= pauseBetween) {
        idx += 1;
        inPause = false;
        startTime = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, data, speed]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePlayPause = useCallback(() => {
    if (!data) return;
    if (playing) {
      setPlaying(false);
      return;
    }
    // Restart from stroke 0 if already finished
    if (activeIdx >= data.strokes.length - 1 && progress >= 1) {
      setActiveIdx(0);
      setProgress(0);
    }
    setPlaying(true);
  }, [data, playing, activeIdx, progress]);

  const handleReplay = useCallback(() => {
    if (!data) return;
    setPlaying(false);
    setActiveIdx(0);
    setProgress(0);
    requestAnimationFrame(() => setPlaying(true));
  }, [data]);

  const handleStep = useCallback(
    (delta) => {
      if (!data) return;
      setPlaying(false);
      setActiveIdx((prev) => {
        const next = Math.max(0, Math.min(data.strokes.length - 1, prev + delta));
        return next;
      });
      setProgress(1);
    },
    [data]
  );

  const totalStrokes = data?.strokes.length || 0;
  const shownCount = useMemo(
    () => (totalStrokes ? Math.min(totalStrokes, activeIdx + (progress > 0 ? 1 : 0)) : 0),
    [totalStrokes, activeIdx, progress]
  );

  return (
    <div className="space-y-3">
      {/* SVG Stage */}
      <div
        className="relative mx-auto rounded-2xl border-2 border-slate-200 dark:border-[#27345A] bg-slate-50 dark:bg-[#192340] flex items-center justify-center overflow-hidden"
        style={{ width: size, height: size, maxWidth: '100%' }}
      >
        {loading && (
          <div className="flex flex-col items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-300">
            <Loader2 className="w-5 h-5 animate-spin text-vermilion-500" />
            Memuat goresan…
          </div>
        )}

        {!loading && error && (
          <div className="p-4 text-center space-y-1.5 text-xs text-slate-500 dark:text-slate-300">
            <AlertCircle className="w-5 h-5 mx-auto text-amber-500" />
            <div className="font-bold text-slate-900 dark:text-white">Animasi offline / belum tersedia</div>
            <div>{error}</div>
          </div>
        )}

        {!loading && data && (
          <svg
            viewBox="0 0 109 109"
            className="w-full h-full p-2 select-none"
            role="img"
            aria-label={`Animasi urutan goresan kanji ${char}`}
          >
            {/* Practice grid */}
            <g stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" strokeWidth="0.7">
              <line x1="54.5" y1="0" x2="54.5" y2="109" />
              <line x1="0" y1="54.5" x2="109" y2="54.5" />
            </g>

            {/* Faint skeleton strokes */}
            <g fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              {data.strokes.map((s) => (
                <path key={`bg-${s.id}`} d={s.d} />
              ))}
            </g>

            {/* Animated foreground strokes */}
            <g fill="none" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
              {data.strokes.map((s, i) => {
                const len = lengths[i] || 140;
                const isDone = i < activeIdx;
                const isCur = i === activeIdx;
                const offset = isDone ? 0 : isCur ? len * (1 - progress) : len;
                const visible = i <= activeIdx;
                return (
                  <path
                    key={s.id}
                    ref={(el) => {
                      pathRefs.current[i] = el;
                    }}
                    d={s.d}
                    stroke={colorMode ? s.color : 'var(--ink)'}
                    style={{
                      opacity: visible ? 1 : 0,
                      strokeDasharray: len,
                      strokeDashoffset: offset,
                    }}
                  />
                );
              })}
            </g>

            {/* Stroke order numbers */}
            {showNums && (
              <g
                fontSize="7.8"
                fontWeight="800"
                fill="var(--ink)"
                stroke="var(--elev)"
                strokeWidth="2.4"
                strokeLinejoin="round"
                style={{ fontFamily: 'sans-serif', paintOrder: 'stroke' }}
              >
                {data.numbers.map((n, i) => (
                  <text
                    key={`n-${i}`}
                    transform={n.transform}
                    style={{ opacity: i <= activeIdx ? 1 : 0.45 }}
                  >
                    {n.label}
                  </text>
                ))}
              </g>
            )}
          </svg>
        )}

        {totalStrokes > 0 && (
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#11182D]/90 border border-slate-200 dark:border-[#27345A] text-[10px] font-extrabold text-slate-700 dark:text-slate-200 tabular-nums">
            {shownCount}/{totalStrokes}
          </span>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          disabled={!data || activeIdx <= 0}
          className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-[#192340] border border-slate-200 dark:border-[#27345A] text-slate-800 dark:text-slate-100 disabled:opacity-40 inline-flex items-center justify-center hover:border-vermilion-500"
          aria-label="Goresan sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handlePlayPause}
          disabled={!data}
          className="h-8 px-3 rounded-lg bg-[#C9352B] text-white text-xs font-extrabold disabled:opacity-40 inline-flex items-center gap-1 hover:opacity-90"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Jeda' : 'Putar'}
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          disabled={!data || activeIdx >= totalStrokes - 1}
          className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-[#192340] border border-slate-200 dark:border-[#27345A] text-slate-800 dark:text-slate-100 disabled:opacity-40 inline-flex items-center justify-center hover:border-vermilion-500"
          aria-label="Goresan berikutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleReplay}
          disabled={!data}
          className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-[#192340] border border-slate-200 dark:border-[#27345A] text-slate-800 dark:text-slate-100 disabled:opacity-40 inline-flex items-center justify-center hover:border-vermilion-500"
          aria-label="Ulang animasi"
          title="Ulang dari awal"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Options row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] font-bold">
        <button
          type="button"
          onClick={() => setShowNums((v) => !v)}
          className={`px-2 py-1 rounded-lg border inline-flex items-center gap-1 ${
            showNums ? 'bg-vermilion-500/15 text-vermilion-600 dark:text-vermilion-300 border-vermilion-500/30' : 'bg-slate-100 dark:bg-[#192340] text-slate-500 border-slate-200 dark:border-[#27345A]'
          }`}
        >
          <Hash className="w-3 h-3" /> Nomor
        </button>

        <button
          type="button"
          onClick={() => setColorMode((v) => !v)}
          className={`px-2 py-1 rounded-lg border ${
            colorMode ? 'bg-vermilion-500/15 text-vermilion-600 dark:text-vermilion-300 border-vermilion-500/30' : 'bg-slate-100 dark:bg-[#192340] text-slate-500 border-slate-200 dark:border-[#27345A]'
          }`}
        >
          Warna
        </button>

        {[0.5, 1, 1.5, 2].map((sp) => (
          <button
            key={sp}
            type="button"
            onClick={() => setSpeed(sp)}
            className={`px-2 py-1 rounded-lg border tabular-nums ${
              speed === sp ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent' : 'bg-slate-100 dark:bg-[#192340] text-slate-500 dark:text-slate-300 border-slate-200 dark:border-[#27345A]'
            }`}
          >
            {sp}×
          </button>
        ))}
      </div>

      <p className="text-[10px] text-center text-slate-400">
        Sumber goresan:{' '}
        <a
          href="https://kanjivg.tagaini.net/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-brand"
        >
          KanjiVG
        </a>{' '}
        (CC BY-SA 3.0)
      </p>
    </div>
  );
}
