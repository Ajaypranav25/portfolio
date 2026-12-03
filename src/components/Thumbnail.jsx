import { cloneElement } from 'react'

// Tiny "app preview" artworks for each node, drawn in SVG so they stay crisp at any size.
// Pseudo-random but stable bar heights for the Hindsight strip chart
const HINDSIGHT_BARS = [6, 9, 4, 11, 7, 13, 5, 10, 8, 12, 6, 9, 4, 7]
const LIEFS_BARS = [5, 11, 17, 23, 29]
const WALLE_HOT = { col: 5, row: 2 }

const arts = {
  hindsight: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#0c0a1a" />
      {[[6, 16], [6, 12], [6, 19]].map(([x, w], i) => (
        <rect key={i} x={x} y={5 + i * 4} width={w} height="1.8" rx=".9" fill="#a78bfa" fillOpacity={0.75 - i * 0.2} />
      ))}
      {HINDSIGHT_BARS.map((h, i) => {
        const x = 5 + i * 4
        return <rect key={x} x={x} y={35 - h} width="2.6" height={h} rx=".6" fill={x < 38 ? '#7c3aed' : '#3f3f46'} />
      })}
      <line x1="38.5" x2="38.5" y1="4" y2="36" stroke="#f43f5e" strokeWidth="1.4" />
      <circle cx="38.5" cy="4" r="2" fill="#f43f5e" />
      <path d="M50 9 H42.5 M45 6.5 L42.5 9 L45 11.5" fill="none" stroke="#fafafa" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  maggicl: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#1c1714" />
      {[18, 12, 20, 9, 16, 14, 19, 11, 17, 13, 20].map((w, i) => (
        <rect key={i} x="5" y={5 + i * 2.8} width={w} height="1.3" rx=".65" fill="#a8a29e" fillOpacity=".45" />
      ))}
      <path d="M29 20 H36 M33.5 17.5 L36 20 L33.5 22.5" fill="none" stroke="#d97757" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="15" width="18" height="2.2" rx="1.1" fill="#d97757" />
      <rect x="40" y="19.5" width="13" height="2.2" rx="1.1" fill="#fafaf9" fillOpacity=".85" />
      <rect x="40" y="24" width="15" height="2.2" rx="1.1" fill="#fafaf9" fillOpacity=".5" />
    </svg>
  ),
  liefs: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#0b1020" />
      {[10, 18, 26].map((y) => (
        <line key={y} x1="4" x2="60" y1={y} y2={y} stroke="#fff" strokeOpacity=".06" strokeWidth=".6" />
      ))}
      {LIEFS_BARS.map((h, i) => (
        <rect key={i} x={8 + i * 11} y={34 - h} width="7" height={h} rx="1" fill="#38bdf8" fillOpacity={0.35 + i * 0.16} />
      ))}
      <line x1="4" x2="60" y1="34.5" y2="34.5" stroke="#fff" strokeOpacity=".25" strokeWidth=".6" />
    </svg>
  ),
  walle: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#1c1408" />
      {Array.from({ length: 40 }, (_, k) => {
        const col = k % 8
        const row = Math.floor(k / 8)
        const d = Math.hypot(col - WALLE_HOT.col, row - WALLE_HOT.row)
        return (
          <rect key={k} x={4 + col * 7} y={2.5 + row * 7} width="6" height="6" rx="1" fill="#f59e0b" fillOpacity={Math.max(0.06, 1 - d / 3.5)} />
        )
      })}
      <path d="M7 35 C 18 33, 24 22, 42.5 17.5" fill="none" stroke="#fafafa" strokeWidth=".9" strokeDasharray="1.2 1.6" />
      <circle cx="42.5" cy="17.5" r="1.8" fill="#fafafa" />
    </svg>
  ),
  driftwatch: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#0f172a" />
      {[5, 34].map((x) => (
        <rect key={x} x={x} y="5" width="25" height="30" rx="2" fill="#1e293b" stroke="#334155" strokeWidth=".6" />
      ))}
      {[10, 14, 18, 22, 26, 30].map((y, i) => (
        <g key={y}>
          <rect x="8" y={y} width={[18, 14, 19, 12, 16, 10][i]} height="1.6" rx=".8" fill={i === 2 ? '#f87171' : '#64748b'} />
          <rect x="37" y={y} width={[18, 14, 15, 12, 16, 10][i]} height="1.6" rx=".8" fill={i === 2 ? '#2dd4bf' : '#64748b'} />
        </g>
      ))}
    </svg>
  ),
  origins: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <defs>
        <radialGradient id="og" cx="0.38" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#fff7ed" />
          <stop offset="0.18" stopColor="#fbbf24" />
          <stop offset="0.45" stopColor="#7c3aed" stopOpacity=".75" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="40" fill="#030305" />
      <rect width="64" height="40" fill="url(#og)" />
      {[[50, 6], [57, 14], [46, 31], [58, 33], [8, 7], [6, 33], [53, 23], [31, 4]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r=".7" fill="#fff" fillOpacity=".8" />
      ))}
    </svg>
  ),
  code: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#27272a" />
      <path d="M24 13 L16 20 L24 27 M40 13 L48 20 L40 27 M35 10 L29 30" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  algotrader: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#0f1411" />
      <path d="M0 30 L10 26 L18 28 L27 18 L35 21 L44 11 L53 14 L64 6" fill="none" stroke="#22c55e" strokeOpacity=".35" strokeWidth="6" />
      {[
        [7, 22, 30, 1], [14, 20, 29, 0], [21, 16, 26, 1], [28, 15, 23, 1], [35, 17, 24, 0],
        [42, 10, 19, 1], [49, 11, 17, 0], [56, 5, 13, 1],
      ].map(([x, top, bottom, up]) => (
        <g key={x}>
          <line x1={x} x2={x} y1={top - 3} y2={bottom + 3} stroke={up ? '#4ade80' : '#f87171'} strokeWidth=".8" />
          <rect x={x - 2} y={top} width="4" height={bottom - top} rx=".6" fill={up ? '#4ade80' : '#f87171'} />
        </g>
      ))}
    </svg>
  ),
  taskmarket: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <defs>
        <linearGradient id="tm" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f97316" />
          <stop offset="1" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <rect width="64" height="40" fill="url(#tm)" />
      <circle cx="32" cy="20" r="11" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
      <circle cx="32" cy="20" r="11" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="63 70" strokeLinecap="round" transform="rotate(-90 32 20)" />
      <text x="32" y="23.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Inter, sans-serif">92</text>
    </svg>
  ),
  index: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#e4e4e7" />
      {[
        [12, 12, '#18181b'], [16, 15, '#18181b'], [10, 17, '#18181b'], [15, 10, '#18181b'],
        [44, 26, '#52525b'], [48, 29, '#52525b'], [51, 24, '#52525b'], [46, 22, '#52525b'],
        [32, 9, '#a1a1aa'], [36, 12, '#a1a1aa'], [29, 13, '#a1a1aa'],
        [20, 30, '#71717a'], [24, 27, '#71717a'], [17, 33, '#71717a'],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill={c} />
      ))}
      <circle cx="13" cy="13.5" r="7" fill="none" stroke="#18181b" strokeDasharray="1.5 1.5" strokeWidth=".7" />
      <circle cx="47.5" cy="25.5" r="7" fill="none" stroke="#52525b" strokeDasharray="1.5 1.5" strokeWidth=".7" />
    </svg>
  ),
  cabshare: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#1c1917" />
      <path d="M0 12 H64 M0 28 H64 M18 0 V40 M44 0 V40" stroke="#fff" strokeOpacity=".07" strokeWidth="3" />
      <path d="M9 32 C 18 32, 18 20, 30 20 S 44 8, 55 8" fill="none" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 4.5" />
      <circle cx="9" cy="32" r="3" fill="#facc15" />
      <path d="M55 3.5 a4 4 0 0 1 4 4 c0 3 -4 6.5 -4 6.5 s-4 -3.5 -4 -6.5 a4 4 0 0 1 4 -4z" fill="#fff" />
      <circle cx="55" cy="7.5" r="1.4" fill="#1c1917" />
    </svg>
  ),
  smartsearch: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#fafafa" />
      {[8, 14, 20, 26, 32].map((y, i) => (
        <rect key={y} x="7" y={y} width={[34, 26, 38, 22, 30][i]} height="2.2" rx="1.1" fill={i === 2 ? '#2563eb' : '#d4d4d8'} />
      ))}
      <circle cx="46" cy="19" r="7.5" fill="#fff" fillOpacity=".7" stroke="#18181b" strokeWidth="2.2" />
      <line x1="51.5" y1="24.5" x2="57" y2="30" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  readme: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#f4f4f5" />
      <rect x="20" y="4" width="24" height="32" rx="2" fill="#fff" stroke="#d4d4d8" />
      <circle cx="32" cy="13" r="4" fill="#27272a" />
      <path d="M25 24 a7 5 0 0 1 14 0" fill="#27272a" />
      <rect x="24" y="28" width="16" height="1.6" rx=".8" fill="#a1a1aa" />
      <rect x="26" y="31" width="12" height="1.6" rx=".8" fill="#d4d4d8" />
    </svg>
  ),
  voting: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#27272a" />
      <rect x="18" y="18" width="28" height="16" rx="2" fill="#52525b" />
      <rect x="25" y="17" width="14" height="2" fill="#18181b" />
      <rect x="26" y="5" width="12" height="15" rx="1" fill="#fafafa" transform="rotate(-6 32 12)" />
      <path d="M28.5 12 l2.5 2.5 l4.5 -5" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  taskmanager: (
    <svg viewBox="0 0 64 40" className="h-full w-full">
      <rect width="64" height="40" fill="#fde68a" />
      {[9, 18, 27].map((y, i) => (
        <g key={y}>
          <rect x="12" y={y} width="5" height="5" rx="1.2" fill={i < 2 ? '#18181b' : 'none'} stroke="#18181b" strokeWidth="1" />
          <rect x="21" y={y + 1.6} width={[28, 22, 30][i]} height="1.8" rx=".9" fill="#18181b" fillOpacity={i < 2 ? 0.35 : 0.8} />
        </g>
      ))}
    </svg>
  ),
}

// `cover` crops the art to fill non-matching boxes (e.g. square dock tiles) instead of letterboxing
export default function Thumbnail({ kind, className = '', cover = false }) {
  const art = arts[kind] ?? arts.readme
  return (
    <div className={`overflow-hidden ${className}`}>
      {cover ? cloneElement(art, { preserveAspectRatio: 'xMidYMid slice' }) : art}
    </div>
  )
}
