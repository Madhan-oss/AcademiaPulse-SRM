"""GET /api/profile"""
from flask import Blueprint, jsonify
from stub_data import STUB_PROFILE

bp = Blueprint("profile", __name__)


@bp.get("/api/profile")
def get_profile():
    # Profile is always stub until scraper is wired to real portal
    return jsonify({"data": STUB_PROFILE, "source": "stub"})
