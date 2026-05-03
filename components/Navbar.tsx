'use client'

import { useState } from 'react'
import { Search, Menu, X, ChevronDown } from 'lucide-react'
import { navItems } from '@/lib/data'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Mobile: hamburger */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <a href="/" className="flex items-center gap-1 flex-shrink-0">
            <span className="text-white font-bold text-xl tracking-tight font-display">
              MyTrading
            </span>
            <span className="text-[#00c853] font-bold text-xl tracking-tight font-display">
              Reviews
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  item.active
                    ? 'text-[#00c853] border-b-2 border-[#00c853] rounded-none'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Search">
              <Search size={18} />
            </button>
            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#00c853] hover:bg-[#00e060] text-black font-bold text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Get Listed
            </a>
            <a
              href="#"
              className="sm:hidden inline-flex items-center bg-[#00c853] hover:bg-[#00e060] text-black font-bold text-xs px-3 py-1.5 rounded-lg transition-colors"
            >
              Get Listed
            </a>
          </div>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1e1e1e] bg-[#0f0f0f]">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  item.active
                    ? 'text-[#00c853] bg-[#00c853]/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
