import { motion } from 'framer-motion'
import { Clock, MapPin } from 'lucide-react'
import { useTimetable } from '@/hooks/useTimetable'
import type { TimetableItem } from '@/lib/api'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

const SUBJECT_COLORS: Record<string, string> = {
  '21CSC305J': 'bg-indigo-50 border-indigo-200 text-indigo-800',
  '21CSC301J': 'bg-violet-50 border-violet-200 text-violet-800',
  '21CSC302J': 'bg-teal-50 border-teal-200 text-teal-800',
  '21CSC303J': 'bg-sky-50 border-sky-200 text-sky-800',
  '21CSC304J': 'bg-orange-50 border-orange-200 text-orange-800',
  '21CSL301J': 'bg-emerald-50 border-emerald-200 text-emerald-800',
  '21CSL302J': 'bg-rose-50 border-rose-200 text-rose-800',
}

function getSubjectColor(code: string): string {
  return SUBJECT_COLORS[code] ?? 'bg-slate-50 border-slate-200 text-slate-700'
}

function isCurrentPeriod(item: TimetableItem): boolean {
  const now = new Date()
  const nowMins = now.getHours() * 60 + now.getMinutes()
  const [sh, sm] = (item.start_time || '00:00').split(':').map(Number)
  const [eh, em] = (item.end_time || '00:00').split(':').map(Number)
  const startMins = sh * 60 + sm
  const endMins = eh * 60 + em
  return nowMins >= startMins && nowMins < endMins
}

export default function Timetable() {
  const { data, loading, error, refetch } = useTimetable()

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  // Group by day
  const byDay: Record<string, TimetableItem[]> = {}
  DAYS.forEach(d => { byDay[d] = [] })
  data?.forEach(item => {
    if (byDay[item.day_of_week]) {
      byDay[item.day_of_week].push(item)
    }
  })
  DAYS.forEach(d => {
    byDay[d].sort((a, b) => a.period_number - b.period_number)
  })

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6 space-y-6 max-w-6xl mx-auto"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-6 h-6 text-violet-600" />
          Timetable
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Weekly schedule — today is <span className="font-medium text-slate-600">{today}</span>
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {DAYS.map(d => (
            <div key={d} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 animate-pulse h-48" />
          ))}
        </div>
      ) : error ? (
        <EmptyState
          title="Failed to load timetable"
          description={error}
          action={{ label: 'Retry', onClick: refetch }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {DAYS.map((day, dayIdx) => {
            const isToday = day === today
            const classes = byDay[day]

            return (
              <motion.div
                key={day}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: dayIdx * 0.07, duration: 0.35 }}
                className={cn(
                  'rounded-2xl overflow-hidden shadow-sm border',
                  isToday
                    ? 'border-indigo-200 ring-1 ring-indigo-200'
                    : 'border-slate-100'
                )}
              >
                {/* Day header */}
                <div
                  className={cn(
                    'px-4 py-3',
                    isToday
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white border-b border-slate-100 text-slate-700'
                  )}
                >
                  <p className="text-sm font-semibold">{day}</p>
                  {isToday && (
                    <p className="text-indigo-200 text-xs">Today</p>
                  )}
                </div>

                {/* Classes */}
                <div className={cn('p-3 space-y-2 min-h-32', isToday ? 'bg-indigo-50/30' : 'bg-white')}>
                  {classes.length === 0 ? (
                    <p className="text-xs text-slate-300 text-center py-4">No classes</p>
                  ) : (
                    classes.map((item) => {
                      const isCurrent = isToday && isCurrentPeriod(item)
                      return (
                        <motion.div
                          key={`${item.day_of_week}-${item.period_number}`}
                          animate={isCurrent ? {
                            boxShadow: ['0 0 0 0 rgba(79,70,229,0)', '0 0 0 4px rgba(79,70,229,0.15)', '0 0 0 0 rgba(79,70,229,0)'],
                          } : {}}
                          transition={isCurrent ? { duration: 2, repeat: Infinity } : {}}
                          className={cn(
                            'rounded-xl p-2.5 border text-xs',
                            getSubjectColor(item.subject_code || ''),
                            isCurrent && 'ring-2 ring-indigo-400 ring-offset-1'
                          )}
                        >
                          {isCurrent && (
                            <div className="flex items-center gap-1 mb-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse inline-block" />
                              <span className="text-indigo-600 font-bold text-xs">Now</span>
                            </div>
                          )}
                          <p className="font-semibold leading-tight">
                            {item.subject_name?.split(' ').slice(0, 3).join(' ')}
                          </p>
                          <p className="opacity-70 mt-0.5">{item.start_time} – {item.end_time}</p>
                          <div className="flex items-center gap-1 mt-1 opacity-70">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span className="truncate">{item.room}</span>
                          </div>
                        </motion.div>
                      )
                    })
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
