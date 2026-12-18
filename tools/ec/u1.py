"""Unit 1: What Embedded Systems Are and Why They Matter (third-level depth)."""
from ec import u1a, u1b, u1c
from ec.u1_assign import ASSIGN

UNIT_TITLE = "What Embedded Systems Are and Why They Matter"
NOTES = {}
for m in (u1a, u1b, u1c):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
