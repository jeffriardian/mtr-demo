import { RefreshCw, Shield, Tag, CheckCircle } from 'lucide-react'

const items = [
  {
    icon: RefreshCw,
    title: 'Updated Daily',
    subtitle: 'Latest data & offers',
  },
  {
    icon: Shield,
    title: '100% Independent',
    subtitle: 'Unbiased reviews',
  },
  {
    icon: Tag,
    title: 'Best Price Guarantee',
    subtitle: 'We compare, you save',
  },
  {
    icon: CheckCircle,
    title: 'Secure & Verified',
    subtitle: 'Safe broker recommendations',
  },
]

export default function TrustBar() {
  return (
    <div className="bg-[#0f0f0f] border-t border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.title} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#00c853]/10 border border-[#00c853]/15 flex items-center justify-center flex-shrink-0">
                <item.icon size={14} className="text-[#00c853]" />
              </div>
              <div>
                <p className="text-white text-xs font-semibold">{item.title}</p>
                <p className="text-gray-500 text-[10px]">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
