"""Unit 6: Networking and Communication (third-level depth)."""
from ec import u6a, u6b, u6c, u6d
from ec.u6_assign import ASSIGN

UNIT_TITLE = "Networking and Communication"
NOTES = {}
for m in (u6a, u6b, u6c, u6d):
    NOTES.update(m.NOTES)
NOTES = {k: NOTES[k] for k in sorted(NOTES)}
