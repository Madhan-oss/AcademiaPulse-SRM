"""
app.py — Flask application factory for Academia Pulse backend.
"""

import os
import logging
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


def create_app() -> Flask:
    app = Flask(__name__)

    # ── CORS ────────────────────────────────────────────────────────────────
    frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:5173")
    vercel_pattern = r"https://academia-pulse.*\.vercel\.app"
    CORS(
        app,
        origins=[frontend_url, vercel_pattern],
        supports_credentials=True,
        allow_headers=["Content-Type", "Authorization"],
    )

    # ── Register blueprints ─────────────────────────────────────────────────
    from routes.attendance import bp as attendance_bp
    from routes.marks import bp as marks_bp
    from routes.timetable import bp as timetable_bp
    from routes.profile import bp as profile_bp
    from routes.refresh import bp as refresh_bp
    from routes.status import bp as status_bp

    app.register_blueprint(attendance_bp)
    app.register_blueprint(marks_bp)
    app.register_blueprint(timetable_bp)
    app.register_blueprint(profile_bp)
    app.register_blueprint(refresh_bp)
    app.register_blueprint(status_bp)

    # ── Root health endpoint ────────────────────────────────────────────────
    @app.get("/")
    def root():
        return {"ok": True, "service": "Academia Pulse API", "version": "1.0.0"}

    # ── Initialize DB schema ────────────────────────────────────────────────
    with app.app_context():
        try:
            from db import init_db
            init_db()
            logger.info("Database schema initialized.")
        except Exception as e:
            logger.warning(f"DB init skipped (no DATABASE_URL?): {e}")

    # ── Start scheduler ─────────────────────────────────────────────────────
    try:
        from scheduler import start_scheduler
        start_scheduler()
    except Exception as e:
        logger.warning(f"Scheduler not started: {e}")

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=os.environ.get("FLASK_DEBUG", "0") == "1")
