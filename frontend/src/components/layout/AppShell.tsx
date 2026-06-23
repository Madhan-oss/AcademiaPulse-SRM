import type { ReactNode } from 'react'
import { TopBar } from './TopBar'
import { Sidebar, MobileNav } from './Sidebar'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main
          id="main-content"
          className="flex-1 overflow-y-auto pb-20 md:pb-6"
        >
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
