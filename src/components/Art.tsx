// Original vector artwork used in place of photography.
// To use a real photo, add its path to PHOTOS below (file goes in /public/images).
const PHOTOS: Partial<Record<string, string>> = {
  // hero: '/images/hero.jpg', lab: '/images/lab.jpg', foam: '/images/footwear.jpg',
}

const rnd = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

function Scene({ kind }: { kind: string }) {
  const r = rnd(kind.length * 977 + kind.charCodeAt(0))
  const n = (k: number) => Array.from({ length: k }, (_, x) => x)
  switch (kind) {
    case 'foam': return <>{n(150).map((x) => { const s = 6 + r() * r() * 42; const cy = 40 + r() * 420; return <circle key={x} cx={r() * 800} cy={cy} r={s} fill="url(#ball)" opacity={0.25 + (cy / 460) * 0.6} /> })}<path d="M0 462 Q400 400 800 462V600H0Z" fill="#071421" /><path d="M0 462 Q400 400 800 462" stroke="#20B8C5" strokeWidth="3" fill="none" /></>
    case 'coating': return <>{['#008C95', '#20B8C5', '#E5E9EF', '#1d4e73', '#0f6d80'].map((c, x) => <path key={x} d={`M-20 ${110 + x * 95} C180 ${20 + x * 100} 360 ${230 + x * 75} 560 ${110 + x * 90} S760 ${90 + x * 80} 830 ${100 + x * 95}V620H-20Z`} fill={c} opacity={0.75} />)}</>
    case 'pipes': return <>{n(5).flatMap((row) => n(7).map((col) => { const cx = 40 + col * 125 + (row % 2) * 62, cy = 70 + row * 112; return <g key={`${row}-${col}`}><circle cx={cx} cy={cy} r="58" fill="url(#pipe)" /><circle cx={cx} cy={cy} r="38" fill="#071421" /><circle cx={cx} cy={cy} r="58" fill="none" stroke="#20B8C5" strokeOpacity=".35" /></g> }))}</>
    case 'cable': return <g fill="none" strokeLinecap="round">{n(9).map((x) => <g key={x}><path d={`M-40 ${40 + x * 70} C200 ${-60 + x * 80} 420 ${520 - x * 20} 850 ${140 + x * 52}`} stroke={['#1d4e73', '#008C95', '#31506b'][x % 3]} strokeWidth="30" /><path d={`M-40 ${34 + x * 70} C200 ${-66 + x * 80} 420 ${514 - x * 20} 850 ${134 + x * 52}`} stroke="#fff" strokeOpacity=".2" strokeWidth="5" /></g>)}</g>
    case 'weave': return <>{n(16).map((x) => <path key={x} d={`M${x * 55} -10 q28 80 0 160 t0 160 t0 160 t0 160`} stroke="#20B8C5" strokeOpacity=".45" strokeWidth="24" fill="none" />)}{n(12).map((y) => <path key={y} d={`M-10 ${y * 56 + 20} q80 26 160 0 t160 0 t160 0 t160 0 t180 0`} stroke="#E5E9EF" strokeOpacity=".28" strokeWidth="20" fill="none" />)}</>
    case 'led': return <>{n(6).flatMap((row) => n(9).map((col) => <circle key={`${row}-${col}`} cx={50 + col * 88} cy={60 + row * 96} r={34 + r() * 14} fill="url(#glow)" />))}<rect x="90" y="120" width="620" height="360" fill="#fff" opacity=".08" stroke="#20B8C5" strokeOpacity=".7" />{n(90).map((x) => <circle key={x} cx={r() * 800} cy={r() * 600} r={2 + r() * 8} fill="url(#ball)" />)}</>
    case 'lab': return <g stroke="#9fdfe5" strokeWidth="3" fill="none"><path d="M0 480H800" strokeOpacity=".4" />{[[190, 1], [430, 1.35], [640, .85]].map(([x, s], k) => <g key={k} transform={`translate(${x} 480) scale(${s})`}><path d="M-22 -250V-160L-90 -20Q-100 0 -76 0H76Q100 0 90 -20L22 -160V-250M-34 -250H34" /><path d="M-62 -76Q-20 -94 10 -76T62 -76L90 -18Q98 0 76 0H-76Q-98 0 -90 -18Z" fill="#008C95" fillOpacity=".65" stroke="none" />{n(7).map((b) => <circle key={b} cx={-40 + r() * 80} cy={-70 - r() * 130} r={3 + r() * 6} strokeWidth="1.5" />)}</g>)}</g>
    case 'warehouse': return <><path d="M400 210L0 600H800Z" fill="#12304d" />{n(6).map((k) => { const s = 1 - k * 0.14; return [-1, 1].map((side) => <g key={`${k}${side}`} transform={`translate(${400 + side * 390 * s} ${210 + 300 * s}) scale(${s})`}>{n(4).map((y) => <g key={y}><rect x={-75} y={-y * 100 - 70} width="68" height="70" fill="url(#pipe)" /><rect x={5} y={-y * 100 - 70} width="68" height="70" fill="#1d4e73" /><path d={`M-90 ${-y * 100}H90`} stroke="#20B8C5" strokeWidth="5" /></g>)}</g>) })}</>
    default: return <><g fill="#24577a">{n(9).map((x) => { const h = 90 + r() * 250, x0 = 300 + x * 58; return <g key={x}><rect x={x0} y={600 - h} width={30 + r() * 26} height={h} rx="14" /><rect x={x0 + 10} y={560 - h} width="8" height="50" /></g> })}</g><g stroke="#20B8C5" strokeOpacity=".35" strokeWidth="2" fill="none"><path d="M260 520H800M280 450H800M330 380H640" />{n(16).map((x) => <path key={x} d={`M${300 + x * 34} 450l34 70`} />)}</g><g>{n(60).map((x) => <circle key={x} cx={330 + r() * 460} cy={250 + r() * 330} r="2.2" fill="#9fdfe5" opacity={r()} />)}</g></>
  }
}

