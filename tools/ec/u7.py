"""Unit 7: Home and Consumer Electronics (third-level depth)."""
from ec import u7a, u7b, u7c
from ec.u7_assign import ASSIGN

UNIT_TITLE = "Home and Consumer Electronics"
NOTES = {}
for m in (u7a, u7b, u7c):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
