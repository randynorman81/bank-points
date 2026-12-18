"""Unit 3: Signals and Sensors (third-level depth)."""
from ec import u3a, u3b, u3c
from ec.u3_assign import ASSIGN

UNIT_TITLE = "Signals and Sensors"
NOTES = {}
for m in (u3a, u3b, u3c):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
