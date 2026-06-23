"""
stub_data.py — Realistic mock data for demo / development mode.
Used when DB is empty or DATABASE_URL is not configured.
"""

STUB_PROFILE = {
    "name": "Madhav Krishnan",
    "register_number": "RA2211003010XXX",
    "department": "Computer Science and Engineering",
    "semester": "6th Semester",
    "batch": "2022–2026",
    "section": "A",
    "campus": "SRM Institute of Science and Technology, Kattankulathur",
}

STUB_ATTENDANCE = [
    {
        "subject_code": "21CSC305J",
        "subject_name": "Design and Analysis of Algorithms",
        "percentage": 91.3,
        "present_count": 42,
        "total_count": 46,
    },
    {
        "subject_code": "21CSC301J",
        "subject_name": "Theory of Computation",
        "percentage": 78.6,
        "present_count": 33,
        "total_count": 42,
    },
    {
        "subject_code": "21CSC302J",
        "subject_name": "Computer Networks",
        "percentage": 65.2,
        "present_count": 28,
        "total_count": 43,
    },
    {
        "subject_code": "21CSC303J",
        "subject_name": "Database Management Systems",
        "percentage": 87.5,
        "present_count": 35,
        "total_count": 40,
    },
    {
        "subject_code": "21CSC304J",
        "subject_name": "Machine Learning",
        "percentage": 82.0,
        "present_count": 41,
        "total_count": 50,
    },
    {
        "subject_code": "21CSL301J",
        "subject_name": "Algorithms Lab",
        "percentage": 95.0,
        "present_count": 19,
        "total_count": 20,
    },
    {
        "subject_code": "21CSL302J",
        "subject_name": "Networks Lab",
        "percentage": 70.0,
        "present_count": 14,
        "total_count": 20,
    },
]

STUB_MARKS = [
    # DAA
    {
        "subject_code": "21CSC305J",
        "subject_name": "Design and Analysis of Algorithms",
        "test_name": "CAT 1",
        "marks_obtained": 38.0,
        "max_marks": 50.0,
    },
    {
        "subject_code": "21CSC305J",
        "subject_name": "Design and Analysis of Algorithms",
        "test_name": "CAT 2",
        "marks_obtained": 44.0,
        "max_marks": 50.0,
    },
    # TOC
    {
        "subject_code": "21CSC301J",
        "subject_name": "Theory of Computation",
        "test_name": "CAT 1",
        "marks_obtained": 29.0,
        "max_marks": 50.0,
    },
    {
        "subject_code": "21CSC301J",
        "subject_name": "Theory of Computation",
        "test_name": "CAT 2",
        "marks_obtained": 35.0,
        "max_marks": 50.0,
    },
    # CN
    {
        "subject_code": "21CSC302J",
        "subject_name": "Computer Networks",
        "test_name": "CAT 1",
        "marks_obtained": 31.0,
        "max_marks": 50.0,
    },
    {
        "subject_code": "21CSC302J",
        "subject_name": "Computer Networks",
        "test_name": "CAT 2",
        "marks_obtained": 40.0,
        "max_marks": 50.0,
    },
    # DBMS
    {
        "subject_code": "21CSC303J",
        "subject_name": "Database Management Systems",
        "test_name": "CAT 1",
        "marks_obtained": 45.0,
        "max_marks": 50.0,
    },
    {
        "subject_code": "21CSC303J",
        "subject_name": "Database Management Systems",
        "test_name": "CAT 2",
        "marks_obtained": 47.0,
        "max_marks": 50.0,
    },
    # ML
    {
        "subject_code": "21CSC304J",
        "subject_name": "Machine Learning",
        "test_name": "CAT 1",
        "marks_obtained": 36.0,
        "max_marks": 50.0,
    },
    {
        "subject_code": "21CSC304J",
        "subject_name": "Machine Learning",
        "test_name": "CAT 2",
        "marks_obtained": 42.0,
        "max_marks": 50.0,
    },
]

