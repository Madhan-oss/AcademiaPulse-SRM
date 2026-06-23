import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  Clock,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { path: '/',          label: 'Dashboard',  icon: LayoutDashboard },
  { path: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { path: '/marks',     label: 'Marks',      icon: BookOpen },
  { path: '/timetable', label: 'Timetable',  icon: Clock },
  { path: '/profile',   label: 'Profile',    icon: User },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="hidden md:flex flex-col h-full bg-white border-r border-slate-100 relative overflow-hidden"
    >
      {/* Nav items */}
      <nav className="flex-1 py-4 space-y-1 px-2">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const isActive = path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(path)

          return (
            <NavLink key={path} to={path} id={`nav-${label.toLowerCase()}`}>
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative cursor-pointer',
                  isActive
                    ? 'text-indigo-700 bg-indigo-50'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-xl bg-indigo-50 border border-indigo-100"
                    transition={{ type: 'spring', duration: 0.3 }}
                  />
                )}
                <Icon
                  className={cn(
                    'w-4.5 h-4.5 relative z-10 shrink-0',
                    isActive ? 'text-indigo-600' : ''
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10 overflow-hidden whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-slate-100">
        <button
          id="sidebar-collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </motion.aside>
  )
}

// Mobile bottom navigation
export function MobileNav() {
  const location = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-t border-slate-100 flex">
      {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
        const isActive = path === '/'
          ? location.pathname === '/'
          : location.pathname.startsWith(path)

        return (
          <NavLink
            key={path}
            to={path}
            className="flex-1 flex flex-col items-center gap-1 py-2 text-xs"
          >
            <Icon
              className={cn(
                'w-5 h-5',
                isActive ? 'text-indigo-600' : 'text-slate-400'
              )}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span className={isActive ? 'text-indigo-600 font-medium' : 'text-slate-400'}>
              {label}
            </span>
          </NavLink>
        )
      })}
    </nav>
  )
}
