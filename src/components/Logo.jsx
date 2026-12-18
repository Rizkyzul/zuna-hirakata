export function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="31" r="24" fill="#D3402A" />
        <path d="M18 46 L14 55 L26 50 Z" fill="#D3402A" />
        <rect x="19" y="26" width="4.4" height="10" rx="2.2" fill="#FFFFFF" />
        <rect x="26.5" y="21" width="4.4" height="20" rx="2.2" fill="#FFFFFF" />
        <rect x="34" y="17" width="4.4" height="28" rx="2.2" fill="#FFFFFF" />
        <rect x="41.5" y="25" width="4.4" height="12" rx="2.2" fill="#FFFFFF" />
      </svg>
      <span className="text-[1.08rem] sm:text-lg font-extrabold tracking-tight text-sumi dark:text-slate-50 leading-none">
        zuna <span className="text-vermilion-500">HiraKata</span>
      </span>
    </span>
  );
}
