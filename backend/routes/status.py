"""GET /api/status — health check and last sync info."""
from flask import Blueprint, jsonify
from datetime import datetime, timezone
from db import get_session, ScrapeLog

bp = Blueprint("status", __name__)


@bp.get("/api/status")
def get_status():
    last_log = None
    session = get_session()
    if session:
        try:
            last_log = (
                session.query(ScrapeLog)
                .order_by(ScrapeLog.run_at.desc())
                .first()
            )
        except Exception:
            pass
        finally:
            session.close()

    return jsonify({
        "ok": True,
        "server_time": datetime.now(timezone.utc).isoformat(),
        "db_connected": session is not None,
        "last_scrape": {
            "status": last_log.status if last_log else "never",
            "message": last_log.message if last_log else "No scrape has run yet.",
            "run_at": last_log.run_at.isoformat() if last_log else None,
        },
        "scraper_note": (
            "Scraper selectors are placeholders. "
            "Update scraper.py with real URLs/selectors after portal inspection."
        ),
    })
