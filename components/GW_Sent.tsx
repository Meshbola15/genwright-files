// @ts-nocheck
/* GenWright Studio - Sent (thank you page)
   A paper plane carries the message over, lands and turns into a tick. Then what happens next. Width Fill, height Auto. */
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
const NEXT = [{ title: "We read it", text: "We look at what you sent and write down anything we need to ask." }, { title: "We reply", text: "You’ll hear from us by email within one business day." }, { title: "We talk", text: "A short call about the project. After it, you get a proposal with the price and the dates." }]
const TINT = [["#0000F8", "#FFFFFF"], ["#DDE0EE", "#000000"], ["#000000", "#FFFFFF"]]
const ROAD = "M40 470 C 150 500 260 430 300 330 C 340 226 250 130 176 178 C 104 226 190 372 338 330 C 470 292 470 160 590 132"
const CSS = `${presets({ h1: ".gwy .h", b3: ".gwy .x,.gwy .n p", h4: ".gwy .n h3" })}
.gwy{position:relative;color:#000;background:#FAFAFF;padding:130px 60px 90px;overflow:hidden}.gwy,.gwy *{box-sizing:border-box}.gwy h1,.gwy h2,.gwy h3,.gwy p{margin:0}
.gwy .in{max-width:1620px;margin:0 auto}.gwy .tp{display:grid;grid-template-columns:6fr 6fr;gap:50px;align-items:center;min-height:min(560px,58vh)}
.gwy .h span{display:inline-block;animation:gwyU .9s calc(.1s + var(--k)*80ms) cubic-bezier(.22,1,.36,1) both}@keyframes gwyU{from{opacity:0;transform:translateY(.6em) rotate(6deg)}}.gwy .h,.gwy .x{text-wrap:balance}.gwy .x{margin-top:26px;max-width:24em;color:rgba(0,0,0,.72)}
.gwy .bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}.gwy .b{display:inline-flex;align-items:center;gap:14px;height:56px;padding:0 26px;border-radius:99px;border:1px solid #000;color:#000;text-decoration:none;font:400 17px/1 ${HEAD};letter-spacing:-.02em;--f:#000;--h:#fff}.gwy .b:first-child{background:#000;color:#fff;--f:#FAFAFF;--h:#000}.gwy .b{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwy .b::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwy .b:hover::before,.gwy .b:focus-visible::before{transform:none}.gwy .b:hover,.gwy .b:focus-visible{color:var(--h)}.gwy a:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
.gwy .sk{position:relative;width:100%;max-width:680px;margin-left:auto}.gwy .sk svg{display:block;width:100%;height:auto;overflow:visible}.gwy .sk canvas{position:absolute;left:-20%;top:-20%;width:140%;height:150%;pointer-events:none}
.gwy .rd{fill:none;stroke:#0000F8;stroke-width:4;stroke-linecap:round;stroke-dasharray:1 13}.gwy .goal{transform-box:fill-box;transform-origin:50% 50%;transition:transform .7s cubic-bezier(.3,1.7,.4,1)}.gwy [data-in=true] .goal{transform:scale(1.55)}.gwy .tick{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}.gwy [data-in=true] .tick{stroke-dashoffset:0;transition:stroke-dashoffset .5s .25s cubic-bezier(.65,0,.2,1)}.gwy .ring{fill:none;stroke:#F95523;stroke-width:3;opacity:.4}
.gwy .n{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:70px}.gwy .n>div{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:70px;padding:28px 28px 26px;border-radius:16px;background:var(--t);color:var(--i);transition:transform .6s cubic-bezier(.22,1,.36,1);animation:gwyC .9s calc(.5s + var(--k)*.12s) cubic-bezier(.22,1,.36,1) both}.gwy .n>div:hover{transform:translateY(-10px) rotate(-1deg)}@keyframes gwyC{from{opacity:0;transform:translateY(70px) rotate(3deg)}}.gwy .n p{opacity:.9;max-width:20em;text-wrap:pretty}
@media(max-width:1199.98px){.gwy{padding:120px 40px 70px}.gwy .tp{gap:30px;min-height:0}.gwy .n>div{padding:22px 20px;gap:50px}}
@media(max-width:809.98px){.gwy{padding:96px 20px 60px}.gwy .tp{display:flex;flex-direction:column-reverse;align-items:stretch;gap:26px}.gwy .sk{max-width:330px;margin:0 auto}.gwy .n{grid-template-columns:1fr;margin-top:50px}.gwy .n>div{gap:26px}.gwy .b{height:50px;padding:0 20px;font-size:15px}.gwy .h,.gwy .x{text-wrap:balance}.gwy .x{margin-top:18px}.gwy .bs{margin-top:26px;gap:8px}}
@media(prefers-reduced-motion:reduce){.gwy *{animation:none!important;transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function GW_Sent({ title = "Thank you. Your message is with us.", text = "We’ll read it and reply within one business day.", steps = NEXT, button = "Book a 15-min intro", link = "https://cal.com/genwright/15min-intro-call", second = "See our projects", secondLink = "/projects", style }) {
    const road = React.useRef(null), mask = React.useRef(null), plane = React.useRef(null), cv = React.useRef(null), [landed, setLanded] = React.useState(false)
    React.useEffect(() => {
        const p = road.current, L = p.getTotalLength(), pl = plane.current
        mask.current.style.strokeDasharray = L + " " + L
        const put = (u) => { const q = p.getPointAtLength(L * u), z = p.getPointAtLength(Math.min(L, L * u + 2)), y = p.getPointAtLength(Math.max(0, L * u - 2)); pl.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${((Math.atan2(z.y - y.y, z.x - y.x) * 180) / Math.PI).toFixed(1)}) scale(${(u > 0.95 ? Math.max(0, (1 - u) / 0.05) : 1).toFixed(3)})`); mask.current.style.strokeDashoffset = L * (1 - u) }
        if (still()) { put(1); setLanded(true); return }
        let raf = 0, t = -0.7, last = 0, bits = null, alive = true; put(0)
        const c = cv.current, g = c.getContext("2d")
        const burst = () => { const w = (c.width = c.clientWidth * Math.min(2, devicePixelRatio || 1)), h = (c.height = c.clientHeight * Math.min(2, devicePixelRatio || 1)), X = w / 1.4 * 0.2 + (w / 1.4) * (590 / 680), Y = h * (0.2 / 1.5) + (h / 1.5) * (132 / 540), k = w / 950; bits = Array.from({ length: 46 }, (_, i) => { const a = Math.random() * 6.283, v = (260 + Math.random() * 620) * k; return { x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260 * k, r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, w: (14 + Math.random() * 22) * k, h: (7 + Math.random() * 6) * k, c: ["#0000F8", "#F95523", "#000000", "#C9CEFF"][i % 4], k } }) }
        const step = (now) => {
            const dt = Math.min(0.04, (now - (last || now)) / 1000); last = now; t += dt
            const u = Math.min(1, Math.max(0, t / 2.7)), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; if (!bits) put(e)
            if (u >= 1 && !bits) { setLanded(true); burst() }
            if (bits) { g.clearRect(0, 0, c.width, c.height); let on = false; bits.forEach((b) => { b.vy += 1300 * b.k * dt; b.vx *= 1 - dt * 0.9; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; if (b.y < c.height + 40) on = true; g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.c; g.beginPath(); g.roundRect ? g.roundRect(-b.w / 2, -b.h / 2, b.w, b.h, b.h / 3) : g.rect(-b.w / 2, -b.h / 2, b.w, b.h); g.fill(); g.restore() }); if (!on) return }
            if (alive) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step); return () => { alive = false; cancelAnimationFrame(raf) }
    }, [])
    const ext = (u) => (/^https?:/.test(u || "") ? { target: "_blank", rel: "noopener" } : {}), arrow = <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 13 13 1M4 1h9v9" /></svg>
    return (
        <div className="gwy" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} /><div className="in">
            <div className="tp"><div><h1 className="h">{title.split(" ").map((w, i) => <React.Fragment key={i}><span style={{ "--k": i }}>{w}</span>{" "}</React.Fragment>)}</h1><p className="x">{text}</p><div className="bs"><a className="b" href={link} {...ext(link)}>{button}{arrow}</a>{second ? <a className="b" href={secondLink} {...ext(secondLink)}>{second}{arrow}</a> : null}</div></div>
                <div className="sk" data-in={landed} aria-hidden="true"><svg viewBox="0 0 680 540"><defs><mask id="gwyM" maskUnits="userSpaceOnUse" x="-20" y="-20" width="720" height="580"><path ref={mask} d={ROAD} fill="none" stroke="#fff" strokeWidth="16" /></mask></defs><g mask="url(#gwyM)"><path className="rd" d={ROAD} /></g><path ref={road} d={ROAD} fill="none" stroke="none" /><circle className="ring" cx="590" cy="132" r="76" /><g className="goal"><circle cx="590" cy="132" r="44" fill="#F95523" /><path className="tick" pathLength="1" d="M571 133 585 147 611 118" /></g>
                    <g ref={plane}><path d="M52 0-34-34-18 0Z" fill="#0000F8" /><path d="M52 0-34 34-18 0Z" fill="#00009C" /></g></svg><canvas ref={cv} /></div></div>
            <div className="n">{(steps || []).slice(0, 3).map((s, i) => <div key={i} style={{ "--k": i, "--t": TINT[i][0], "--i": TINT[i][1] }}><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>
        </div></div>
    )
}
addPropertyControls(GW_Sent, {
    title: { type: ControlType.String, title: "Headline", displayTextArea: true, defaultValue: "Thank you. Your message is with us." }, text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "We’ll read it and reply within one business day." },
    steps: { type: ControlType.Array, title: "What’s next", maxCount: 3, defaultValue: NEXT, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true } } } },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a 15-min intro" }, link: { type: ControlType.String, title: "Button link", defaultValue: "https://cal.com/genwright/15min-intro-call" }, second: { type: ControlType.String, title: "Button 2", defaultValue: "See our projects" }, secondLink: { type: ControlType.String, title: "Button 2 link", defaultValue: "/projects" },
})
