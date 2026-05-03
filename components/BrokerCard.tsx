import { ExternalLink, FileText, CheckCircle2 } from 'lucide-react'
import type { Broker } from '@/lib/data'

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#f5c518">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
      <span className="text-white font-semibold text-sm">{rating}</span>
      <span className="text-gray-500 text-xs">({count.toLocaleString()} reviews)</span>
    </div>
  )
}

function ScoreBadge({ score, label }: { score: number; label: string }) {
  const badgeClass =
    label === 'EXCELLENT'
      ? 'badge-excellent'
      : label === 'VERY GOOD'
      ? 'badge-very-good'
      : 'badge-good'

  return (
    <div className="text-right">
      <p className="text-gray-500 text-[10px] font-semibold tracking-wider uppercase mb-0.5">Score</p>
      <div className="flex items-baseline gap-0.5 justify-end">
        <span className="text-white font-bold text-3xl md:text-4xl leading-none">{score}</span>
        <span className="text-gray-400 text-base">/10</span>
      </div>
      <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide ${badgeClass}`}>
        {label}
      </span>
    </div>
  )
}

function RankBadge({ rank, rankColor }: { rank: number; rankColor: string }) {
  const gradients: Record<string, string> = {
    gold: 'from-yellow-400 to-yellow-600',
    silver: 'from-gray-400 to-gray-600',
    bronze: 'from-amber-600 to-amber-800',
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-9 h-9 md:w-10 md:h-10 rounded-lg bg-gradient-to-br ${gradients[rankColor]} flex items-center justify-center font-bold text-black text-lg md:text-xl`}
      >
        {rank}
      </div>
      {rank === 1 && (
        <div className="flex flex-col items-center">
          <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
            <path d="M0 0h18L9 20 0 0z" fill="#f5c518" opacity="0.9" />
          </svg>
          <span className="text-[8px] font-bold text-yellow-400 tracking-wider -mt-1">TOP PICK</span>
        </div>
      )}
    </div>
  )
}

function BrokerLogo({ name, logo, color }: { name: string; logo: string; color: string }) {
  return (
    <div
      className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0"
      style={{ backgroundColor: color, border: '1px solid rgba(255,255,255,0.1)' }}
    >
      {logo}
    </div>
  )
}

function StatItem({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-1 text-gray-500">
        {icon && <span className="text-gray-600">{icon}</span>}
        <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <span className="text-white font-bold text-sm md:text-base">{value}</span>
    </div>
  )
}

// Calendar icon
const CalIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="16" y1="2" x2="16" y2="6" />
  </svg>
)
const SpreadIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
)
const DepositIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
  </svg>
)
const ScaleIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="3" x2="12" y2="21" /><path d="M3 9l9-6 9 6" /><path d="M3 9c0 3.3 2.7 6 6 6h6c3.3 0 6-2.7 6-6" />
  </svg>
)
const ChartIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
)

