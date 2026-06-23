"""GET /api/marks"""
from flask import Blueprint, jsonify
from db import get_session, MarksRecord
from stub_data import STUB_MARKS

bp = Blueprint("marks", __name__)


@bp.get("/api/marks")
def get_marks():
    session = get_session()
    if session:
        try:
            rows = (
                session.query(MarksRecord)
                .order_by(MarksRecord.scraped_at.desc())
                .limit(500)
                .all()
            )
            if rows:
                return jsonify({
                    "data": [
                        {
                            "subject_code": r.subject_code,
                            "subject_name": r.subject_name,
                            "test_name": r.test_name,
                            "marks_obtained": float(r.marks_obtained or 0),
                            "max_marks": float(r.max_marks or 100),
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

    return jsonify({"data": STUB_MARKS, "source": "stub"})
