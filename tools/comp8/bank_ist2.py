# IST Unit 2 (Karel) question bank. Per lesson: 8 hand-written concept questions + up to 14 generated 'play computer' questions (answers computed by the Karel engine). First N-6 = game bank, last 6 = practice test.
import random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bank_ist2_concepts import CONCEPTS
import qgen_ist2
TITLES = {"2.1": "Intro to Karel", "2.3": "Karel Can't Turn Right", "2.4": "Functions in Karel", "2.5": "The Main Function", "2.6": "Top Down Design and Decomposition", "2.7": "Commenting Your Code and Abstraction", "2.9": "Super Karel", "2.10": "For Loops", "2.11": "If and If/Else Statements", "2.13": "While Loops", "2.14": "Debugging Strategies", "2.15": "How to Indent Your Code", "2.16": "Control Structures"}
def Q(t, s, c, w, e, code=None): return dict(t=t, s=s, c=c, w=w, e=e, code=code)
B = {}
for n, lid in enumerate(TITLES, 1):
    rng = random.Random(4200 + n)
    conc = [Q(q["t"], q["s"], q["c"], q["w"], q["e"]) for q in CONCEPTS[lid]]
    gen = qgen_ist2.GEN[lid](rng)
    allq = conc + gen; rng.shuffle(allq)
    # the practice test (the last 6) mixes both kinds
    test = [q for q in allq if q["code"]][:3] + [q for q in allq if not q["code"]][:3]
    game = [q for q in allq if q not in test]; rng.shuffle(test)
    B[n] = (lid, TITLES[lid], game + test)
