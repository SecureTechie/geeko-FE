'use client'

import { useAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, ReactNode, useState } from 'react'
import ChatList from '../components/chatList/ChatList'
import './dashboardLayout.css'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { userId, isLoaded } = useAuth()
  const router = useRouter()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/sign-in')
    }
  }, [isLoaded, userId, router])

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!isLoaded) return (
    <div className="dashboardLayout">
      <div className="loadingState">
        <div className="loadingSpinner"></div>
        <p>Loading...</p>
      </div>
    </div>
  )

  return (
    <div className="dashboardLayout">
      {/* Toggle Button */}
      <button 
        className={`sidebarToggle ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Toggle sidebar"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Sidebar Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="sidebarOverlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`menu ${isSidebarOpen ? 'open' : 'closed'}`}>
        <ChatList />
      </div>

      {/* Main Content */}
      <div className="content">{children}</div>
    </div>
  )
}