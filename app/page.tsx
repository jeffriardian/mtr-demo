import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FilterBar from '@/components/FilterBar'
import BrokerList from '@/components/BrokerList'
import TrustBar from '@/components/TrustBar'
import MobileNav from '@/components/MobileNav'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <FilterBar />
      <BrokerList />
      <TrustBar />
      <MobileNav />
    </main>
  )
}
