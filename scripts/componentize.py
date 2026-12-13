"""Swap the repeated inline markup in the pages for design-system components.

Run:  python3 scripts/componentize.py src/app src/components/site
      (any mix of .tsx files or folders)

The pages come out of the design generator (to_jsx.py) as long runs of inline-styled
JSX. Each pattern below is the exact JSX the generator writes for one part (a button,
a glass card, a section header...). When a block matches a pattern exactly, it is
replaced by the component, which renders the same HTML. Anything that does not match
exactly is left alone, so the script is safe to run again, and safe to run after
regenerating the pages with to_jsx.py.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

# ---------------------------------------------------------------- JSX helpers

TAG = re.compile(r'<(/?)([A-Za-z][\w.]*)((?:[^>"{]|"[^"]*"|\{\{.*?\}\}|\{[^{}]*\})*?)(/?)>', re.S)


def element_end(s, start):
    """Index just after the element that opens at s[start]."""
    name = TAG.match(s, start).group(2)
    depth, i = 0, start
    while True:
        t = TAG.search(s, i)
        if not t:
            raise ValueError("unbalanced JSX near " + s[start:start + 80])
        close, n, _, selfc = t.groups()
        if n == name:
            if close:
                depth -= 1
            elif not selfc:
                depth += 1
            if depth == 0:
                return t.end()
        i = t.end()


def template(t):
    """Turn JSX with @name@ holes into a regex. Holes match lazily."""
    out, pos = "", 0
    for m in re.finditer(r"@(\w+)@", t):
        out += re.escape(t[pos:m.start()]) + f"(?P<{m.group(1)}>.*?)"
        pos = m.end()
    return re.compile(out + re.escape(t[pos:]), re.S)


def prefix(t):
    return t.split("@", 1)[0]


def node(x):
    """A captured JSX fragment as a prop value."""
    m = re.fullmatch(r'\{("(?:[^"\\]|\\.)*")\}', x)
    if m:
        return "{" + m.group(1) + "}"
    return "{<>" + x + "</>}"


def text(x):
    """A captured {"string"} as a plain Python string, or None."""
    m = re.fullmatch(r'\{("(?:[^"\\]|\\.)*")\}', x)
    return json.loads(m.group(1)) if m else None


def js(s):
    return "{" + json.dumps(s) + "}"


def strprop(x):
    """A captured {"string"} as a JSX string expression."""
    return "{" + json.dumps(text(x)) + "}"


def clamp_max(v):
    m = re.fullmatch(r"clamp\(\d+px, [\d.]+vw, (\d+)px\)", v)
    return int(m.group(1)) if m else int(v.rstrip("px"))


# ---------------------------------------------------------------- icons

def load_icons():
    src = open(os.path.join(ROOT, "src/components/ui/Icon.tsx")).read()
    return {body: name for name, body in re.findall(r'^  "([\w-]+)": <>(.*?)</>,$', src, re.M)}


ICONS = load_icons()
SVG = re.compile(r'<svg width="(\d+)" height="\1" viewBox="0 0 24 24" fill="none" stroke="([^"]+)" strokeWidth="([\d.]+)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">(.*?)</svg>', re.S)


def icon(svg, size=None, color="currentColor", sw="1.5"):
    """Icon name for an inline SVG, if it is one of ours with the expected look."""
    m = SVG.fullmatch(svg)
    if not m or m.group(4) not in ICONS:
        return None
    if (size and m.group(1) != str(size)) or m.group(2) != color or m.group(3) != sw:
        return None
    return ICONS[m.group(4)]


ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>'

# ---------------------------------------------------------------- patterns
# Each rule: (component, import path, JSX template, builder). The builder gets the match
# groups and returns the replacement JSX, or None to leave the block alone.

RULES = []


def rule(component, path, tpl):
    def deco(fn):
        RULES.append((component, path, tpl, fn))
        return fn
    return deco


GLASS = '<div className="rv" style={{ position: "relative", borderRadius: "24px", padding: "32px 28px 36px", background: "linear-gradient(180deg, rgba(24, 22, 34, 0.95) 0%, rgba(42, 24, 92, 0.55) 100%)", border: "1px solid rgba(108, 59, 255, 0.28)", boxShadow: "inset 0 1px 0 rgba(155, 123, 255, 0.45), 0 30px 60px -30px rgba(108, 59, 255, 0.5)", display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ color: "#fafafa" }}>@icon@</span><h3 className="rh" style={{ margin: "14px 0 0", fontSize: "22px", lineHeight: "1.25", fontWeight: "600" }}>@title@</h3><p style={{ margin: "0", color: "#c4c4cc", fontSize: "15px", lineHeight: "1.6" }}>@body@</p>@extra@</div>'


@rule("GlassCard", "@/components/blocks/GlassCard", GLASS)
def _glass(g):
    name = icon(g["icon"], 44)
    if not name:
        return None
    extra = f" extra={node(g['extra'])}" if g["extra"] else ""
    return f'<GlassCard icon="{name}" title={node(g["title"])}{extra}>{g["body"]}</GlassCard>'


GLASS_SM = '<div className="rv" style={{ borderRadius: "18px", padding: "24px", border: "1px solid rgba(108,59,255,.45)", background: "rgba(20, 18, 30, .7)", display: "flex", flexDirection: "column", gap: "10px" }}>@icon@<b className="rh" style={{ fontSize: "19px", marginTop: "8px" }}>@title@</b><p style={{ margin: "0", color: "#a1a1aa", fontSize: "14px" }}>@body@</p></div>'


@rule("GlassCard", "@/components/blocks/GlassCard", GLASS_SM)
def _glass_sm(g):
    name = icon(g["icon"], 30)
    return name and f'<GlassCard size="small" icon="{name}" title={node(g["title"])}>{g["body"]}</GlassCard>'


TILE = '<Link className="rv" href="@href@" style={{ display: "flex", flexDirection: "column", gap: "10px", borderRadius: "18px", padding: "24px", background: "#ffffff", border: "1px solid #ececef", textDecoration: "none", color: "#111111" }}>@icon@<b className="rh" style={{ fontSize: "19px", marginTop: "6px" }}>@title@</b><span style={{ color: "#5c5c63", fontSize: "14px" }}>@body@</span><span style={{ marginTop: "auto", display: "inline-flex", gap: "6px", alignItems: "center", color: "#4a28c9", fontWeight: "600", fontSize: "14px" }}>@link@' + ARROW + '</span></Link>'


@rule("ServiceTile", "@/components/blocks/ServiceCard", TILE)
def _tile(g):
    name = icon(g["icon"], 30, "#6c3bff")
    label = text(g["link"])
    if not name or not label or not label.endswith(" "):
        return None
    extra = "" if label == "Get a quote " else f" linkLabel={js(label[:-1])}"
    return f'<ServiceTile icon="{name}" href="{g["href"]}" title={node(g["title"])}{extra}>{g["body"]}</ServiceTile>'


STEP = '<div className="rg" style={{ display: "grid", gridTemplateColumns: "46px 1fr", gap: "32px" }}><div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "46px", height: "46px", borderRadius: "999px", background: "var(--color-violet)", color: "#ffffff", display: "grid", placeItems: "center", fontWeight: "700" }}>{"@n@"}</span><span style={{ flex: "1", width: "3px", background: "linear-gradient(180deg, var(--color-violet), @rail@)", marginTop: "4px" }}></span></div><div className="rg rv" style={{ marginBottom: "26px", borderRadius: "24px", background: "#ffffff", border: "1px solid #ececef", padding: "32px", display: "grid", gridTemplateColumns: "1fr 160px", gap: "24px", alignItems: "center", boxShadow: "0 20px 40px -30px rgba(0,0,0,.2)" }}><div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}><span style={{ background: "var(--color-violet)", color: "#ffffff", borderRadius: "999px", padding: "3px 12px", fontSize: "14px", fontWeight: "600" }}>{"Step @n2@"}</span><h3 className="rh" style={{ margin: "0", fontSize: "28px", fontWeight: "600" }}>@title@</h3><p style={{ margin: "0", color: "#5c5c63" }}>@body@</p><b style={{ fontWeight: "500", marginTop: "6px" }}>{"@label@"}</b><div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>@chips@</div></div><div className="float" aria-hidden="true" style={{ width: "120px", height: "120px", justifySelf: "center", borderRadius: "30px", transform: "rotate(14deg)", background: "conic-gradient(from 200deg, #1b0f6b, @c1@, #ffffff, @c2@, #1b0f6b)", boxShadow: "inset 0 0 18px rgba(255,255,255,.6), 0 20px 40px -10px @c3@" }}></div></div></div>'


@rule("StepCard", "@/components/blocks/StepCard", STEP)
def _step(g):
    if not (g["n"] == g["n2"] and g["c1"] == g["c2"] == g["c3"] and g["rail"] in ("#ececef", "rgba(0,0,0,0)")):
        return None
    chips = re.findall(r'<span className="chip">\{("(?:[^"\\]|\\.)*")\}</span>', g["chips"])
    if "".join(f'<span className="chip">{{{c}}}</span>' for c in chips) != g["chips"]:
        return None
    last = " last" if g["rail"] != "#ececef" else ""
    label = "" if g["label"] == "Tasks Involved" else f' tasksLabel={{"{g["label"]}"}}'
    color = "" if g["c1"] == "#6c3bff" else f' color="{g["c1"]}"'
    return f'<StepCard step={{{g["n"]}}} title={node(g["title"])}{label} tasks={{[{", ".join(chips)}]}}{color}{last}>{g["body"]}</StepCard>'


STAR = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg>'
CHECK18 = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>'
PKG = '<div className="rv" style={{ position: "relative", borderRadius: "24px", padding: "40px 28px 28px", background: "linear-gradient(180deg, rgba(40, 22, 90, 0.85) 0%, rgba(14, 12, 22, 0.95) 45%, rgba(40, 22, 90, 0.6) 100%)", border: "@border@", boxShadow: "@shadow@", display: "flex", flexDirection: "column", gap: "16px" }}>@ribbon@<span className="rh" style={{ fontSize: "34px", fontWeight: "700", lineHeight: "1.1" }}>{"Fixed Quote"}</span><span style={{ color: "#d4d4d8", fontSize: "15px", marginTop: "-8px" }}>@kind@</span><h3 className="rh" style={{ margin: "8px 0 0", fontSize: "30px", fontWeight: "600", color: "#b6f06c" }}>@name@</h3><hr style={{ width: "100%", border: "0", borderTop: "1px solid rgba(255,255,255,.12)", margin: "4px 0" }} /><ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px" }}>@items@</ul><hr style={{ width: "100%", border: "0", borderTop: "1px solid rgba(255,255,255,.12)", margin: "8px 0 0" }} /><p style={{ margin: "0", color: "#d4d4d8", fontSize: "14px" }}>@quote@</p><span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}><span style={{ width: "32px", height: "32px", borderRadius: "999px", background: "#3a3a42" }}></span><span><b style={{ display: "block" }}>{"[Client Name]"}</b><span style={{ color: "#8a8a93" }}>@who@</span></span><span style={{ marginLeft: "auto" }}>' + STAR * 5 + '</span></span><div style={{ marginTop: "10px" }}><Link className="vb" href="@href@" style={{ width: "100%", justifyContent: "center", display: "inline-flex", alignItems: "center", gap: "10px", height: "50px", padding: "0 24px", borderRadius: "8px", background: "var(--color-violet)", color: "#ffffff", fontWeight: "700", fontSize: "15px", textDecoration: "none", whiteSpace: "nowrap", boxSizing: "border-box" }}>@cta@' + ARROW + '</Link></div></div>'
RIBBON = '<span style={{ position: "absolute", top: "-1px", right: "18px", background: "#b6f06c", color: "#0a0a0b", borderRadius: "0 0 10px 10px", padding: "8px 14px", fontWeight: "700", fontSize: "14px" }}>{"\\u26a1 Most Picked"}</span>'


@rule("PricingCard", "@/components/blocks/PricingCard", PKG)
def _pkg(g):
    picked = g["ribbon"] == RIBBON
    if g["ribbon"] and not picked:
        return None
    want = ("1px solid #7c5cff", "0 0 0 1px rgba(124,92,255,.5), 0 30px 80px -30px rgba(108,59,255,.8)") if picked else ("1px solid rgba(108, 59, 255, 0.35)", "0 30px 60px -40px rgba(108,59,255,.6)")
    if (g["border"], g["shadow"]) != want:
        return None
    items = re.findall(r'<li style=\{\{ display: "flex", gap: "10px", alignItems: "center", color: "#e4e4e7" \}\}>' + re.escape(CHECK18) + r'\{("(?:[^"\\]|\\.)*")\}</li>', g["items"])
    quote, cta = text(g["quote"]), text(g["cta"])
    if not quote or not quote.startswith("\u201c") or not quote.endswith("\u201d") or not cta or not cta.endswith(" "):
        return None
    if len(re.findall(r"<li ", g["items"])) != len(items):
        return None
    cta_props = "" if (cta == "Book a Call " and g["href"] == "/contact") else f' ctaLabel={js(cta[:-1])} ctaHref="{g["href"]}"'
    return (f'<PricingCard name={strprop(g["name"])} kind={strprop(g["kind"])} items={{[{", ".join(items)}]}} quote={js(quote[1:-1])} '
            f'who={strprop(g["who"])}{" picked" if picked else ""}{cta_props} />')


CASE = '<Link className="rv" href="@href@" style={{ display: "flex", flexDirection: "column", gap: "16px", textDecoration: "none", color: "#111111" }}><div data-picture-slot="" style={{ width: "100%", aspectRatio: "16 / 11", borderRadius: "16px", background: "@bg@", display: "grid", placeItems: "center", color: "#3d3d45", fontSize: "13px", textAlign: "center" }}>@cover@</div><h3 className="rh" style={{ margin: "4px 0 0", fontSize: "24px", lineHeight: "1.3", fontWeight: "600" }}>@title@</h3><p style={{ margin: "0", color: "#5c5c63", fontSize: "15px", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>@body@</p><span className="chip" style={{ alignSelf: "flex-start" }}>@ind@</span></Link>'


@rule("CaseCard", "@/components/blocks/CaseCard", CASE)
def _case(g):
    if text(g["ind"]) is None:
        return None
    return f'<CaseCard href="{g["href"]}" coverColor="{g["bg"]}" coverLabel={node(g["cover"])} title={node(g["title"])} description={node(g["body"])} industry={strprop(g["ind"])} />'


SVC_ROW = '<Link href="@href@" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #e4e4e7", color: "#111111", textDecoration: "none", fontSize: "19px" }}>@label@<span style={{ color: "#5c5c63" }}>' + ARROW + '</span></Link>'
SVC_TOOLS = '<div style={{ display: "flex", marginTop: "28px" }}><span style={{ width: "36px", height: "36px", borderRadius: "999px", background: "#1e1e1e", color: "#ffffff", display: "grid", placeItems: "center", fontSize: "11px", fontWeight: "700", marginLeft: "0", border: "2px solid #fafafa" }}>{"Fi"}</span><span style={{ width: "36px", height: "36px", borderRadius: "999px", background: "#0055ff", color: "#ffffff", display: "grid", placeItems: "center", fontSize: "11px", fontWeight: "700", marginLeft: "-6px", border: "2px solid #fafafa" }}>{"Fr"}</span><span style={{ width: "36px", height: "36px", borderRadius: "999px", background: "#146ef5", color: "#ffffff", display: "grid", placeItems: "center", fontSize: "11px", fontWeight: "700", marginLeft: "-6px", border: "2px solid #fafafa" }}>{"Wf"}</span><span style={{ width: "36px", height: "36px", borderRadius: "999px", background: "#d97757", color: "#ffffff", display: "grid", placeItems: "center", fontSize: "11px", fontWeight: "700", marginLeft: "-6px", border: "2px solid #fafafa" }}>{"Cl"}</span></div>'
SVC = '<article className="rv" style={{ borderRadius: "24px", overflow: "hidden", background: "#fafafa", border: "1px solid #ececef", boxShadow: "0 30px 60px -40px rgba(0, 0, 0, 0.25)" }}><div data-picture-slot="" style={{ width: "100%", aspectRatio: "1080 / 340", borderRadius: "0px", background: "@bg@", display: "grid", placeItems: "center", color: "#3d3d45", fontSize: "13px", textAlign: "center" }}>@photo@</div><div style={{ padding: "48px 52px 44px" }}><h2 className="rh" style={{ margin: "0 0 14px", fontSize: "clamp(28px, 3.06vw, 44px)", fontWeight: "600" }}>@title@</h2><p style={{ margin: "0 0 28px", color: "#5c5c63", fontSize: "15px", maxWidth: "900px" }}>@body@</p><div className="rg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 48px" }}>@rows@</div>' + SVC_TOOLS + '</div></article>'
ROW_RE = template(SVC_ROW)


@rule("ServiceCard", "@/components/blocks/ServiceCard", SVC)
def _svc(g):
    rows, pos = [], 0
    for m in re.finditer(r"<Link ", g["rows"]):
        if m.start() < pos:
            continue
        end = element_end(g["rows"], m.start())
        r = ROW_RE.fullmatch(g["rows"][m.start():end])
        if not r or text(r["label"]) is None:
            return None
        rows.append(f'{{ label: {json.dumps(text(r["label"]))}, href: "{r["href"]}" }}')
        pos = end
    if pos != len(g["rows"]):
        return None
    return f'<ServiceCard photoColor="{g["bg"]}" photoLabel={node(g["photo"])} title={node(g["title"])} description={node(g["body"])} services={{[{", ".join(rows)}]}} />'


def story_tpl(dark):
    bg, line, mark, quote, name, role = ("#141418", "#26262b", "#fafafa", "#d4d4d8", "#fafafa", "#a1a1aa") if dark else ("#ffffff", "#ececef", "#111111", "#3d3d45", "#111111", "#5c5c63")
    return f'<figure className="rg rv rw" style={{{{ flex: "none", width: "640px", margin: "0", display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: "22px", overflow: "hidden", background: "{bg}", border: "1px solid {line}" }}}}><div style={{{{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}}}><span className="pf" aria-hidden="true" style={{{{ fontSize: "clamp(38px, 4.44vw, 64px)", lineHeight: "0.6", color: "{mark}" }}}}>{{"\\u201c"}}</span><blockquote style={{{{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "{quote}" }}}}>@quote@</blockquote><figcaption style={{{{ marginTop: "auto" }}}}><b className="rh" style={{{{ display: "block", fontSize: "17px", color: "{name}" }}}}>@name@</b><span style={{{{ fontSize: "14px", color: "{role}" }}}}>@role@</span></figcaption></div><div data-picture-slot="" style={{{{ background: "@bg@", display: "grid", placeItems: "center", color: "#3d3d45", fontSize: "13px", minHeight: "360px", position: "relative" }}}}>{{"Client photo or video"}}<span aria-hidden="true" style={{{{ position: "absolute", width: "56px", height: "56px", borderRadius: "999px", background: "rgba(255, 255, 255, 0.55)", bottom: "24px", right: "24px", display: "grid", placeItems: "center" }}}}>{{"\\u25b6"}}</span></div></figure>'


for _dark in (False, True):
    @rule("StoryCard", "@/components/blocks/StoryCard", story_tpl(_dark))
    def _story(g, dark=_dark):
        if text(g["name"]) is None or text(g["role"]) is None:
            return None
        return f'<StoryCard quote={node(g["quote"])} name={strprop(g["name"])} role={strprop(g["role"])} color="{g["bg"]}"{" dark" if dark else ""} />'


def acc_tpl(dark):
    line, ink, muted = ("#26262b", "#fafafa", "#a1a1aa") if dark else ("#e4e4e7", "#111111", "#5c5c63")
    return f'<details@open@ style={{{{ borderBottom: "1px solid {line}", padding: "14px 0" }}}}><summary style={{{{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", cursor: "pointer", listStyle: "none", minHeight: "32px", color: "{ink}", fontSize: "17px" }}}}>@q@<span style={{{{ color: "{muted}", flex: "none" }}}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></span></summary><p style={{{{ margin: "10px 0 4px", color: "{muted}", fontSize: "15px", lineHeight: "1.6" }}}}>@a@</p></details>'


for _dark in (False, True):
    @rule("AccordionItem", "@/components/blocks/Accordion", acc_tpl(_dark))
    def _acc(g, dark=_dark):
        if g["open"] not in ("", " open"):
            return None
        return f'<AccordionItem{" open" if g["open"] else ""}{" dark" if dark else ""} question={node(g["q"])}>{g["a"]}</AccordionItem>'


HERO = '<section style={{ position: "relative", overflow: "hidden", background: "#0a0a0b", color: "#fafafa", borderRadius: "0 0 32px 32px", padding: "28px 0 @pb@px" }}><div className="glow" aria-hidden="true" style={{ position: "absolute", inset: "0", background: "@glow@" }}></div><DotField style={{ position: "absolute", inset: "0" }} /><svg aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.2", mixBlendMode: "overlay", pointerEvents: "none" }}><filter id="oul-noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#oul-noise)" /></svg><div style={{ position: "relative", display: "flex", justifyContent: "center" }}><Link className="rh" href="/" style={{ color: "#fafafa", textDecoration: "none", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.03em" }}>{"oullai"}</Link></div><div className="up" style={{ position: "relative", maxWidth: "1176px", margin: "0 auto", padding: "0 24px", boxSizing: "border-box", paddingTop: "40px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px" }}><nav aria-label="Breadcrumb" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.12)", borderRadius: "999px", padding: "4px 14px", fontSize: "13px" }}>@crumbs@</nav><h1 className="rh" style={{ margin: "0", maxWidth: "@mw@px", fontSize: "@size@", lineHeight: "1.14", fontWeight: "600", letterSpacing: "-0.015em" }}>@title@</h1>@rest@</section>'
GLOW_HERO = "radial-gradient(ellipse 75% 85% at 50% -25%, var(--color-violet) 0%, rgba(76, 40, 190, 0.6) 38%, rgba(10, 10, 11, 0) 75%), radial-gradient(ellipse 60% 40% at 50% 115%, rgba(108, 59, 255, 0.55) 0%, rgba(10, 10, 11, 0) 70%)"
GLOW_FULL = "radial-gradient(ellipse 90% 80% at 50% 0%, var(--color-violet) 0%, rgba(76, 40, 190, 0.75) 40%, rgba(24, 14, 60, 0.9) 75%, #0a0a0b 100%)"
INTRO = re.compile(r'<p style=\{\{ margin: "0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.6", color: "#d4d4d8" \}\}>(.*?)</p>', re.S)


def crumbs(x):
    out = []
    for part in x.split('{" "}<span aria-hidden="true" style={{ color: "#5c5c63" }}>{"\\u203a"}</span>{" "}'):
        m = re.fullmatch(r'<Link href="([^"]*)" style=\{\{ color: "#a1a1aa", textDecoration: "none" \}\}>\{("(?:[^"\\]|\\.)*")\}</Link>', part)
        if m:
            out.append(f'{{ label: {m.group(2)}, href: "{m.group(1)}" }}')
            continue
        m = re.fullmatch(r'<span aria-current="page" style=\{\{ color: "#fafafa" \}\}>\{("(?:[^"\\]|\\.)*")\}</span>', part)
        if not m:
            return None
        out.append(f"{{ label: {m.group(1)} }}")
    return "[" + ", ".join(out) + "]"


@rule("PageHero", "@/components/layout/PageHero", HERO)
def _hero(g):
    if g["glow"] not in (GLOW_HERO, GLOW_FULL):
        return None
    cr = crumbs(g["crumbs"])
    if not cr:
        return None
    rest = g["rest"]
    # rest = [intro] children </div> after
    close = None
    depth = 0
    for t in TAG.finditer(rest):
        close_, _, _, selfc = t.groups()
        if close_ and depth == 0:
            close = t
            break
        if close_:
            depth -= 1
        elif not selfc:
            depth += 1
    if not close or close.group(2) != "div":
        return None
    inside, after = rest[:close.start()], rest[close.end():]
    intro = ""
    m = INTRO.match(inside)
    if m:
        intro = f" intro={node(m.group(1))}"
        inside = inside[m.end():]
    props = f"crumbs={{{cr}}} title={node(g['title'])}{intro}"
    if g["glow"] == GLOW_FULL:
        props += " full"
    if g["pb"] != "88":
        props += f" paddingBottom={{{g['pb']}}}"
    if clamp_max(g["size"]) != 56:
        props += f" titleSize={{{clamp_max(g['size'])}}}"
    if g["mw"] != "860":
        props += f" titleMaxWidth={{{g['mw']}}}"
    if after:
        props += f" after={node(after)}"
    return f"<PageHero {props}>{inside}</PageHero>" if inside else f"<PageHero {props} />"


PILL_L = '<span style={{ display: "inline-flex", alignItems: "center", border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.06)", color: "#13804d", borderRadius: "999px", padding: "4px 12px", fontSize: "14px", lineHeight: "1.4" }}>@t@</span>'
PILL_D = '<span style={{ display: "inline-flex", alignItems: "center", border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.08)", color: "#4be3a0", borderRadius: "999px", padding: "4px 12px", fontSize: "14px", lineHeight: "1.4" }}>@t@</span>'
H2 = '<h2 className="rh rv" style={{ margin: "@m@", maxWidth: "@mw@px", textAlign: "@al@", fontSize: "@size@", lineHeight: "1.15", fontWeight: "600", letterSpacing: "-0.01em", color: "@c@" }}>@title@</h2>'
H2_RE = template(H2)
INTRO_RE = re.compile(r'<p style=\{\{ margin: "0", maxWidth: "680px", fontSize: "17px", lineHeight: "1.6", color: "(#a1a1aa|#5c5c63)", textAlign: "(center|left)" \}\}>(.*?)</p>', re.S)


def header_props(inner_align, body):
    """Props for SectionHeader from the inside of head()'s column, or None."""
    center = inner_align == "center"
    pill, rest = "", body
    for dark, tpl in ((False, PILL_L), (True, PILL_D)):
        m = template(tpl).match(body)
        if m and text(m["t"]) is not None and body[m.end():].startswith("<h2"):
            pill, rest, pill_dark = text(m["t"]), body[m.end():], dark
            break
    if not rest.startswith("<h2"):
        return None
    end = element_end(rest, 0)
    h = H2_RE.fullmatch(rest[:end])
    if not h:
        return None
    dark = h["c"] == "#fafafa"
    if (h["c"] not in ("#fafafa", "#111111") or (h["m"], h["al"]) != (("0 auto", "center") if center else ("0", "left"))
            or (pill and pill_dark != dark)):
        return None
    rest = rest[end:]
    props = []
    if pill:
        props.append(f"tag={js(pill)}")
    props.append(f"title={node(h['title'])}")
    if rest:
        m = INTRO_RE.fullmatch(rest)
        if not m or m.group(1) != ("#a1a1aa" if dark else "#5c5c63") or m.group(2) != ("center" if center else "left"):
            return None
        props.append(f"intro={node(m.group(3))}")
    if dark:
        props.append("dark")
    if not center:
        props.append("center={false}")
    if clamp_max(h["size"]) != 48:
        props.append(f"size={{{clamp_max(h['size'])}}}")
    if h["mw"] != "760":
        props.append(f"maxWidth={{{h['mw']}}}")
    return props


