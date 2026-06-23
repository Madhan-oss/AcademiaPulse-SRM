"""POST /api/refresh — triggers an immediate scrape."""
from flask import Blueprint, jsonify
from datetime import datetime, timezone

bp = Blueprint("refresh", __name__)

# Track last sync time in memory (also written to DB by scheduler)
_last_sync: dict = {"time": None, "status": "never"}


@bp.post("/api/refresh")
def post_refresh():
    global _last_sync
    try:
        from scheduler import trigger_immediate_scrape
        results = trigger_immediate_scrape()
        errors = results.get("errors", [])
        _last_sync = {
            "time": datetime.now(timezone.utc).isoformat(),
            "status": "success" if not errors else "partial_error",
            "errors": errors,
        }
        return jsonify({
            "ok": True,
            "status": _last_sync["status"],
            "scraped_at": _last_sync["time"],
            "errors": errors,
            "message": "Scrape completed (selectors are placeholders — data may be empty).",
        })
    except Exception as e:
        _last_sync = {
            "time": datetime.now(timezone.utc).isoformat(),
            "status": "error",
        }
        return jsonify({"ok": False, "error": str(e)}), 500


def get_last_sync():
    return _last_sync
