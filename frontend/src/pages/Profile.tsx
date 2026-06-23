import type { ElementType } from 'react'
import { motion } from 'framer-motion'
import { User, Hash, Building2, BookOpen, Users, MapPin } from 'lucide-react'
import { useProfile } from '@/hooks/useProfile'
import { SkeletonCard } from '@/components/ui/Skeleton'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

interface InfoRowProps {
  icon: ElementType
  label: string
  value: string
}

function InfoRow({ icon: Icon, label, value }: InfoRowProps) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      className="flex items-center gap-4 py-4 border-b border-slate-50 last:border-0"
    >
      <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-indigo-600" />
      </div>
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
      </div>
    </motion.div>
  )
}

export default function Profile() {
  const { data, loading } = useProfile()

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6 space-y-6 max-w-2xl mx-auto"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <User className="w-6 h-6 text-slate-600" />
          Profile
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Your student profile</p>
      </div>

      {loading ? (
        <SkeletonCard />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
        >
          {/* Gradient header */}
          <div className="h-24 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 relative">
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px),
                  radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
                backgroundSize: '32px 32px',
              }}
            />
          </div>

          {/* Avatar */}
          <div className="px-6 relative">
            <div className="-mt-10 w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {data?.name?.charAt(0) ?? '?'}
                </span>
              </div>
            </div>
          </div>

          {/* Name + register number */}
          <div className="px-6 pt-4 pb-2">
            <h2 className="text-xl font-bold text-slate-900">{data?.name ?? '—'}</h2>
            <p className="text-slate-400 text-sm">{data?.register_number ?? '—'}</p>
          </div>

          {/* Details */}
          <div className="px-6 pb-6">
            <InfoRow icon={Building2} label="Department" value={data?.department ?? '—'} />
            <InfoRow icon={BookOpen} label="Semester" value={data?.semester ?? '—'} />
            <InfoRow icon={Hash} label="Batch" value={data?.batch ?? '—'} />
            <InfoRow icon={Users} label="Section" value={data?.section ?? '—'} />
            <InfoRow icon={MapPin} label="Campus" value={data?.campus ?? '—'} />
          </div>
        </motion.div>
      )}

      {/* Note */}
      <p className="text-xs text-slate-300 text-center">
        Profile data is loaded from stub data until the scraper is configured.
      </p>
    </motion.div>
  )
}