HEAD = '<div style={{ marginBottom: "@mb@px" }}><div style={{ display: "flex", flexDirection: "column", alignItems: "@al@", gap: "18px" }}>@body@</div></div>'


@rule("SectionHeader", "@/components/blocks/SectionHeader", HEAD)
def _head(g):
    props = header_props(g["al"], g["body"])
    if props is None:
        return None
    if g["mb"] != "56":
        props.append(f"spaceBelow={{{g['mb']}}}")
    return "<SectionHeader " + " ".join(props) + " />"


HEAD_R = '<div className="rf" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px", marginBottom: "@mb@px" }}><div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>@body@</div>@right@</div>'


@rule("SectionHeader", "@/components/blocks/SectionHeader", HEAD_R)
def _head_r(g):
    # The body must be a single column (the right part is the last element).
    try:
        if element_end(g["right"], 0) != len(g["right"]):
            return None
    except Exception:
        return None
    props = header_props("flex-start", g["body"])
    if props is None:
        return None
    props.append(f"spaceBelow={{{g['mb']}}}")
    return "<SectionHeader " + " ".join(props) + f" right={{{g['right']}}} />"


@rule("Heading", "@/components/blocks/SectionHeader", H2)
def _h2(g):
    if g["c"] not in ("#fafafa", "#111111") or (g["m"], g["al"]) not in (("0 auto", "center"), ("0", "left")):
        return None
    props = []
    if g["c"] == "#fafafa":
        props.append("dark")
    if g["al"] == "center":
        props.append("center")
    if clamp_max(g["size"]) != 48:
        props.append(f"size={{{clamp_max(g['size'])}}}")
    if g["mw"] != "760":
        props.append(f"maxWidth={{{g['mw']}}}")
    return "<Heading" + "".join(" " + p for p in props) + f">{g['title']}</Heading>"


