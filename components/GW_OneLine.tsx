// @ts-nocheck
/* GenWright Studio - One line
   A single line draws a bridge, code, a website, a dashboard and a wheel while the page scrolls. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const SERIF = '"Instrument Serif","Instrument Serif Placeholder",Georgia,serif'
const D = "M-900 360H140H620L540 200L460 360L380 200L300 360L220 200L140 360L220 200H540L620 360H1380L1260 280L1380 200C1430 130 1500 135 1530 190L1450 370C1480 425 1575 310 1600 200L1720 280L1600 360H2240V170Q2240 150 2260 150H2740Q2760 150 2760 170V410Q2760 430 2740 430H2260Q2240 430 2240 410V200H2760V260H2300V390H2500V260H2760V360H3240V300H3300V360H3340V240H3400V360H3440V270H3500V360H3540V180H3600V360H3700A75 75 0 0 0 3700 210A75 75 0 0 0 3700 360V285L3765 247L3700 285V360H4500A140 140 0 0 0 4500 80A140 140 0 0 0 4500 360V80A140 140 0 0 0 4401 121L4599 319A140 140 0 0 0 4640 220H4360A140 140 0 0 0 4401 319L4599 121"
const STEPS = [
    { title: "Civil engineering", text: "Meshack trained as a civil engineer. You learn to ask what carries the load before you ask how it looks." },
    { title: "Code", text: "Programming came next: C# and Unity first, then Python and JavaScript." },
    { title: "Websites", text: "Then client websites, first in WordPress and now mostly in Framer." },
    { title: "Systems", text: "Behind a website there is a team and a daily routine. So we design the tools for that part too." },
    { title: "GenWright", text: "In 2026 it became a company, registered in England and Wales." },
]
const plain = (t) => t.split("*").map((s, i) => (i % 2 ? <em key={i}>{s}</em> : s))
const CSS = `.gwl{position:relative;font-family:${HEAD};color:var(--ink);background:var(--bg)}.gwl *{box-sizing:border-box}.gwl .pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:flex;flex-direction:column;padding:clamp(96px,14vh,150px) 0 clamp(24px,5vh,56px)}
.gwl h2{margin:0;padding:0 60px;max-width:1740px;width:100%;align-self:center;font-weight:400;font-size:clamp(33px,5vw,84px);line-height:.98;letter-spacing:-.055em;text-wrap:balance}.gwl em{font-family:${SERIF};font-style:italic;font-size:1.08em;letter-spacing:-.03em}
.gwl .run{position:relative;flex:1;min-height:0;margin-top:3vh;will-change:transform}.gwl svg{position:absolute;left:0;top:0;overflow:visible;display:block}.gwl path{fill:none;stroke:currentColor;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.gwl .flat path{stroke-width:7}
.gwl li{list-style:none}.gwl ol{margin:0;padding:0}.gwl .run li{position:absolute;width:min(350px,76vw);opacity:0;transform:translateY(22px);transition:opacity .6s,transform .8s cubic-bezier(.22,1,.36,1)}@media(max-width:809px){.gwl .run li{transition:opacity .35s}.gwl .run li[data-in=false]{transition:none}}.gwl .run li[data-in=true]{opacity:1;transform:none}
.gwl h3{margin:0 0 10px;font-weight:400;font-size:clamp(28px,2.7vw,42px);line-height:1;letter-spacing:-.055em}.gwl p{margin:0;font-size:17px;line-height:1.38;letter-spacing:-.01em;opacity:.86;text-wrap:pretty}
.gwl[data-still=true]{padding:120px 0}.gwl .flat{padding:56px 60px 0;max-width:1740px;margin:0 auto}.gwl .flat svg{position:static;width:100%;height:auto}.gwl .flat ol{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:28px;margin-top:30px}
@media(max-width:1199px){.gwl h2,.gwl .flat{padding-left:40px;padding-right:40px}}@media(max-width:809px){.gwl h2,.gwl .flat{padding-left:20px;padding-right:20px}.gwl .flat ol{grid-template-columns:1fr}.gwl[data-still=true]{padding:80px 0}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function GW_OneLine({ title = "From bridges to *business systems.*", steps = STEPS, background = "#0000F8", color = "#FFFFFF", length = 75, style }) {
    const root = React.useRef(null), run = React.useRef(null), path = React.useRef(null), pen = React.useRef(null)
    const [quiet, setQuiet] = React.useState(() => RenderTarget.current() === RenderTarget.canvas), many = steps.length
    React.useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setQuiet(true) }, [])
    React.useEffect(() => {
        const el = root.current, line = path.current, track = run.current
        if (quiet || !el || !line || !track) return
        const total = line.getTotalLength(), N = 400, far = [], pts = []
        for (let i = 0, m = -900; i <= N; i++) { const q = line.getPointAtLength((total * i) / N); pts.push(q); m = Math.max(m, q.x); far.push(m) }
        let from = 0
        while (from < N && far[from] < -500) from++
        const svg = track.querySelector("svg"), items = [...track.querySelectorAll("li")]
        let raf = 0, s = 1, W = 0, seen = 0, want = 0
        const fit = () => { W = el.clientWidth; const H = track.clientHeight; s = Math.max(0.42, Math.min(1.15, (H - 150) / 470)); svg.setAttribute("width", 5000 * s); svg.setAttribute("height", 470 * s); line.style.strokeWidth = 2.5 / s; pen.current.setAttribute("r", 8 / s); items.forEach((li, i) => { li.style.left = (i * 1000 + [140, 1255 - 1000, 240, 240, 330][i % 5]) * s + "px"; li.style.top = 470 * s + "px" }) }
        const draw = () => {
            raf = 0
            const r = el.getBoundingClientRect(); want = Math.min(1, Math.max(0, (innerHeight * 0.45 - r.top) / (r.height - innerHeight * 0.65)))
            seen += (want - seen) * 0.16; if (Math.abs(want - seen) < 0.0004) seen = want
            const f = from + (N - from) * seen, k = Math.min(N - 1, Math.floor(f)), u = f - k, x = far[k] + (far[k + 1] - far[k]) * u
            line.style.strokeDashoffset = total * (1 - f / N)
            const end = Math.min(0, W - (4780 * s + Math.min(120, W * 0.06))), move = Math.max(end, Math.min(W * 0.05, W * (W < 810 ? 0.7 : 0.66) - x * s))
            track.style.transform = `translate3d(${move}px,0,0)`
            const q = line.getPointAtLength((total * f) / N); pen.current.setAttribute("cx", q.x); pen.current.setAttribute("cy", q.y); pen.current.style.opacity = seen > 0.995 ? 0 : 1
            const step = Math.min(many - 1, Math.max(0, Math.floor((x - 230) / 1000)))
            items.forEach((li, i) => { li.dataset.in = W < 810 ? i === step : x > i * 1000 + 230; if (W < 810) li.style.left = 20 - move + "px" })
            if (seen !== want) raf = requestAnimationFrame(draw)
        }
        const ask = () => { if (!raf) raf = requestAnimationFrame(draw) }, size = () => { fit(); ask() }
        line.style.strokeDasharray = total + " " + total
        fit(); draw(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", size)
        return () => { removeEventListener("scroll", ask); removeEventListener("resize", size); cancelAnimationFrame(raf) }
    }, [quiet, many])
    const words = steps.map((x, i) => <li key={i}><h3>{x.title}</h3><p>{x.text}</p></li>)
    return (
        <section ref={root} className="gwl" data-still={quiet} style={{ ...style, width: "100%", "--bg": background, "--ink": color, height: quiet ? "auto" : `calc(100vh + ${many * length}vh)` }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {quiet ? (
                <><h2 style={{ margin: "0 auto" }}>{plain(title)}</h2><div className="flat"><svg viewBox="100 60 4600 390" aria-hidden="true"><path d={D} /></svg><ol>{words}</ol></div></>
            ) : (
                <div className="pin"><h2>{plain(title)}</h2><ol className="run" ref={run}><svg viewBox="0 0 5000 470" aria-hidden="true"><path ref={path} d={D} /><circle ref={pen} r="9" fill="currentColor" /></svg>{words}</ol></div>
            )}
        </section>
    )
}
addPropertyControls(GW_OneLine, {
    title: { type: ControlType.String, title: "Heading", displayTextArea: true, defaultValue: "From bridges to *business systems.*" },
    steps: { type: ControlType.Array, title: "Steps", maxCount: 5, defaultValue: STEPS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true } } } },
    background: { type: ControlType.Color, title: "Background", defaultValue: "#0000F8" },
    color: { type: ControlType.Color, title: "Line", defaultValue: "#FFFFFF" },
    length: { type: ControlType.Number, title: "Scroll per step", min: 40, max: 200, unit: "vh", defaultValue: 75 },
})
