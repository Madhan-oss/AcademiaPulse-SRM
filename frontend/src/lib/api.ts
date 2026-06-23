// Typed API client for Academia Pulse
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export interface AttendanceItem {
  subject_code: string
  subject_name: string
  percentage: number
  present_count: number
  total_count: number
  scraped_at?: string
}

export interface MarksItem {
  subject_code: string
  subject_name: string
  test_name: string
  marks_obtained: number
  max_marks: number
  scraped_at?: string
}

export interface TimetableItem {
  day_of_week: string
  period_number: number
  start_time: string
  end_time: string
  subject_code: string
  subject_name: string
  room: string
  faculty: string
  scraped_at?: string
}

export interface Profile {
  name: string
  register_number: string
  department: string
  semester: string
  batch: string
  section: string
  campus: string
}

export interface ApiStatus {
  ok: boolean
  server_time: string
  db_connected: boolean
  last_scrape: {
    status: string
    message: string
    run_at: string | null
  }
}

export interface ApiResponse<T> {
  data: T
  source: 'database' | 'stub'
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
  })
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`)
  return res.json() as Promise<T>
}

export const api = {
  getAttendance: () =>
    fetchJson<ApiResponse<AttendanceItem[]>>('/api/attendance'),

  getMarks: () =>
    fetchJson<ApiResponse<MarksItem[]>>('/api/marks'),

  getTimetable: () =>
    fetchJson<ApiResponse<TimetableItem[]>>('/api/timetable'),

  getProfile: () =>
    fetchJson<ApiResponse<Profile>>('/api/profile'),

  getStatus: () =>
    fetchJson<ApiStatus>('/api/status'),

  refresh: async () => {
    const res = await fetch(`${BASE_URL}/api/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
    if (!res.ok) throw new Error(`Refresh failed: ${res.status}`)
    return res.json()
  },
}