PANEL = '<section style={{ padding: "0 12px" }}><div style={{ position: "relative", overflow: "hidden", background: "#0a0a0b", color: "#fafafa", borderRadius: "32px", padding: "@pad@px 0" }}><div className="glow" aria-hidden="true" style={{ position: "absolute", inset: "0", background: "@glow@" }}></div><DotField style={{ position: "absolute", inset: "0", opacity: "0.45" }} /><svg aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.2", mixBlendMode: "overlay", pointerEvents: "none" }}><filter id="oul-noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#oul-noise)" /></svg>@gem@<div style={{ position: "relative", maxWidth: "1176px", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>@body@</div></div></section>'
GLOW_PANEL = "radial-gradient(ellipse 55% 35% at 50% 0%, rgba(47, 217, 138, 0.22) 0%, rgba(10, 10, 11, 0) 70%), radial-gradient(ellipse 40% 40% at 100% 0%, rgba(108, 59, 255, 0.35) 0%, rgba(10, 10, 11, 0) 70%)"
GLOW_VIOLET = "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(108, 59, 255, 0.4) 0%, rgba(10, 10, 11, 0) 70%)"
GEM = '<div className="float" aria-hidden="true" style={{ position: "absolute", right: "-40px", top: "-40px", width: "160px", height: "160px", pointerEvents: "none" }}><div style={{ position: "absolute", inset: "14%", transform: "rotate(32deg)", borderRadius: "26%", background: "conic-gradient(from 210deg, #3b1fd1, #6c3bff, #2fd98a, #bfe6ff, #ff7ad9, #6c3bff, #1b0f6b, #3b1fd1)", boxShadow: "inset 0 0 22px rgba(255, 255, 255, 0.55), 0 0 60px rgba(108, 59, 255, 0.45)" }}></div><div style={{ position: "absolute", inset: "30%", transform: "rotate(32deg)", borderRadius: "22%", background: "linear-gradient(135deg, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0) 60%)", mixBlendMode: "screen" }}></div></div>'


