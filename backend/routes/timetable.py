"""GET /api/timetable"""
from flask import Blueprint, jsonify
from db import get_session, TimetableRecord
from stub_data import STUB_TIMETABLE

bp = Blueprint("timetable", __name__)


@bp.get("/api/timetable")
def get_timetable():
    session = get_session()
    if session:
        try:
            rows = (
                session.query(TimetableRecord)
                .order_by(TimetableRecord.scraped_at.desc())
                .limit(500)
                .all()
            )
            if rows:
                return jsonify({
                    "data": [
                        {
                            "day_of_week": r.day_of_week,
                            "period_number": r.period_number,
                            "start_time": r.start_time,
                            "end_time": r.end_time,
                            "subject_code": r.subject_code,
                            "subject_name": r.subject_name,
                            "room": r.room,
                            "faculty": r.faculty,
                            "scraped_at": r.scraped_at.isoformat() if r.scraped_at else None,
                        }
                        for r in rows
                    ],
                    "source": "database",
                })
        except Exception:
            pass
        finally:
            session.close()

    return jsonify({"data": STUB_TIMETABLE, "source": "stub"})