STUB_TIMETABLE = [
    # Monday
    {"day_of_week": "Monday", "period_number": 1, "start_time": "08:00", "end_time": "08:50", "subject_code": "21CSC305J", "subject_name": "Design and Analysis of Algorithms", "room": "UB-415", "faculty": "Dr. R. Kumar"},
    {"day_of_week": "Monday", "period_number": 2, "start_time": "08:50", "end_time": "09:40", "subject_code": "21CSC301J", "subject_name": "Theory of Computation", "room": "UB-412", "faculty": "Dr. S. Priya"},
    {"day_of_week": "Monday", "period_number": 3, "start_time": "09:50", "end_time": "10:40", "subject_code": "21CSC302J", "subject_name": "Computer Networks", "room": "UB-310", "faculty": "Prof. A. Mehta"},
    {"day_of_week": "Monday", "period_number": 4, "start_time": "10:40", "end_time": "11:30", "subject_code": "21CSC303J", "subject_name": "Database Management Systems", "room": "UB-201", "faculty": "Dr. V. Nair"},
    {"day_of_week": "Monday", "period_number": 5, "start_time": "12:20", "end_time": "13:10", "subject_code": "21CSC304J", "subject_name": "Machine Learning", "room": "UB-501", "faculty": "Dr. P. Singh"},
    # Tuesday
    {"day_of_week": "Tuesday", "period_number": 1, "start_time": "08:00", "end_time": "09:40", "subject_code": "21CSL301J", "subject_name": "Algorithms Lab", "room": "CSE Lab-2", "faculty": "Dr. R. Kumar"},
    {"day_of_week": "Tuesday", "period_number": 2, "start_time": "09:50", "end_time": "10:40", "subject_code": "21CSC302J", "subject_name": "Computer Networks", "room": "UB-310", "faculty": "Prof. A. Mehta"},
    {"day_of_week": "Tuesday", "period_number": 3, "start_time": "10:40", "end_time": "11:30", "subject_code": "21CSC304J", "subject_name": "Machine Learning", "room": "UB-501", "faculty": "Dr. P. Singh"},
    {"day_of_week": "Tuesday", "period_number": 4, "start_time": "12:20", "end_time": "13:10", "subject_code": "21CSC305J", "subject_name": "Design and Analysis of Algorithms", "room": "UB-415", "faculty": "Dr. R. Kumar"},
    # Wednesday
    {"day_of_week": "Wednesday", "period_number": 1, "start_time": "08:00", "end_time": "08:50", "subject_code": "21CSC301J", "subject_name": "Theory of Computation", "room": "UB-412", "faculty": "Dr. S. Priya"},
    {"day_of_week": "Wednesday", "period_number": 2, "start_time": "08:50", "end_time": "09:40", "subject_code": "21CSC303J", "subject_name": "Database Management Systems", "room": "UB-201", "faculty": "Dr. V. Nair"},
    {"day_of_week": "Wednesday", "period_number": 3, "start_time": "09:50", "end_time": "10:40", "subject_code": "21CSC304J", "subject_name": "Machine Learning", "room": "UB-501", "faculty": "Dr. P. Singh"},
    {"day_of_week": "Wednesday", "period_number": 4, "start_time": "10:40", "end_time": "11:30", "subject_code": "21CSC302J", "subject_name": "Computer Networks", "room": "UB-310", "faculty": "Prof. A. Mehta"},
    {"day_of_week": "Wednesday", "period_number": 5, "start_time": "12:20", "end_time": "14:00", "subject_code": "21CSL302J", "subject_name": "Networks Lab", "room": "Networks Lab-1", "faculty": "Prof. A. Mehta"},
    # Thursday
    {"day_of_week": "Thursday", "period_number": 1, "start_time": "08:00", "end_time": "08:50", "subject_code": "21CSC305J", "subject_name": "Design and Analysis of Algorithms", "room": "UB-415", "faculty": "Dr. R. Kumar"},
    {"day_of_week": "Thursday", "period_number": 2, "start_time": "08:50", "end_time": "09:40", "subject_code": "21CSC303J", "subject_name": "Database Management Systems", "room": "UB-201", "faculty": "Dr. V. Nair"},
    {"day_of_week": "Thursday", "period_number": 3, "start_time": "09:50", "end_time": "10:40", "subject_code": "21CSC301J", "subject_name": "Theory of Computation", "room": "UB-412", "faculty": "Dr. S. Priya"},
    {"day_of_week": "Thursday", "period_number": 4, "start_time": "12:20", "end_time": "13:10", "subject_code": "21CSC302J", "subject_name": "Computer Networks", "room": "UB-310", "faculty": "Prof. A. Mehta"},
    # Friday
    {"day_of_week": "Friday", "period_number": 1, "start_time": "08:00", "end_time": "08:50", "subject_code": "21CSC304J", "subject_name": "Machine Learning", "room": "UB-501", "faculty": "Dr. P. Singh"},
    {"day_of_week": "Friday", "period_number": 2, "start_time": "08:50", "end_time": "09:40", "subject_code": "21CSC305J", "subject_name": "Design and Analysis of Algorithms", "room": "UB-415", "faculty": "Dr. R. Kumar"},
    {"day_of_week": "Friday", "period_number": 3, "start_time": "09:50", "end_time": "10:40", "subject_code": "21CSC301J", "subject_name": "Theory of Computation", "room": "UB-412", "faculty": "Dr. S. Priya"},
    {"day_of_week": "Friday", "period_number": 4, "start_time": "10:40", "end_time": "11:30", "subject_code": "21CSC303J", "subject_name": "Database Management Systems", "room": "UB-201", "faculty": "Dr. V. Nair"},
]
