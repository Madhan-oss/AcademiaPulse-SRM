import { motion, AnimatePresence } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import { RefreshCw, GraduationCap, Wifi, WifiOff } from 'lucide-react'
import { useStatus } from '@/hooks/useStatus'
import { cn } from '@/lib/utils'

export function TopBar() {
  const { data, refreshing, lastRefreshAt, triggerRefresh } = useStatus()

  const syncTime = lastRefreshAt
    ? lastRefreshAt
    : data?.last_scrape?.run_at
    ? new Date(data.last_scrape.run_at)
    : null

  const isOnline = data?.ok === true

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 flex items-center px-6 gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-auto">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg flex items-center justify-center shadow-sm">
          <GraduationCap className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
        </div>
        <span className="font-bold text-slate-900 text-lg tracking-tight">
          Academia<span className="text-indigo-600">Pulse</span>
        </span>
      </div>

      {/* Connection status */}
      <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
        {isOnline ? (
          <Wifi className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <WifiOff className="w-3.5 h-3.5 text-red-400" />
        )}
        {isOnline ? 'Backend connected' : 'Backend offline'}
      </div>

      {/* Sync status */}
      <AnimatePresence mode="wait">
        {syncTime ? (
          <motion.span
            key="synced"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hidden md:block text-xs text-slate-400"
          >
            Synced {formatDistanceToNow(syncTime, { addSuffix: true })}
          </motion.span>
        ) : (
          <motion.span
            key="never"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hidden md:block text-xs text-slate-400"
          >
            Not yet synced
          </motion.span>
        )}
      </AnimatePresence>

      {/* Refresh button */}
      <motion.button
        id="refresh-btn"
        onClick={triggerRefresh}
        disabled={refreshing}
        whileTap={{ scale: 0.95 }}
        whileHover={{
          boxShadow: '0 0 0 3px rgba(79,70,229,0.15)',
        }}
        className={cn(
          'flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
          refreshing
            ? 'bg-indigo-50 text-indigo-400 cursor-not-allowed'
            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200'
        )}
      >
        <motion.span
          animate={refreshing ? { rotate: 360 } : { rotate: 0 }}
          transition={refreshing ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </motion.span>
        <span className="hidden sm:inline">
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </span>
      </motion.button>
    </header>
  )
}