@rule("DarkPanel", "@/components/layout/DarkPanel", PANEL)
def _panel(g):
    if g["glow"] not in (GLOW_PANEL, GLOW_VIOLET) or g["gem"] not in ("", GEM):
        return None
    # the body must close exactly where the container closes
    depth = 0
    for t in TAG.finditer(g["body"]):
        if t.group(1):
            depth -= 1
            if depth < 0:
                return None
        elif not t.group(4):
            depth += 1
    props = ""
    if g["pad"] != "110":
        props += f" padding={{{g['pad']}}}"
    if g["glow"] == GLOW_VIOLET:
        props += ' glow="violet"'
    if not g["gem"]:
        props += " gem={false}"
    return f"<DarkPanel{props}>{g['body']}</DarkPanel>"


BTN = '<Link className="vb" href="@href@" style={{ @full@display: "inline-flex", alignItems: "center", gap: "@gap@", height: "@h@", padding: "@pad@", borderRadius: "@r@", background: "var(--color-violet)", color: "#ffffff", fontWeight: "700", fontSize: "@fs@", textDecoration: "none", whiteSpace: "nowrap"@bs@ }}>@label@' + ARROW + '</Link>'
SIZES = {("8px", "44px", "0 22px", "8px", "15px", ""): "dock", ("10px", "44px", "0 24px", "8px", "15px", ', boxSizing: "border-box"'): "sm",
         ("10px", "50px", "0 24px", "8px", "15px", ', boxSizing: "border-box"'): "md", ("10px", "52px", "0 26px", "10px", "16px", ""): "lg"}


