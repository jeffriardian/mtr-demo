'use client'

import { Trophy, LayoutGrid, Gift, MessageSquare, MoreHorizontal } from 'lucide-react'

const tabs = [
  { icon: Trophy, label: 'Rankings', active: true },
  { icon: LayoutGrid, label: 'Categories' },
  { icon: Gift, label: 'Bonuses' },
  { icon: MessageSquare, label: 'Reviews' },
  { icon: MoreHorizontal, label: 'More' },
]

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0f0f0f] border-t border-[#1e1e1e] z-50">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-colors ${
              tab.active ? 'text-[#00c853]' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <tab.icon size={20} />
            <span className="text-[9px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
