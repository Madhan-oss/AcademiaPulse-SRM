import { motion } from 'framer-motion'
import { BookOpen, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { useMarks } from '@/hooks/useMarks'
import type { MarksItem } from '@/lib/api'
import { EmptyState } from '@/components/ui/EmptyState'
import { SkeletonCard } from '@/components/ui/Skeleton'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

function AnimatedProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  )
}

function TrendIcon({ items }: { items: MarksItem[] }) {
  if (items.length < 2) return <Minus className="w-3.5 h-3.5 text-slate-300" />
  const first = items[0].marks_obtained / items[0].max_marks
  const last = items[items.length - 1].marks_obtained / items[items.length - 1].max_marks
  const diff = last - first
  if (diff > 0.05) return <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
  if (diff < -0.05) return <TrendingDown className="w-3.5 h-3.5 text-red-500" />
  return <Minus className="w-3.5 h-3.5 text-slate-400" />
}

function getBarColor(pct: number) {
  if (pct >= 80) return '#6366f1'
  if (pct >= 60) return '#0d9488'
  return '#f59e0b'
}

export default function Marks() {
  const { data, loading, error, refetch } = useMarks()

  // Group by subject
  const grouped: Record<string, { name: string; items: MarksItem[] }> = {}
  data?.forEach(m => {
    if (!grouped[m.subject_code]) {
      grouped[m.subject_code] = { name: m.subject_name, items: [] }
    }
    grouped[m.subject_code].items.push(m)
  })

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6 space-y-6 max-w-5xl mx-auto"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-teal-600" />
          Internal Marks
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">CAT scores per subject with trends</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : error ? (
        <EmptyState
          title="Failed to load marks"
          description={error}
          action={{ label: 'Retry', onClick: refetch }}
        />
      ) : Object.keys(grouped).length === 0 ? (
        <EmptyState
          title="No marks data yet"
          description="Trigger a refresh to pull your internal marks."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(grouped).map(([code, { name, items }], cardIdx) => (
            <motion.div
              key={code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: cardIdx * 0.08, duration: 0.4 }}
              whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
            >
              {/* Subject header */}
              <div className="flex items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{code}</p>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-lg">
                  <TrendIcon items={items} />
                  <span className="text-xs text-slate-500">trend</span>
                </div>
              </div>

              {/* Tests */}
              <div className="space-y-4">
                {items.map((m) => {
                  const pct = (m.marks_obtained / m.max_marks) * 100
                  const barColor = getBarColor(pct)
                  return (
                    <div key={m.test_name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-slate-600">{m.test_name}</span>
                        <span className="text-xs font-bold text-slate-800">
                          {m.marks_obtained}
                          <span className="text-slate-400 font-normal"> / {m.max_marks}</span>
                        </span>
                      </div>
                      <AnimatedProgressBar value={m.marks_obtained} max={m.max_marks} color={barColor} />
                      <p className="text-right text-xs text-slate-400 mt-1">
                        {pct.toFixed(0)}%
                      </p>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
