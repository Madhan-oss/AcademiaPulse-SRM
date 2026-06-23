"""
db.py — SQLAlchemy models and database connection.
Credentials are read from environment only; never logged or stored.
"""

import os
from datetime import datetime, timezone
from sqlalchemy import (
    create_engine, Column, Integer, Text, Numeric, TIMESTAMP
)
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.environ.get("DATABASE_URL", "")

# SQLAlchemy engine — only connect if DATABASE_URL is set
engine = None
SessionLocal = None

if DATABASE_URL:
    # Neon requires SSL; psycopg2 connection string may start with postgres://
    url = DATABASE_URL.replace("postgres://", "postgresql://", 1)
    engine = create_engine(url, pool_pre_ping=True)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


class AttendanceRecord(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    subject_code = Column(Text, nullable=False)
    subject_name = Column(Text, nullable=False)
    percentage = Column(Numeric(5, 2))
    present_count = Column(Integer, default=0)
    total_count = Column(Integer, default=0)
    scraped_at = Column(TIMESTAMP(timezone=True), default=lambda: datetime.now(timezone.utc))


class MarksRecord(Base):
    __tablename__ = "marks"

    id = Column(Integer, primary_key=True, index=True)
    subject_code = Column(Text, nullable=False)
    subject_name = Column(Text, nullable=False)
    test_name = Column(Text, nullable=False)
    marks_obtained = Column(Numeric(6, 2))
    max_marks = Column(Numeric(6, 2))
    scraped_at = Column(TIMESTAMP(timezone=True), default=lambda: datetime.now(timezone.utc))


class TimetableRecord(Base):
    __tablename__ = "timetable"

    id = Column(Integer, primary_key=True, index=True)
    day_of_week = Column(Text, nullable=False)
    period_number = Column(Integer, nullable=False)
    start_time = Column(Text)
    end_time = Column(Text)
    subject_code = Column(Text)
    subject_name = Column(Text)
    room = Column(Text)
    faculty = Column(Text)
    scraped_at = Column(TIMESTAMP(timezone=True), default=lambda: datetime.now(timezone.utc))


class ScrapeLog(Base):
    __tablename__ = "scrape_log"

    id = Column(Integer, primary_key=True, index=True)
    status = Column(Text, nullable=False)  # 'success' | 'error' | 'running'
    message = Column(Text)
    run_at = Column(TIMESTAMP(timezone=True), default=lambda: datetime.now(timezone.utc))


def get_session():
    """Return a DB session, or None if DATABASE_URL is not configured."""
    if SessionLocal is None:
        return None
    return SessionLocal()


def init_db():
    """Create all tables if they don't exist."""
    if engine is not None:
        Base.metadata.create_all(bind=engine)