@rule("Button", "@/components/ui/Button", BTN)
def _btn(g):
    size = SIZES.get((g["gap"], g["h"], g["pad"], g["r"], g["fs"], g["bs"]))
    label = text(g["label"])
    if not size or g["full"] not in ("", 'width: "100%", justifyContent: "center", ') or not label or not label.endswith(" "):
        return None
    props = f'href="{g["href"]}"' + ("" if size == "md" else f' size="{size}"') + (" fullWidth" if g["full"] else "")
    return f"<Button {props}>{{{json.dumps(label[:-1])}}}</Button>"


@rule("Pill", "@/components/ui/Pill", PILL_L)
def _pill(g):
    return f"<Pill>{g['t']}</Pill>" if "<" not in g["t"] else None


@rule("Pill", "@/components/ui/Pill", PILL_D)
def _pill_d(g):
    return f'<Pill surface="dark">{g["t"]}</Pill>' if "<" not in g["t"] else None


for _dark in (False, True):
    _bg, _c = ("#26262b", "#d4d4d8") if _dark else ("#ececef", "#5c5c63")

    @rule("Badge", "@/components/ui/Badge", '<span style={{ display: "inline-block", background: "' + _bg + '", color: "' + _c + '", borderRadius: "999px", padding: "3px 10px", fontSize: "11px", fontWeight: "600", letterSpacing: ".05em", textTransform: "uppercase", lineHeight: "1.5" }}>@t@</span>')
    def _demo(g, dark=_dark):
        if g["t"] != '{"Demo content"}':
            return None
        return '<Badge surface="dark" />' if dark else "<Badge />"


