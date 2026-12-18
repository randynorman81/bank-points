"""Unit 4: Python I: Inputs, Outputs and Timing (third-level depth)."""
from ec import u4a, u4b, u4c, u4d
from ec.u4_assign import ASSIGN

UNIT_TITLE = "Python I: Inputs, Outputs and Timing"
NOTES = {}
for m in (u4a, u4b, u4c, u4d):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
