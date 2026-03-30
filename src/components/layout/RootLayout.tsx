import { Outlet } from 'react-router-dom'

import { Navbar } from '@/components/layout/Navbar'
import { ScrollToHash } from '@/components/layout/ScrollToHash'
import { FooterSection } from '@/components/sections/homepage/FooterSection'

export function RootLayout() {
  return (
    <div className="min-h-screen bg-hive-navy text-hive-text">
      <ScrollToHash />
      <Navbar />
      <Outlet />
      <FooterSection />
    </div>
  )
}