export default function Art({ kind, className = '', label }: { kind: string; className?: string; label?: string }) {
  const photo = PHOTOS[kind]
  if (photo) return <img src={photo} alt={label ?? ''} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={`h-full w-full ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0B1F35" /><stop offset="1" stopColor="#0a3a4c" /></linearGradient>
        <radialGradient id="ball" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#8fdbe2" /><stop offset="1" stopColor="#0b4558" /></radialGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".3" stopColor="#20B8C5" stopOpacity=".6" /><stop offset="1" stopColor="#20B8C5" stopOpacity="0" /></radialGradient>
        <linearGradient id="pipe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7f9bb3" /><stop offset="1" stopColor="#1d3a57" /></linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)" />
      <Scene kind={kind} />
    </svg>
  )
}

// Granule / powder swatch for product cards.
export function Swatch({ seed }: { seed: string }) {
  const h = [...seed].reduce((a, c) => a + c.charCodeAt(0), 7)
  const r = rnd(h * 31 + 1)
  const round = /sphere|lumidisp|emulsion|binder|dop|dbp|resin/i.test(seed)
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="400" height="260" fill="#E5E9EF" />
      {Array.from({ length: 230 }, (_, i) => {
        const x = 200 + (r() - 0.5) * 330 * r() ** 0.3, y = 250 - r() * r() * 190 * (1 - Math.abs(x - 200) / 220), s = 4 + r() * 11
        const f = ['#ffffff', '#c5d0da', '#8ea3b5', '#f5f7f9', /pigment/i.test(seed) ? ['#008C95', '#0B1F35', '#c2703d'][i % 3] : '#dbe3ea'][Math.floor(r() * 5)]
        return round ? <circle key={i} cx={x} cy={y} r={s} fill={f} stroke="#64748B" strokeOpacity=".35" />
          : <path key={i} d={`M${x} ${y - s}l${s} ${s * 0.7}l${-s * 0.4} ${s}l${-s} ${-s * 0.3}z`} fill={f} stroke="#64748B" strokeOpacity=".3" />
      })}
    </svg>
  )
}
