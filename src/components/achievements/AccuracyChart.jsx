export function AccuracyChart({ points }) {
  const width = 560;
  const height = 170;
  const padX = 28;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const validPoints = points
    .map((p, i) => ({ ...p, x: padX + (i / (points.length - 1)) * innerW }))
    .filter((p) => p.accuracy !== null)
    .map((p) => ({ ...p, y: padY + (1 - p.accuracy / 100) * innerH }));

  const linePath = validPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="w-full overflow-x-auto max-w-full thin-scroll">
      <svg viewBox={`0 0 ${width} ${height + 24}`} className="w-full h-auto" role="img" aria-label="Grafik akurasi latihan 14 hari terakhir">
        {[0, 50, 100].map((tick) => {
          const y = padY + (1 - tick / 100) * innerH;
          return (
            <g key={tick}>
              <line x1={padX} x2={width - padX} y1={y} y2={y} stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeDasharray="4 4" />
              <text x={0} y={y + 4} fontSize="10" fill="currentColor" className="text-slate-400 dark:text-slate-500">{tick}%</text>
            </g>
          );
        })}
        {validPoints.length > 1 && <path d={linePath} fill="none" stroke="#D63B26" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
        {validPoints.map((p) => (
          <circle key={p.date} cx={p.x} cy={p.y} r="5" fill="#D63B26" stroke="#FFFFFF" strokeWidth="2">
            <title>{`${p.date}: ${p.accuracy}% (${p.correct}/${p.total})`}</title>
          </circle>
        ))}
        {points.map((p, i) => {
          const isLast = i === points.length - 1;
          if (!isLast && (i % 3 !== 0 || points.length - 1 - i < 2)) return null;
          return (
            <text key={p.date} x={padX + (i / (points.length - 1)) * innerW} y={height + 14} textAnchor="middle" fontSize="10" fill="currentColor" className="text-slate-400 dark:text-slate-500">
              {p.date.slice(5)}
            </text>
          );
        })}
        {validPoints.length === 0 && (
          <text x={width / 2} y={height / 2 + 4} textAnchor="middle" fontSize="12" fill="currentColor" className="text-slate-400 dark:text-slate-500">
            Belum ada data sesi dalam 14 hari terakhir
          </text>
        )}
      </svg>
    </div>
  );
}