# Structure last: containers and grids around everything above.
CONT = '<div style={{ @rel@maxWidth: "@w@", margin: "0 auto", padding: "0 24px", boxSizing: "border-box"@extra@ }}>@body@</div>'
WIDTHS = {"1040px": "text", "1176px": "wide", "880px": "reading"}


@rule("Container", "@/components/layout/Container", CONT)
def _cont(g):
    if g["w"] not in WIDTHS or g["rel"] not in ("", 'position: "relative", ') or "}}" in g["extra"] or "{{" in g["extra"]:
        return None
    if not balanced(g["body"]):
        return None
    props = ("" if WIDTHS[g["w"]] == "wide" else f' size="{WIDTHS[g["w"]]}"') + (" relative" if g["rel"] else "")
    if g["extra"]:
        props += " style={{ " + g["extra"][2:] + " }}"
    return f"<Container{props}>{g['body']}</Container>"


GRID = '<div className="@cls@" style={{ display: "grid", gridTemplateColumns: "repeat(@n@, minmax(0, 1fr))", gap: "@gap@"@extra@ }}>@body@</div>'


@rule("Grid", "@/components/layout/Grid", GRID)
def _grid(g):
    want = "rg rgap" if re.search(r"\b\d{3}px", g["gap"]) else "rg"
    if g["cls"] != want or not g["n"].isdigit() or not balanced(g["body"]):
        return None
    m = re.fullmatch(r'(?:, alignItems: "([\w-]+)")?', g["extra"])
    if not m:
        return None
    props = ("" if g["n"] == "3" else f" cols={{{g['n']}}}") + ("" if g["gap"] == "28px" else f' gap="{g["gap"]}"') + (f' align="{m.group(1)}"' if m.group(1) else "")
    return f"<Grid{props}>{g['body']}</Grid>"


