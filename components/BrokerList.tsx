'use client'

import { useState } from 'react'
import { Info, ChevronDown, Loader2 } from 'lucide-react'
import { brokers } from '@/lib/data'
import BrokerCard from './BrokerCard'

const PAGE_SIZE = 10

export default function BrokerList() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [loading, setLoading] = useState(false)

  const visibleBrokers = brokers.slice(0, visibleCount)
  const hasMore = visibleCount < brokers.length
  const remaining = brokers.length - visibleCount

  function handleLoadMore() {
    setLoading(true)
    // Simulate a brief async fetch for UX realism
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, brokers.length))
      setLoading(false)
    }, 400)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* List header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-400 text-sm">
          <span className="text-white font-semibold">3,480+</span> brokers reviewed
        </p>
        <div className="flex items-center gap-1.5 text-gray-400 text-sm">
          <span>Updated: May 14, 2026</span>
          <button className="hover:text-gray-300 transition-colors" aria-label="Info">
            <Info size={14} />
          </button>
        </div>
      </div>

      {/* Broker cards */}
      <div className="flex flex-col gap-3">
        {visibleBrokers.map((broker) => (
          <BrokerCard key={broker.id} broker={broker} />
        ))}
      </div>

      {/* Load More / End state */}
      <div className="mt-6">
        {hasMore ? (
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="flex items-center gap-2.5 bg-[#131313] hover:bg-[#1a1a1a] disabled:opacity-60 disabled:cursor-not-allowed border border-[#2a2a2a] hover:border-[#3a3a3a] text-white font-semibold text-sm px-8 py-3 rounded-xl transition-all duration-150 group"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-[#00c853]" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <ChevronDown size={16} className="text-[#00c853] group-hover:translate-y-0.5 transition-transform" />
                  <span>Load More Brokers</span>
                  <span className="text-gray-500 font-normal">
                    ({Math.min(PAGE_SIZE, remaining)} of {remaining} remaining)
                  </span>
                </>
              )}
            </button>

            {/* Progress indicator */}
            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1.5">
                <span>Showing {visibleCount} of {brokers.length} brokers</span>
                <span>{Math.round((visibleCount / brokers.length) * 100)}%</span>
              </div>
              <div className="h-1 bg-[#1e1e1e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#00c853] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(visibleCount / brokers.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          /* All brokers shown — show the full ranking CTA */
          <div className="rounded-xl overflow-hidden flex flex-col sm:flex-row">
            <div className="flex-1 bg-[#131313] border border-[#222] sm:rounded-l-xl flex items-center gap-4 px-5 py-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#f5c518">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-base">See Full Ranking List →</p>
                <p className="text-gray-500 text-xs mt-0.5">View all 100 brokers ranked</p>
              </div>
            </div>
            <div className="bg-[#00c853] sm:rounded-r-xl flex items-center gap-3 px-5 py-4">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <p className="text-black font-bold text-sm">100% Independent</p>
                <p className="text-black/70 text-xs">Unbiased Reviews</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
