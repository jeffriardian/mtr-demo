import { Trophy, Shield, Gift, BookOpen } from 'lucide-react'
import { stats } from '@/lib/data'

const features = [
  {
    icon: Trophy,
    title: "World's Top 100 Brokers",
    subtitle: 'Rated & Reviewed',
  },
  {
    icon: Shield,
    title: 'Broker Awards & Rankings',
    subtitle: 'Trusted & Transparent',
  },
  {
    icon: Gift,
    title: 'Exclusive Bonuses & Promotions',
    subtitle: 'Best Offers, Updated',
  },
  {
    icon: BookOpen,
    title: 'In-Depth Reviews',
    subtitle: 'Unbiased & Detailed',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={star <= Math.floor(rating) ? '#f5c518' : star === Math.ceil(rating) && rating % 1 >= 0.5 ? 'url(#half)' : '#333'}
          className="flex-shrink-0"
        >
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#f5c518" />
              <stop offset="50%" stopColor="#333" />
            </linearGradient>
          </defs>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  )
}

// Decorative SVG candlestick chart
function CandlestickDecor() {
  const candles = [
    { x: 10, open: 80, close: 50, high: 40, low: 90 },
    { x: 30, open: 50, close: 30, high: 20, low: 60 },
    { x: 50, open: 30, close: 55, high: 15, low: 65 },
    { x: 70, open: 55, close: 35, high: 25, low: 65 },
    { x: 90, open: 35, close: 15, high: 5, low: 45 },
    { x: 110, open: 15, close: 40, high: 5, low: 50 },
    { x: 130, open: 40, close: 20, high: 10, low: 50 },
    { x: 150, open: 20, close: 45, high: 10, low: 55 },
  ]

  return (
    <svg
      viewBox="0 0 200 100"
      className="absolute right-0 top-0 h-full w-1/2 md:w-2/5 opacity-[0.12] pointer-events-none"
      preserveAspectRatio="xMaxYMid meet"
    >
      {candles.map((c, i) => {
        const isGreen = c.close < c.open
        const color = isGreen ? '#00c853' : '#ef4444'
        const bodyTop = Math.min(c.open, c.close)
        const bodyH = Math.abs(c.open - c.close)
        return (
          <g key={i}>
            <line x1={c.x} y1={c.high} x2={c.x} y2={c.low} stroke={color} strokeWidth="1" />
            <rect x={c.x - 4} y={bodyTop} width="8" height={Math.max(bodyH, 2)} fill={color} rx="1" />
          </g>
        )
      })}
      {/* Trend line */}
      <polyline
        points="10,80 30,50 50,30 70,35 90,15 110,20 130,12 150,8 170,5"
        fill="none"
        stroke="#00c853"
        strokeWidth="1.5"
        strokeDasharray="none"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative bg-[#0d1a12] border-b border-[#1a2e1e] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
          {/* Left: headline + features */}
          <div className="flex-1 min-w-0 relative">
            <CandlestickDecor />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-3 font-display relative z-10">
              Find The Best Brokers in{' '}
              <span className="text-[#00c853]">2026</span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base mb-6 max-w-xl relative z-10">
              Compare broker reviews, awards, rankings, and exclusive bonuses.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
              {features.map((f) => (
                <div key={f.title} className="flex flex-col items-center sm:items-start gap-1.5 text-center sm:text-left">
                  <div className="w-9 h-9 rounded-lg bg-[#00c853]/10 border border-[#00c853]/20 flex items-center justify-center flex-shrink-0">
                    <f.icon size={16} className="text-[#00c853]" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold leading-tight">{f.title}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{f.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stats card */}
          <div className="md:w-56 flex-shrink-0">
            <div className="bg-[#111] border border-[#222] rounded-xl p-4">
              {/* Reviewer avatars */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex -space-x-2">
                  {['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'].map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-[#111] flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: color }}
                    >
                      {['A', 'B', 'C', 'D', 'E'][i]}
                    </div>
                  ))}
                </div>
              </div>
              <StarRating rating={stats.avgRating} />
              <p className="text-[#f5c518] font-bold text-2xl mt-1">
                {stats.avgRating}
              </p>
              <p className="text-[#00c853] font-bold text-xl mt-2">
                {stats.totalBrokers.toLocaleString()}+
              </p>
              <p className="text-gray-400 text-xs mt-0.5">Brokers Reviewed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
