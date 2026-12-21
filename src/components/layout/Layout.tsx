import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavBar } from './NavBar'
import { Footer } from './Footer'

export interface LayoutProps {
  children?: React.ReactNode
  footer?: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children, footer }) => {
  return (
    <div className="flex flex-col min-h-screen relative w-full overflow-x-hidden">
      <NavBar />
      <main className="flex-1 w-full">
        {children ?? <Outlet />}
      </main>
      {footer ?? <Footer />}
    </div>
  )
}

export default Layout
