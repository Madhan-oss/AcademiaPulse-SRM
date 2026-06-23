import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { AnimatedNumber } from './AnimatedNumber'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
  trend?: 'up' | 'down' | 'neutral'
  subtitle?: string
  delay?: number
  className?: string
}

export function StatCard({
  title,
  value,
  suffix = '',
  prefix = '',
  decimals = 1,
  icon: Icon,
  iconColor = 'text-indigo-600',
  iconBg = 'bg-indigo-50',
  subtitle,
  delay = 0,
  className,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(79,70,229,0.1)' }}
      className={cn(
        'bg-white rounded-2xl p-6 shadow-sm border border-slate-100 cursor-default',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            {title}
          </p>
          <div className="text-3xl font-bold text-slate-900">
            <AnimatedNumber
              value={value}
              decimals={decimals}
              suffix={suffix}
              prefix={prefix}
            />
          </div>
          {subtitle && (
            <p className="text-xs text-slate-400">{subtitle}</p>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', iconBg)}>
          <Icon className={cn('w-5 h-5', iconColor)} />
        </div>
      </div>
    </motion.div>
  )
}