def balanced(body):
    depth = 0
    for t in TAG.finditer(body):
        if t.group(1):
            depth -= 1
            if depth < 0:
                return False
        elif not t.group(4):
            depth += 1
    return depth == 0


# ---------------------------------------------------------------- driver

def apply(src):
    used = {}
    for comp, path, tpl, build in RULES:
        rx, start = template(tpl), prefix(tpl)
        out, pos = [], 0
        while True:
            i = src.find(start, pos)
            if i < 0:
                break
            try:
                end = element_end(src, i)
            except ValueError:
                pos = i + 1
                continue
            m = rx.fullmatch(src, i, end)
            rep = build(m.groupdict()) if m else None
            if rep is None:
                out.append(src[pos:i + 1])
                pos = i + 1
                continue
            out.append(src[pos:i])
            out.append(rep)
            used[comp] = path
            pos = end
        out.append(src[pos:])
        src = "".join(out)
    return src, used


def fix_imports(src, used):
    lines = src.split("\n")
    last = max((n for n, l in enumerate(lines) if l.startswith("import ")), default=-1)
    by_path = {}
    for comp, path in used.items():
        by_path.setdefault(path, []).append(comp)
    new = []
    for path, comps in sorted(by_path.items()):
        default = comps[0] if path.split("/")[-1] in comps else None
        named = sorted(c for c in comps if c != default)
        if re.search(rf'from "{re.escape(path)}"', src):
            continue
        spec = (default or "") + (", " if default and named else "") + ("{ " + ", ".join(named) + " }" if named else "")
        new.append(f'import {spec} from "{path}";')
    lines[last + 1:last + 1] = new
    src = "\n".join(lines)
    body = src.split("export default", 1)[-1]
    for name, line in (("Link", 'import Link from "next/link";\n'), ("DotField", 'import DotField from "@/components/motion/DotField";\n')):
        if line in src and f"<{name}" not in body:
            src = src.replace(line, "")
    return src


def files(args):
    for a in args:
        if os.path.isdir(a):
            for d, _, fs in os.walk(a):
                for f in fs:
                    if f.endswith(".tsx") and not f.endswith(".stories.tsx"):
                        yield os.path.join(d, f)
        else:
            yield a


if __name__ == "__main__":
    for f in files(sys.argv[1:]):
        src = open(f).read()
        new, used = apply(src)
        if new != src:
            open(f, "w").write(fix_imports(new, used))
            print(f"{f}: {', '.join(sorted(used))}")
