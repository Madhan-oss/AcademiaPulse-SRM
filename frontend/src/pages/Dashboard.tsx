import { motion } from 'framer-motion'
import {
  CalendarCheck, BookOpen, TrendingUp, AlertTriangle,
  Clock, BarChart2
} from 'lucide-react'
import { useAttendance } from '@/hooks/useAttendance'
import { useMarks } from '@/hooks/useMarks'
import { useTimetable } from '@/hooks/useTimetable'
import { StatCard } from '@/components/ui/StatCard'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.08 } },
}

export default function Dashboard() {
  const { data: attendance, loading: attLoading } = useAttendance()
  const { data: marks } = useMarks()
  const { data: timetable } = useTimetable()

  // Compute overall attendance
  const overallAttendance = attendance
    ? attendance.reduce((sum, s) => sum + s.percentage, 0) / (attendance.length || 1)
    : 0

  // Latest CAT 2 score (most recent marks)
  const latestMark = marks
    ? marks.filter(m => m.test_name === 'CAT 2').slice(-1)[0]
    : null

  // Subjects below 75%
  const atRisk = attendance?.filter(s => s.percentage < 75) ?? []
  const needsAttention = attendance?.filter(s => s.percentage < 85 && s.percentage >= 75) ?? []

  // Next class (today's timetable)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const now = new Date()
  const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const nextClass = timetable
    ?.filter(c => c.day_of_week === today && c.start_time > nowTime)
    .sort((a, b) => a.start_time.localeCompare(b.start_time))[0]

  // Mini chart data
  const chartData = attendance?.map(s => ({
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
      className="p-6 space-y-8 max-w-7xl mx-auto"
    >
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Good morning 👋</h1>
        <p className="text-slate-400 text-sm mt-0.5">Here's your academic snapshot for today, {today}.</p>
      </div>

      {/* Hero Stats */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {attLoading ? (
          <>
            <SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard />
          </>
        ) : (
          <>
            <StatCard
              title="Overall Attendance"
              value={overallAttendance}
              suffix="%"
              decimals={1}
              icon={CalendarCheck}
              iconColor="text-indigo-600"
              iconBg="bg-indigo-50"
              subtitle={`${attendance?.length ?? 0} subjects tracked`}
              delay={0}
            />
            <StatCard
              title="At Risk Subjects"
              value={atRisk.length}
              decimals={0}
              icon={AlertTriangle}
              iconColor="text-red-500"
              iconBg="bg-red-50"
              subtitle="Below 75% threshold"
              delay={0.08}
            />
            <StatCard
              title="Latest CAT Score"
              value={latestMark ? latestMark.marks_obtained : 0}
              suffix={latestMark ? ` / ${latestMark.max_marks}` : ''}
              decimals={0}
              icon={BookOpen}
              iconColor="text-teal-600"
              iconBg="bg-teal-50"
              subtitle={latestMark?.test_name ?? 'No marks yet'}
              delay={0.16}
            />
            <StatCard
              title="Next Class"
              value={nextClass ? 1 : 0}
              decimals={0}
              icon={Clock}
              iconColor="text-violet-600"
              iconBg="bg-violet-50"
              subtitle={nextClass ? `${nextClass.subject_name.split(' ').slice(0, 2).join(' ')} at ${nextClass.start_time}` : 'No more classes today'}
              delay={0.24}
            />
          </>
        )}
      </motion.div>

      {/* Attendance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <div className="flex items-center gap-2 mb-6">
          <BarChart2 className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base font-semibold text-slate-800">Attendance Overview</h2>
          <span className="ml-auto text-xs text-slate-400">% attended per subject</span>
        </div>

        {attLoading ? (
          <div className="h-48 flex items-center justify-center text-slate-300">Loading chart…</div>
        ) : chartData.length === 0 ? (
          <EmptyState title="No attendance data" description="Trigger a refresh to load your data." />
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barSize={28}>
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
              <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={getBarColor(entry.pct)} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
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

      {/* At a Glance: subjects needing attention */}
      {!attLoading && (atRisk.length > 0 || needsAttention.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-semibold text-slate-800">Needs Attention</h2>
          </div>
          <div className="space-y-3">
            {[...atRisk, ...needsAttention].map(s => (
              <div key={s.subject_code} className="flex items-center justify-between gap-4 py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-700">{s.subject_name}</p>
                  <p className="text-xs text-slate-400">{s.subject_code}</p>
                </div>
                <Badge variant={s.percentage < 75 ? 'red' : 'amber'}>
                  {s.percentage.toFixed(1)}%
                </Badge>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
