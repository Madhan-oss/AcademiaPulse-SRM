import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { SkeletonCard } from '@/components/ui/Skeleton'

const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Attendance = lazy(() => import('@/pages/Attendance'))
const Marks = lazy(() => import('@/pages/Marks'))
const Timetable = lazy(() => import('@/pages/Timetable'))
const Profile = lazy(() => import('@/pages/Profile'))

function PageSuspense({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<PageSuspense><Dashboard /></PageSuspense>}
        />
        <Route
          path="/attendance"
          element={<PageSuspense><Attendance /></PageSuspense>}
        />
        <Route
          path="/marks"
          element={<PageSuspense><Marks /></PageSuspense>}
        />
        <Route
          path="/timetable"
          element={<PageSuspense><Timetable /></PageSuspense>}
        />
        <Route
          path="/profile"
          element={<PageSuspense><Profile /></PageSuspense>}
        />
      </Routes>
    </AnimatePresence>
  )
}

export function Router() {
  return (
    <BrowserRouter>
      <AppShell>
        <AnimatedRoutes />
      </AppShell>
    </BrowserRouter>
  )
}
