"""Unit 8: On the Road and at the Intersection (third-level depth)."""
from ec import u8a, u8b, u8c
from ec.u8_assign import ASSIGN

UNIT_TITLE = "On the Road and at the Intersection"
NOTES = {}
for m in (u8a, u8b, u8c):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
