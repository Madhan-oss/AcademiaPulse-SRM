"""
scheduler.py — APScheduler background job for periodic scraping.
"""

import logging
import os
from datetime import datetime, timezone
from apscheduler.schedulers.background import BackgroundScheduler
from scraper import run_full_scrape
from db import get_session, AttendanceRecord, MarksRecord, TimetableRecord, ScrapeLog

logger = logging.getLogger(__name__)
scheduler = BackgroundScheduler(timezone="Asia/Kolkata")


def _save_scrape_results(results: dict):
    """Persist scraped data to the database. No-op if DB is not configured."""
    session = get_session()
    if session is None:
        logger.info("No DATABASE_URL configured — skipping DB write.")
        return

    try:
        now = datetime.now(timezone.utc)

        # Clear old records and insert fresh ones
        if results["attendance"]:
            session.query(AttendanceRecord).delete()
            for item in results["attendance"]:
                session.add(AttendanceRecord(
                    subject_code=item.get("subject_code", ""),
                    subject_name=item.get("subject_name", ""),
                    percentage=item.get("percentage"),
                    present_count=item.get("present_count", 0),
                    total_count=item.get("total_count", 0),
                    scraped_at=now,
                ))

        if results["marks"]:
            session.query(MarksRecord).delete()
            for item in results["marks"]:
                session.add(MarksRecord(
                    subject_code=item.get("subject_code", ""),
                    subject_name=item.get("subject_name", ""),
                    test_name=item.get("test_name", ""),
                    marks_obtained=item.get("marks_obtained"),
                    max_marks=item.get("max_marks"),
                    scraped_at=now,
                ))

        if results["timetable"]:
            session.query(TimetableRecord).delete()
            for item in results["timetable"]:
                session.add(TimetableRecord(
                    day_of_week=item.get("day_of_week", ""),
                    period_number=item.get("period_number", 0),
                    start_time=item.get("start_time"),
                    end_time=item.get("end_time"),
                    subject_code=item.get("subject_code"),
                    subject_name=item.get("subject_name"),
                    room=item.get("room"),
                    faculty=item.get("faculty"),
                    scraped_at=now,
                ))

        errors = results.get("errors", [])
        status = "success" if not errors else "partial_error"
        session.add(ScrapeLog(
            status=status,
            message="; ".join(errors) if errors else "Full scrape completed successfully.",
            run_at=now,
        ))

        session.commit()
        logger.info(f"Scrape results saved to DB. Status: {status}")

    except Exception as e:
        session.rollback()
        logger.error(f"Failed to save scrape results: {e}")
        session.add(ScrapeLog(
            status="error",
            message=str(e),
        ))
        session.commit()
    finally:
        session.close()


def scheduled_scrape():
    """Job function executed by APScheduler."""
    logger.info("Scheduled scrape started.")
    try:
        results = run_full_scrape()
        _save_scrape_results(results)
    except Exception as e:
        logger.error(f"Scheduled scrape failed: {e}")


def start_scheduler():
    """Initialize and start the background scheduler."""
    interval_minutes = int(os.environ.get("SCRAPE_INTERVAL_MINUTES", "60"))
    scheduler.add_job(
        scheduled_scrape,
        trigger="interval",
        minutes=interval_minutes,
        id="periodic_scrape",
        replace_existing=True,
    )
    scheduler.start()
    logger.info(f"Scheduler started. Scrape interval: {interval_minutes} minutes.")


def trigger_immediate_scrape() -> dict:
    """
    Trigger an immediate scrape (called from the /api/refresh endpoint).
    Returns the scrape results.
    """
    logger.info("Manual refresh triggered.")
    results = run_full_scrape()
    _save_scrape_results(results)
    return results