export default function BrokerCard({ broker }: { broker: Broker }) {
  const isTopPick = broker.rank === 1

  return (
    <div
      className={`broker-card animate-fade-up bg-[#131313] border rounded-xl overflow-hidden transition-all duration-200 hover:border-gray-600 ${
        isTopPick ? 'card-top-pick border-yellow-500/50' : 'border-[#222]'
      }`}
    >
      {/* Desktop layout */}
      <div className="hidden md:flex items-stretch gap-0">
        {/* Rank column */}
        <div className="flex items-center justify-center px-4 py-5 w-20 flex-shrink-0">
          <RankBadge rank={broker.rank} rankColor={broker.rankColor} />
        </div>

        {/* Logo + info */}
        <div className="flex items-start gap-4 px-4 py-5 flex-1 min-w-0 border-l border-[#1e1e1e]">
          <BrokerLogo name={broker.name} logo={broker.logo} color={broker.logoColor} />

          <div className="flex-1 min-w-0">
            {/* Name + tags */}
            <div className="flex items-center flex-wrap gap-2 mb-1.5">
              <h2 className="text-white font-bold text-xl font-display">
                {broker.name}
              </h2>
              {broker.tags.map((tag) => (
                <span key={tag} className="tag-chip">{tag}</span>
              ))}
            </div>

            {/* Licenses */}
            <div className="flex items-center flex-wrap gap-1.5 mb-2">
              <span className="text-gray-500 text-xs">Licenses:</span>
              {broker.licenses.slice(0, 4).map((lic) => (
                <span key={lic} className="license-chip">{lic}</span>
              ))}
              {broker.licenses.length > 4 && (
                <span className="license-chip">+{broker.licenses.length - 4}</span>
              )}
            </div>

            {/* Exclusive + bonus */}
            <div className="flex items-center gap-2">
              {broker.isExclusive && <span className="exclusive-badge">EXCLUSIVE</span>}
              <span className="text-gray-400 text-xs">
                {broker.bonus || 'No bonus offered'}
              </span>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-6 mt-3 flex-wrap">
              <StatItem label="Founded" value={String(broker.founded)} icon={<CalIcon />} />
              <StatItem label="EUR/USD Spread" value={broker.spread} icon={<SpreadIcon />} />
              <StatItem label="Min. Deposit" value={broker.minDeposit} icon={<DepositIcon />} />
              <StatItem label="Leverage" value={broker.leverage} icon={<ScaleIcon />} />
              <StatItem label="Instruments" value={broker.instruments} icon={<ChartIcon />} />
            </div>

            {/* Rating */}
            <div className="mt-3">
              <StarRating rating={broker.rating} count={broker.reviewCount} />
            </div>
          </div>
        </div>

        {/* Right: score + CTAs */}
        <div className="flex flex-col items-end justify-between px-5 py-5 w-56 flex-shrink-0 border-l border-[#1e1e1e]">
          <ScoreBadge score={broker.score} label={broker.scoreLabel} />

          <div className="flex flex-col gap-2 w-full mt-4">
            <a
              href="#"
              className="btn-visit flex items-center justify-center gap-2 px-4 py-2.5 text-sm w-full"
            >
              Visit Broker
              <ExternalLink size={14} />
            </a>
            <a
              href="#"
              className="btn-review flex items-center justify-center gap-2 px-4 py-2 text-sm w-full"
            >
              <FileText size={13} />
              Read Review
            </a>
            <div className="verified-badge justify-center">
              <CheckCircle2 size={12} />
              <span>Verified &amp; Safe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden">
        {/* Top row: rank + name + score */}
        <div className="flex items-start justify-between p-4 pb-3">
          <div className="flex items-start gap-3">
            <RankBadge rank={broker.rank} rankColor={broker.rankColor} />
            <div>
              <div className="flex items-center flex-wrap gap-1.5 mb-1">
                <h2 className="text-white font-bold text-lg font-display">
                  {broker.name}
                </h2>
                {broker.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="tag-chip text-[10px]">{tag}</span>
                ))}
              </div>
              <div className="flex items-center flex-wrap gap-1 mb-1">
                <span className="text-gray-500 text-[10px]">Licenses:</span>
                {broker.licenses.slice(0, 3).map((lic) => (
                  <span key={lic} className="license-chip text-[9px] px-1">{lic}</span>
                ))}
                {broker.licenses.length > 3 && (
                  <span className="license-chip text-[9px] px-1">+{broker.licenses.length - 3}</span>
                )}
              </div>
              {broker.isExclusive && (
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="exclusive-badge">EXCLUSIVE</span>
                  <span className="text-gray-400 text-[10px]">{broker.bonus || 'No bonus offered'}</span>
                </div>
              )}
            </div>
          </div>
          <ScoreBadge score={broker.score} label={broker.scoreLabel} />
        </div>

        {/* Stats grid */}
        <div className="px-4 pb-3 border-t border-[#1e1e1e] pt-3">
          <div className="grid grid-cols-3 gap-x-4 gap-y-3">
            <StatItem label="Founded" value={String(broker.founded)} />
            <StatItem label="Spread" value={broker.spread} />
            <StatItem label="Min. Deposit" value={broker.minDeposit} />
            <StatItem label="Leverage" value={broker.leverage} />
            <StatItem label="Instruments" value={broker.instruments} />
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Bonus</span>
              <span className="text-yellow-400 font-bold text-xs">
                {broker.bonus ? broker.bonus : 'No bonus'}
              </span>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="px-4 pb-3">
          <StarRating rating={broker.rating} count={broker.reviewCount} />
        </div>

        {/* CTAs */}
        <div className="px-4 pb-4 flex gap-2.5">
          <a
            href="#"
            className="btn-review flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm"
          >
            <FileText size={13} />
            Read Review
          </a>
          <a
            href="#"
            className="btn-visit flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm"
          >
            Visit Broker
            <ExternalLink size={13} />
          </a>
        </div>
        <div className="pb-3 flex justify-center">
          <div className="verified-badge">
            <CheckCircle2 size={11} />
            <span>Verified &amp; Safe</span>
          </div>
        </div>
      </div>
    </div>
  )
}
