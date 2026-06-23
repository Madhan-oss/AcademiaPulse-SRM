-- Academia Pulse Database Schema
-- Run this in your Neon SQL editor

CREATE TABLE IF NOT EXISTS attendance (
    id SERIAL PRIMARY KEY,
    subject_code TEXT NOT NULL,
    subject_name TEXT NOT NULL,
    percentage NUMERIC(5, 2),
    present_count INT DEFAULT 0,
    total_count INT DEFAULT 0,
    scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS marks (
    id SERIAL PRIMARY KEY,
    subject_code TEXT NOT NULL,
    subject_name TEXT NOT NULL,
    test_name TEXT NOT NULL,
    marks_obtained NUMERIC(6, 2),
    max_marks NUMERIC(6, 2),
    scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS timetable (
    id SERIAL PRIMARY KEY,
    day_of_week TEXT NOT NULL,
    period_number INT NOT NULL,
    start_time TEXT,
    end_time TEXT,
    subject_code TEXT,
    subject_name TEXT,
    room TEXT,
    faculty TEXT,
    scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scrape_log (
    id SERIAL PRIMARY KEY,
    status TEXT NOT NULL,  -- 'success' | 'error' | 'running'
    message TEXT,
    run_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_attendance_scraped_at ON attendance(scraped_at DESC);
CREATE INDEX IF NOT EXISTS idx_marks_scraped_at ON marks(scraped_at DESC);
CREATE INDEX IF NOT EXISTS idx_timetable_day ON timetable(day_of_week);
CREATE INDEX IF NOT EXISTS idx_scrape_log_run_at ON scrape_log(run_at DESC);
