"""Unit 5: Python II: Decisions, Sensors and State (third-level depth)."""
from ec import u5a, u5b, u5c
from ec.u5_assign import ASSIGN

UNIT_TITLE = "Python II: Decisions, Sensors and State"
NOTES = {}
for m in (u5a, u5b, u5c):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
