'use client'

import { useState } from 'react'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { filterOptions } from '@/lib/data'

export default function FilterBar() {
  const [activeSort, setActiveSort] = useState('Overall Score')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  return (
    <div className="bg-[#0f0f0f] border-b border-[#1e1e1e] sticky top-14 md:top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        {/* Desktop filter row */}
        <div className="hidden md:flex items-center gap-2 flex-wrap">
          {/* Filter button */}
          <button className="filter-pill active gap-2">
            <SlidersHorizontal size={14} />
            <span>Filter</span>
          </button>

          {/* Dropdown filters */}
          {['Regulation', 'Account Type', 'Min. Deposit', 'Leverage'].map((label) => (
            <button key={label} className="filter-pill">
              <span>{label}</span>
              <ChevronDown size={13} className="text-gray-500" />
            </button>
          ))}

          <button className="filter-pill">
            <SlidersHorizontal size={13} className="text-gray-500" />
            <span>More Filters</span>
            <ChevronDown size={13} className="text-gray-500" />
          </button>

          {/* Sort — pushed to right */}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-gray-500 text-sm">Sort by:</span>
            <button className="filter-pill">
              <span className="text-white font-semibold">{activeSort}</span>
              <ChevronDown size={13} />
            </button>
          </div>
        </div>

        {/* Mobile filter row */}
        <div className="md:hidden flex items-center gap-2">
          <button
            className="filter-pill active flex-shrink-0"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>

          {/* Horizontal scroll for filter pills on mobile */}
          <div className="flex-1 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 pr-2">
              {['Regulation', 'Account Type', 'Min. Deposit', 'Leverage'].map((label) => (
                <button key={label} className="filter-pill flex-shrink-0">
                  <span className="text-xs">{label}</span>
                  <ChevronDown size={11} className="text-gray-500" />
                </button>
              ))}
            </div>
          </div>

          {/* Sort dropdown mobile */}
          <div className="flex-shrink-0 flex items-center gap-1.5">
            <span className="text-gray-500 text-xs whitespace-nowrap">Sort by</span>
            <button className="filter-pill text-xs py-1.5 px-2.5">
              <span className="font-semibold">Score</span>
              <ChevronDown size={11} />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  )
}
