import { CheckCircle2 } from 'lucide-react';

/**
 * Cincin progres target harian (Daily Goal) ringan berbasis SVG.
 */
export function DailyGoalRing({ todayCount = 0, goal = 20 }) {
  const safeGoal = Math.max(1, goal || 20);
  const ratio = Math.min(1, todayCount / safeGoal);
  const reached = todayCount >= safeGoal;

  const size = 56;
  const stroke = 5.5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={`transition-all duration-500 ${
              reached ? 'stroke-emerald-500' : 'stroke-vermilion-500'
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {reached ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
          ) : (
            <span className="text-[11px] font-extrabold text-sumi dark:text-slate-100">
              {Math.round(ratio * 100)}%
            </span>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Target Harian
        </div>
        <div className="text-sm font-extrabold text-sumi dark:text-slate-50">
          {todayCount}{' '}
          <span className="text-xs font-semibold text-slate-400">/ {safeGoal} soal</span>
        </div>
        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {reached ? 'Target hari ini tercapai!' : `${safeGoal - todayCount} soal lagi hari ini`}
        </div>
      </div>
    </div>
  );
}
