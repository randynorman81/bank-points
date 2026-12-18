"""auto_trace: build a step-through 'trace' block by actually running the code, so the variables and output shown at each step are correct by construction.
Each step is [line index, variables after the line ran, text printed by that line, note]."""
import sys

def _fmt(v):
    if isinstance(v, float): return repr(round(v, 4))
    return str(v)

def auto_trace(code, note=None, lang="py"):
    lines = code.strip("\n").split("\n")
    src = "\n".join(lines)
    out = []; events = []
    def fake_print(*a, sep=" ", end="\n"): out.append(sep.join(str(x) for x in a) + end)
    g = {"__builtins__": __builtins__, "print": fake_print}
    def snap(loc): return {k: v for k, v in loc.items() if not k.startswith("__") and k != "print" and not callable(v)}
    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "<trace>": return tracer
        if event == "line": events.append((frame.f_lineno - 1, snap(frame.f_locals), len("".join(out))))
        return tracer
    sys.settrace(tracer)
    try: exec(compile(src, "<trace>", "exec"), g)
    finally: sys.settrace(None)
    final_vars, final_out = snap(g), len("".join(out))
    text = "".join(out); steps = []
    for i, (ln, _, out_before) in enumerate(events):
        vars_after, out_after = (events[i + 1][1], events[i + 1][2]) if i + 1 < len(events) else (final_vars, final_out)
        printed = text[out_before:out_after].rstrip("\n")
        d = {k: _fmt(v) for k, v in vars_after.items()}
        n = note(ln, d, printed) if note else ""
        steps.append([ln, d, printed, n or ""])
    return {"lang": lang, "code": lines, "steps": steps}
