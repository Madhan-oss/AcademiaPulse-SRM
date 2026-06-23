"""GET /api/attendance"""
from flask import Blueprint, jsonify
from db import get_session, AttendanceRecord
from stub_data import STUB_ATTENDANCE

bp = Blueprint("attendance", __name__)


@bp.get("/api/attendance")
def get_attendance():
    session = get_session()
    if session:
        try:
            rows = (
                session.query(AttendanceRecord)
                .order_by(AttendanceRecord.scraped_at.desc())
                .limit(500)
                .all()
            )
            if rows:
                return jsonify({
                    "data": [
                        {
                            "subject_code": r.subject_code,
                            "subject_name": r.subject_name,
                            "percentage": float(r.percentage or 0),
                            "present_count": r.present_count,
                            "total_count": r.total_count,
                            "scraped_at": r.scraped_at.isoformat() if r.scraped_at else None,
                        }
                        for r in rows
                    ],
                    "source": "database",
                })
        except Exception as e:
            pass
        finally:
            session.close()

    # Fall back to stub data
    return jsonify({"data": STUB_ATTENDANCE, "source": "stub"})
