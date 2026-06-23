import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Calculator, Info } from 'lucide-react'
import { useAttendance } from '@/hooks/useAttendance'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Cell
} from 'recharts'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

function getBadgeVariant(pct: number): 'green' | 'amber' | 'red' {
  if (pct >= 85) return 'green'
  if (pct >= 75) return 'amber'
  return 'red'
}

function BunkCalculator({ present, total }: { present: number; total: number }) {
  const canBunk = Math.max(0, Math.floor((present - 0.75 * total) / 0.75))
  const needToAttend = present / total >= 0.75
    ? 0
    : Math.ceil((0.75 * total - present) / 0.25)

  return (
    <div className="mt-3 p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-100">
      <div className="flex items-center gap-1.5 text-slate-500 font-medium mb-1">
        <Calculator className="w-3.5 h-3.5" />
        Bunk Calculator
      </div>
      {present / total >= 0.75 ? (
        <p className="text-emerald-600 font-medium">
          You can miss <span className="font-bold">{canBunk}</span> more class{canBunk !== 1 ? 'es' : ''} and stay above 75%.
        </p>
      ) : (
        <p className="text-red-600 font-medium">
          Attend <span className="font-bold">{needToAttend}</span> consecutive class{needToAttend !== 1 ? 'es' : ''} to reach 75%.
        </p>
      )}
    </div>
  )
}

export default function Attendance() {
  const { data, loading, error, refetch } = useAttendance()
  const [expanded, setExpanded] = useState<string | null>(null)

  const chartData = data?.map(s => ({
    name: s.subject_name.split(' ').slice(0, 2).join(' '),
    pct: parseFloat(s.percentage.toFixed(1)),
  })) ?? []

  const getBarColor = (pct: number) =>
    pct >= 85 ? '#10b981' : pct >= 75 ? '#f59e0b' : '#ef4444'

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
          <CalendarCheck className="w-6 h-6 text-indigo-600" />
          Attendance
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Subject-wise attendance with bunk calculator
        </p>
      </div>

      {/* Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Attendance % by Subject</h2>
        {loading ? (
          <div className="h-48 bg-slate-50 rounded-xl animate-pulse" />
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
                  fontSize: 12,
                }}
                formatter={(value: unknown) => [`${value}%`, 'Attendance']}
              />
              <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: '75%', position: 'insideTopRight', fontSize: 11, fill: '#ef4444' }} />
              <ReferenceLine y={85} stroke="#10b981" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: '85%', position: 'insideTopRight', fontSize: 11, fill: '#10b981' }} />
              <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={getBarColor(entry.pct)} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </motion.div>

      {/* Subject Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-50 flex items-center gap-2">
          <h2 className="text-sm font-semibold text-slate-700">Subject Details</h2>
          <div className="ml-auto flex items-center gap-1 text-xs text-slate-400">
            <Info className="w-3.5 h-3.5" />
            Click a row for bunk calculator
          </div>
        </div>

        {loading ? (
          <div className="divide-y divide-slate-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-5 flex gap-4 items-center">
                <div className="flex-1 h-4 bg-slate-100 rounded animate-pulse" />
                <div className="w-16 h-4 bg-slate-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : error ? (
          <EmptyState
            title="Failed to load attendance"
            description={error}
            action={{ label: 'Retry', onClick: refetch }}
          />
        ) : !data || data.length === 0 ? (
          <EmptyState
            title="No attendance data yet"
            description="Hit Refresh in the top bar to pull your data from the portal."
          />
        ) : (
          <div className="divide-y divide-slate-50">
            {data.map((s) => (
              <div key={s.subject_code}>
                <motion.div
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  onClick={() => setExpanded(expanded === s.subject_code ? null : s.subject_code)}
                  className="flex items-center gap-4 px-5 py-4 cursor-pointer select-none"
                >
                  {/* Colored left bar */}
                  <div
                    className="w-1 h-10 rounded-full shrink-0"
                    style={{
                      backgroundColor: s.percentage >= 85
                        ? '#10b981'
                        : s.percentage >= 75
                        ? '#f59e0b'
                        : '#ef4444',
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{s.subject_name}</p>
                    <p className="text-xs text-slate-400">{s.subject_code} · {s.present_count}/{s.total_count} classes</p>
                  </div>
                  <Badge variant={getBadgeVariant(s.percentage)}>
                    {s.percentage.toFixed(1)}%
                  </Badge>
                </motion.div>

                {/* Bunk calculator expand */}
                <motion.div
                  initial={false}
                  animate={{ height: expanded === s.subject_code ? 'auto' : 0, opacity: expanded === s.subject_code ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-10 pb-4">
                    <BunkCalculator present={s.present_count} total={s.total_count} />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> ≥85% Safe
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> 75–85% Watch
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> &lt;75% At Risk
        </span>
      </div>
    </motion.div>
  )
}
