"""Unit 2: Electrical Foundations (third-level depth)."""
from ec import u2a, u2b, u2c, u2d
from ec.u2_assign import ASSIGN

UNIT_TITLE = "Electrical Foundations"
NOTES = {}
for m in (u2a, u2b, u2c, u2d):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
