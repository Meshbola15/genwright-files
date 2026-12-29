// @ts-nocheck
/* GenWright Studio - Route
   Three starting points, one destination. Pick the one that sounds like you and the road there draws itself. Made for the blue section. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], b2: [BOOK, -0.02, 1.2, 28, 28, 24, 20], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const onCanvas = () => RenderTarget.current() === RenderTarget.canvas
const still = () => onCanvas() || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)
const WAYS = [
    { title: "You’re starting something new.", text: "We work out the message and the look, then build the website and get it in front of people.", stops: "Message, Brand, Website" },
    { title: "Your business has outgrown the way it looks, sells or operates.", text: "We find what’s holding it back, redo what customers see and build the tools behind it.", stops: "What’s in the way, New website, Tools behind it" },
    { title: "Your next project keeps getting pushed back.", text: "We take it off your team’s plate. You get one person to talk to and dates you can plan around.", stops: "One person to talk to, Agreed dates, Finished work" },
]
const ROADS = ["M58 500 C 210 520 290 440 190 370 C 90 300 130 180 270 205 C 400 230 400 370 505 330 C 610 290 540 110 640 92", "M58 500 C 220 540 400 500 372 372 C 350 272 214 280 226 372 C 238 462 440 440 480 320 C 512 222 520 112 640 92", "M58 500 C 60 400 200 380 216 452 C 232 524 330 520 330 430 C 330 330 250 260 340 232 C 430 204 440 330 520 300 C 600 270 540 110 640 92"]
const MARKS = [[0.3, 0.55, 0.8], [0.19, 0.44, 0.84], [0.27, 0.55, 0.86]]
const CSS = `${presets({ h4: ".gwo .t", b3: ".gwo .x", h5: ".gwo .pin,.gwo .end" })}
.gwo{display:grid;grid-template-columns:5fr 6fr;gap:60px;align-items:center;color:#FAFAFF}.gwo *{box-sizing:border-box}.gwo p{margin:0}
.gwo .ways{display:flex;flex-direction:column}.gwo .way{position:relative;display:block;width:100%;padding:24px 0;border:0;border-top:1px solid rgba(250,250,255,.3);background:none;color:inherit;text-align:left;cursor:pointer}.gwo .way:last-child{border-bottom:1px solid rgba(250,250,255,.3)}
.gwo .way::before{content:"";position:absolute;left:0;top:-1px;width:100%;height:2px;background:#FAFAFF;transform:scaleX(var(--p,0));transform-origin:0 0}.gwo .t{display:block;max-width:17em;opacity:.55;transition:opacity .35s,transform .6s cubic-bezier(.22,1,.36,1);text-wrap:balance}.gwo .way:hover .t{opacity:.85}.gwo .way[aria-pressed=true] .t{opacity:1}
.gwo .fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s cubic-bezier(.22,1,.36,1)}.gwo .way[aria-pressed=true] .fold{grid-template-rows:1fr}.gwo .fold>span{overflow:hidden;min-height:0}.gwo .x{display:block;padding-top:14px;max-width:26em;opacity:.85}
.gwo .way:focus-visible{outline:2px solid #FAFAFF;outline-offset:4px}
.gwo .map{position:relative;width:100%;aspect-ratio:720/560}.gwo svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.gwo path{fill:none;stroke:#FAFAFF;stroke-linecap:round;stroke-linejoin:round}
.gwo .dash{stroke-width:2;stroke-dasharray:2 12;opacity:.6}.gwo .road{stroke-width:7}
.gwo .pin{position:absolute;padding:14px 17px 10px;border-radius:99px;background:#FAFAFF;color:#000;white-space:nowrap;transform:translate(-50%,-50%) scale(.3) rotate(-14deg);opacity:0;transition:transform .55s cubic-bezier(.3,1.7,.4,1),opacity .2s}.gwo .pin[data-on=true]{opacity:1;transform:translate(-50%,-50%)}
.gwo .end{position:absolute;white-space:nowrap;transform:translate(-50%,-50%)}.gwo .halo{fill:none;stroke:#F95523;stroke-width:3;transform-box:fill-box;transform-origin:50% 50%;opacity:0}.gwo [data-here=true] .halo{animation:gwoH 1.6s cubic-bezier(.2,.7,.3,1) 2}.gwo [data-here=true] .halo+.halo{animation-delay:.25s}@keyframes gwoH{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(3.4)}}
@media(max-width:1199.98px){.gwo{gap:36px}.gwo .pin{padding:11px 14px 8px}}
@media(max-width:809.98px){.gwo{display:flex;flex-direction:column;align-items:stretch;gap:20px}.gwo .map{order:-1}.gwo .way{padding:18px 0}.gwo .pin{padding:10px 13px 7px;font-size:15px}.gwo .end{font-size:15px}}
@media(prefers-reduced-motion:reduce){.gwo *{transition:none!important;animation:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Route({ ways = WAYS, from = "You are here", to = "Where you want to go", auto = false, style }) {
    const list = (ways && ways.length ? ways : WAYS).slice(0, 3), [at, setAt] = React.useState(0), [spots, setSpots] = React.useState([]), [on, setOn] = React.useState(0), [here, setHere] = React.useState(false), root = React.useRef(null), road = React.useRef(null), ball = React.useRef(null), used = React.useRef(!auto)
    const stops = String(list[at].stops || "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3)
    React.useEffect(() => {
        const p = road.current, L = p.getTotalLength(), calm = still()
        p.style.strokeDasharray = L + " " + L; setSpots(MARKS[at].map((k) => { const q = p.getPointAtLength(L * k); return [q.x / 7.2, q.y / 5.6] }))
        const put = (u) => { const q = p.getPointAtLength(L * u); p.style.strokeDashoffset = L * (1 - u); ball.current.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`) }
        const bar = (v) => root.current && [...root.current.querySelectorAll(".way")].forEach((w, i) => w.style.setProperty("--p", i === at ? v : 0))
        if (calm) { put(1); setOn(3); setHere(true); bar(1); return }
        let raf = 0, t = 0, last = 0, see = false, n = 0, done = false; setOn(0); setHere(false); put(0); bar(0)
        const GO = 3.1, REST = 3.6, ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)
        const step = (now) => {
            const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; t += dt
            const u = ease(Math.min(1, t / GO)); if (t <= GO + 0.1) put(u)
            const k = MARKS[at].filter((m) => u >= m - 0.01).length; if (k !== n) { n = k; setOn(k) }
            if (u >= 1 && !done) { done = true; setHere(true) }
            bar(used.current ? Math.min(1, t / GO) : Math.min(1, t / (GO + REST)))
            if (t > GO + REST && !used.current) { setAt((i) => (i + 1) % list.length); return }
            if (see && !(used.current && t > GO + 0.2)) raf = requestAnimationFrame(step)
        }
        const eye = new IntersectionObserver((a) => { see = a[a.length - 1].isIntersecting; last = 0; cancelAnimationFrame(raf); if (see) raf = requestAnimationFrame(step) }, { threshold: 0.35 })
        eye.observe(p.ownerSVGElement); return () => { cancelAnimationFrame(raf); eye.disconnect() }
    }, [at, list.length])
    return (
        <div className="gwo" ref={root} style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="ways">{list.map((w, i) => <button key={i} type="button" className="way" aria-pressed={i === at} onClick={() => { used.current = true; setAt(i) }}><span className="t">{w.title}</span><span className="fold"><span><span className="x">{w.text}</span></span></span></button>)}</div>
            <div className="map" data-here={here} role="img" aria-label={`From ${from.toLowerCase()} to ${to.toLowerCase()}, by way of: ${stops.join(", ")}`}>
                <svg viewBox="0 0 720 560" aria-hidden="true"><path className="dash" d={ROADS[at]} /><path className="road" ref={road} d={ROADS[at]} /><circle cx="58" cy="500" r="11" fill="#0000F8" stroke="#FAFAFF" strokeWidth="6" /><circle className="halo" cx="640" cy="92" r="26" /><circle className="halo" cx="640" cy="92" r="26" /><circle cx="640" cy="92" r="26" fill="#F95523" /><circle cx="640" cy="92" r="9" fill="#FAFAFF" /><g ref={ball}><circle r="15" fill="#F95523" stroke="#FAFAFF" strokeWidth="5" /></g></svg>
                <span className="end" style={{ left: "13%", top: "101%" }}>{from}</span><span className="end" style={{ right: 0, top: "4%", transform: "translateY(-50%)" }}>{to}</span>
                {stops.map((s, i) => spots[i] && <span key={at + "-" + i} className="pin" data-on={on > i} style={{ left: spots[i][0] + "%", top: spots[i][1] + "%" }}>{s}</span>)}
            </div>
        </div>
    )
}
addPropertyControls(GW_Route, {
    ways: { type: ControlType.Array, title: "Situations", maxCount: 3, defaultValue: WAYS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String, displayTextArea: true }, text: { type: ControlType.String, displayTextArea: true }, stops: { type: ControlType.String, title: "Stops", description: "Three short stops, with commas between them." } } } },
    from: { type: ControlType.String, title: "Start", defaultValue: "You are here" }, to: { type: ControlType.String, title: "End", defaultValue: "Where you want to go" }, auto: { type: ControlType.Boolean, title: "Change by itself", defaultValue: false },
})
