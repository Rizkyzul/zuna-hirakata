/**
 * Ilustrasi latar bertema Jepang yang sejuk & tenang:
 * langit kabut lembut, Gunung Fuji bersalju + matahari terbit di kiri,
 * danau tenang dengan riak pantulan, hutan cemara plum-indigo, dan torii di kanan.
 */
export function JapaneseBackdrop({ tone = 'default' }) {
  const skyGrad =
    tone === 'correct'
      ? 'from-[#F1FBF6] via-[#E4F7EE] to-[#D4F0E3] dark:from-[#0F2420] dark:via-[#122625] dark:to-[#132928]'
      : tone === 'wrong'
      ? 'from-[#FEF5F3] via-[#FCEAE6] to-[#F8DDD7] dark:from-[#26161B] dark:via-[#231820] dark:to-[#1D161E]'
      : 'from-[#F9FAF7] via-[#F7F3EE] to-[#F2E5DF] dark:from-[#172133] dark:via-[#1E2538] dark:to-[#282236]';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-b ${skyGrad} transition-colors duration-300`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 310"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="jp-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F48F68" />
            <stop offset="100%" stopColor="#DF6E59" />
          </linearGradient>
          <linearGradient id="jp-fuji" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C637C" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#B07A8B" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#DDA2A3" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="jp-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F6E6E4" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="jp-lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E9B8AC" stopOpacity="0.6" />
            <stop offset="48%" stopColor="#EAC6BC" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#D79CA2" stopOpacity="0.68" />
          </linearGradient>
          <linearGradient id="jp-mtn-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9A2AA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E2B9B7" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="jp-pine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#462F48" />
            <stop offset="100%" stopColor="#2F1F35" />
          </linearGradient>
        </defs>

        {/* Burung-burung kecil di langit kanan atas */}
        <g
          fill="none"
          stroke="#7E6774"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="opacity-55 dark:opacity-35"
        >
          <path d="M446 66 q5 -5 10 0 q5 -5 10 0" />
          <path d="M472 54 q4 -4 8 0 q4 -4 8 0" />
          <path d="M462 78 q3.5 -3.5 7 0 q3.5 -3.5 7 0" />
        </g>

        {/* Matahari terbit hangat di belakang lereng kiri Fuji */}
        <circle cx="192" cy="112" r="36" fill="url(#jp-sun)" className="opacity-90 dark:opacity-80" />

        {/* Pegunungan jauh sisi kanan & tengah */}
        <path
          d="M210 220 Q295 198 370 212 Q455 190 545 198 Q595 186 640 195 L640 228 L210 228 Z"
          fill="url(#jp-mtn-far)"
          className="dark:opacity-45"
        />
        <path
          d="M250 224 Q340 206 420 218 Q505 204 590 212 L640 205 L640 228 L250 228 Z"
          fill="#9E7385"
          className="opacity-35 dark:opacity-30"
        />

        {/* Gunung Fuji (sisi kiri, proporsi seimbang di desktop & mobile) */}
        <path
          d="M20 224 C74 198 112 158 140 122 L160 122 C192 164 238 202 320 224 Z"
          fill="url(#jp-fuji)"
          className="dark:opacity-80"
        />
        {/* Tutup salju Fuji */}
        <path
          d="M140 122 L160 122 C172 138 186 153 202 167 L183 160 L171 174 L155 159 L141 172 L127 160 L110 168 C122 153 132 138 140 122 Z"
          fill="url(#jp-snow)"
          className="dark:opacity-85"
        />

        {/* Lapisan danau tenang */}
        <rect
          x="0"
          y="222"
          width="640"
          height="88"
          fill="url(#jp-lake)"
          className="dark:opacity-35"
        />

        {/* Riak pantulan air horizontal lembut */}
        <g fill="#FFF5F0" className="opacity-65 dark:opacity-20">
          <rect x="82" y="236" width="84" height="2.4" rx="1.2" />
          <rect x="190" y="242" width="120" height="2.6" rx="1.3" />
          <rect x="132" y="254" width="66" height="2.2" rx="1.1" />
          <rect x="255" y="262" width="142" height="2.6" rx="1.3" />
          <rect x="155" y="274" width="96" height="2.2" rx="1.1" />
          <rect x="315" y="248" width="92" height="2.4" rx="1.2" />
          <rect x="378" y="272" width="76" height="2" rx="1" />
          <rect x="220" y="286" width="110" height="2.2" rx="1.1" />
        </g>

        {/* Pohon cemara kiri (siluet sejuk) */}
        <g fill="url(#jp-pine)" className="opacity-88 dark:opacity-90">
          <path d="M-10 310 L-10 220 Q60 232 135 280 Q180 302 225 310 Z" />
          {/* Beberapa puncak cemara */}
          <path d="M16 146 L4 218 L28 218 Z" />
          <path d="M36 164 L22 228 L50 228 Z" />
          <path d="M58 178 L42 238 L74 238 Z" />
          <path d="M84 198 L68 248 L100 248 Z" />
          <path d="M108 218 L94 260 L122 260 Z" />
          <path d="M132 238 L120 272 L144 272 Z" />
        </g>

        {/* Gerbang Torii vermilion di tepi kanan */}
        <g transform="translate(428, 152)">
          {/* Bayangan tipis di air */}
          <g fill="#B94B3A" className="opacity-22 dark:opacity-18">
            <rect x="22" y="76" width="7" height="44" />
            <rect x="65" y="76" width="7" height="44" />
          </g>
          {/* Pilar */}
          <rect x="22" y="20" width="7.5" height="60" rx="1.5" fill="#CF452F" />
          <rect x="65" y="20" width="7.5" height="60" rx="1.5" fill="#CF452F" />
          {/* Bagian bawah gelap (nemaki) */}
          <rect x="21" y="64" width="9.5" height="16" rx="1" fill="#3B2330" />
          <rect x="64" y="64" width="9.5" height="16" rx="1" fill="#3B2330" />
          {/* Palang bawah (nuki) */}
          <rect x="11" y="29" width="73" height="6.2" rx="1.5" fill="#D3402A" />
          {/* Palang atas melengkung (kasagi) */}
          <path d="M2 15 Q47.5 6 93 15 L91 21 Q47.5 13 4 21 Z" fill="#C93A26" />
          <path d="M0 12 Q47.5 2 95 12 L94 16 Q47.5 6 1 16 Z" fill="#3A2230" />
          {/* Papan nama tengah (gakuzuka) */}
          <rect x="43" y="18" width="9" height="13" rx="1" fill="#3A2230" />
          <rect x="45.5" y="20.5" width="4" height="8" rx="0.6" fill="#E39D5D" />
        </g>

        {/* Pohon cemara & tebing kanan */}
        <g fill="url(#jp-pine)" className="opacity-92">
          <path d="M650 310 L650 206 Q570 226 485 268 Q432 292 385 310 Z" />
          <path d="M618 118 L600 224 L636 224 Z" />
          <path d="M594 142 L578 232 L610 232 Z" />
          <path d="M568 164 L554 242 L582 242 Z" />
          <path d="M544 188 L532 252 L556 252 Z" />
          <path d="M522 206 L512 260 L532 260 Z" />
          <path d="M446 218 L434 274 L458 274 Z" />
          <path d="M424 234 L414 282 L434 282 Z" />
        </g>
      </svg>
    </div>
  );
}
