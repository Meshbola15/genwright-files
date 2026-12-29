// @ts-nocheck
/* GenWright Studio - Tidy up
   Notes, messages and spreadsheet rows in a heap that sort themselves into one working screen. Made for a dark section. Width Fill, height Auto. */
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
/* Each piece: wide [left, top, width, height] and phone [..] in the finished screen, then where it lies in the mess: [x, y, turn] for wide and phone */
const P = [
    { k: "n", w: [3, 11, 22.5, 14], s: [4, 13, 44, 20], m: [6, 7, -9], q: [3, 5, -8], a: "How many jobs are on today??", t: "Jobs today", v: "14" },
    { k: "f", w: [27, 11, 22.5, 14], s: [52, 13, 44, 20], m: [36, 2, 6], q: [49, 11, 7], a: "invoices_FINAL_v3.xlsx", t: "Waiting to be paid", v: "$8,420" },
    { k: "c", w: [51, 11, 22, 14], s: null, m: [66, 3, -5], q: null, a: "Is this one late?", t: "Late", v: "2", hot: 1 },
    { k: "r", w: [3, 28, 46.5, 7], s: [4, 37, 92, 11], m: [1, 26, -13], q: [-4, 35, -11], a: ["1042", "Sam?", "??"], t: ["1042", "Sam", "On its way"], on: 1 },
    { k: "r", w: [3, 36, 46.5, 7], s: [4, 49.5, 92, 11], m: [24, 33, 8], q: [12, 48, 9], a: ["1043", "ask Priya", "paid"], t: ["1043", "Priya", "Paid"] },
    { k: "r", w: [3, 44, 46.5, 7], s: [4, 62, 92, 11], m: [2, 47, -5], q: [-6, 63, -5], a: ["1044", "", "see email"], t: ["1044", "Tom", "Booked"] },
    { k: "r", w: [3, 52, 46.5, 7], s: [4, 74.5, 92, 11], m: [30, 53, 12], q: [8, 77, 13], a: ["1045", "Sam", "call back"], t: ["1045", "Sam", "Needs a call"] },
    { k: "g", w: [51, 28, 22, 31], s: [4, 90, 44, 34], m: [52, 23, -14], q: [2, 90, -10], a: "Mon 9, Tue 14, Wed 11?", t: "This week" },
    { k: "c", w: [75, 11, 22, 24], s: [52, 90, 44, 34], m: [77, 17, 9], q: [50, 93, 8], a: "Did anyone tell the customer?", t: "Told automatically", v: "“Your order is on its way.”", msg: 1 },
    { k: "e", w: [75, 38, 22, 21], s: null, m: [72, 43, -7], q: null, a: "RE: RE: FW: who has the van", t: "Next up", v: "14:30", x: "Van 2, with Tom" },
]
const CSS = `${presets({ b4: ".gwt .sw button" })}
.gwt{position:relative;container-type:inline-size}.gwt *{box-sizing:border-box}
.gwt .bx{position:relative;width:100%;height:62cqw;font-family:${HEAD};letter-spacing:-.03em;--u:1cqw;--f:1.62cqw;color:#000}
.gwt .win{position:absolute;inset:0;border-radius:14px;background:#FAFAFF;opacity:0;transform:scale(.94);transition:opacity .5s .1s,transform .9s cubic-bezier(.22,1,.36,1)}.gwt .win b{position:absolute;left:3%;top:calc(3.2*var(--u));font-weight:400;font-size:calc(var(--f)*1.45);letter-spacing:-.06em}.gwt .win i{position:absolute;right:3%;top:calc(3.6*var(--u));width:calc(1.4*var(--u));height:calc(1.4*var(--u));border-radius:50%;background:#0000F8;box-shadow:calc(-2.4*var(--u)) 0 #DDE0EE,calc(-4.8*var(--u)) 0 #DDE0EE}
.gwt [data-tidy=true] .win{opacity:1;transform:none;transition-delay:.35s,.2s}
.gwt .pc{position:absolute;left:calc(var(--l)*1cqw);top:calc(var(--t)*1cqw);width:calc(var(--w)*1cqw);height:calc(var(--h)*1cqw);transform:translate3d(calc((var(--mx) - var(--l))*1cqw + var(--px,0)*var(--z)*1px),calc((var(--my) - var(--t))*1cqw + var(--py,0)*var(--z)*1px),0) rotate(calc(var(--r)*1deg));transition:transform 1.15s cubic-bezier(.3,1.35,.4,1);transition-delay:calc(var(--k)*38ms)}
.gwt [data-tidy=true] .pc{transform:none;transition-timing-function:cubic-bezier(.22,1.18,.36,1)}
.gwt .fc{position:absolute;inset:0;border-radius:calc(1*var(--u));padding:calc(1.5*var(--u)) calc(1.6*var(--u));font-size:var(--f);line-height:1.15;overflow:hidden;transition:opacity .35s;transition-delay:calc(var(--k)*38ms + .22s)}.gwt .td{opacity:0}.gwt [data-tidy=true] .td{opacity:1}.gwt [data-tidy=true] .ms{opacity:0}
.gwt .ms{box-shadow:0 1.2cqw 2.6cqw rgba(0,0,0,.35)}.gwt .n .ms{background:#F95523;font-size:calc(var(--f)*1.5);border-radius:2px}.gwt .f .ms{overflow-wrap:anywhere;background:#FAFAFF;display:flex;align-items:center;gap:calc(1.2*var(--u))}.gwt .f .ms::before{content:"";flex:none;width:calc(4.4*var(--u));height:calc(5.6*var(--u));border-radius:calc(.5*var(--u));background:linear-gradient(#fff 0 0) 50% 60%/60% 1px no-repeat,linear-gradient(#fff 0 0) 50% 60%/1px 42% no-repeat,linear-gradient(#fff 0 0) 50% 38%/60% 1px no-repeat,linear-gradient(#fff 0 0) 50% 82%/60% 1px no-repeat,#0000F8}
.gwt .c .ms{background:#0000F8;color:#fff;border-radius:calc(2.2*var(--u)) calc(2.2*var(--u)) calc(2.2*var(--u)) 2px;height:auto;bottom:auto;font-size:calc(var(--f)*1.15);padding:calc(1.8*var(--u)) calc(2*var(--u))}.gwt .c:nth-of-type(4) .ms{background:#DDE0EE;color:#000}
.gwt .r .ms,.gwt .r .td{display:grid;grid-template-columns:1.1fr 2fr 2.1fr;align-items:center;padding:0;border-radius:0}.gwt .r .ms{background:#FAFAFF;border:1px solid #9FA3B8}.gwt .r .ms span{height:100%;display:flex;align-items:center;padding:0 calc(1.2*var(--u));border-left:1px solid #C6C9DA}.gwt .r .ms span:first-child{border:0;background:#ECEBF3}.gwt .r .td{border-bottom:1px solid #DDE0EE}.gwt .r .td span:first-child{color:rgba(0,0,0,.5)}.gwt .r em{font-style:normal;justify-self:start;padding:calc(.7*var(--u)) calc(1.2*var(--u));border-radius:9cqw;background:#DDE0EE;white-space:nowrap}.gwt .r .hot em{background:#0000F8;color:#fff}
.gwt .g .ms{background:#FAFAFF;background-image:repeating-linear-gradient(transparent 0 calc(2.6*var(--u)),#C9CEFF calc(2.6*var(--u)) calc(2.6*var(--u) + 1px));font-size:calc(var(--f)*1.3);line-height:2;border-radius:2px;bottom:auto;height:70%}
.gwt .e .ms{background:#FAFAFF;border-left:calc(.7*var(--u)) solid #F95523;border-radius:3px;bottom:auto;height:60%}
.gwt .n .td,.gwt .f .td,.gwt .c .td,.gwt .g .td,.gwt .e .td{background:#ECEBF3;display:flex;flex-direction:column;justify-content:space-between}.gwt .n .td{background:#0000F8;color:#fff}.gwt .c .td.hot{background:#F95523}.gwt .td big{font-size:calc(var(--f)*2.5);line-height:.9;letter-spacing:-.07em}.gwt .msg big{font-size:calc(var(--f)*1.05);line-height:1.2;letter-spacing:-.03em;background:#0000F8;color:#fff;padding:calc(1.1*var(--u)) calc(1.2*var(--u));border-radius:calc(1.4*var(--u)) calc(1.4*var(--u)) 2px calc(1.4*var(--u))}
.gwt .bars{display:flex;align-items:flex-end;gap:7%;height:66%}.gwt .bars i{flex:1;border-radius:calc(.5*var(--u)) calc(.5*var(--u)) 0 0;background:#0000F8;height:var(--b);transform:scaleY(0);transform-origin:50% 100%;transition:transform .8s cubic-bezier(.22,1,.36,1)}.gwt .bars i:nth-child(4){background:#F95523}.gwt [data-tidy=true] .bars i{transform:none;transition-delay:calc(.75s + var(--j)*70ms)}
.gwt .sw{display:inline-flex;position:relative;margin-top:22px;padding:4px;border-radius:99px;background:rgba(250,250,255,.14)}.gwt .sw button{position:relative;height:44px;padding:0 20px;border:0;border-radius:99px;background:none;color:#FAFAFF;cursor:pointer;transition:background .35s,color .35s}.gwt .sw button[aria-pressed=true]{background:#FAFAFF;color:#000}.gwt .sw button:focus-visible{outline:2px solid #FAFAFF;outline-offset:3px}
@container(max-width:560px){.gwt .win b{top:4.4cqw}.gwt .win i{top:5cqw}.gwt .bx{height:128cqw;--f:3.5cqw;--u:2cqw}.gwt .pc{left:calc(var(--sl)*1cqw);top:calc(var(--st)*1cqw);width:calc(var(--sw)*1cqw);height:calc(var(--sh)*1cqw);transform:translate3d(calc((var(--sx) - var(--sl))*1cqw),calc((var(--sy) - var(--st))*1cqw),0) rotate(calc(var(--sr)*1deg))}.gwt .pc[data-s=false]{display:none}}
@media(prefers-reduced-motion:reduce){.gwt *{transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 780
 */
export default function GW_TidyUp({ before = "Before", after = "After", style }) {
    const box = React.useRef(null), [tidy, setTidy] = React.useState(() => typeof window === "undefined" || still()), used = React.useRef(false)
    React.useEffect(() => {
        if (still()) { setTidy(true); return }
        setTidy(false)
        const el = box.current; let t = 0
        const eye = new IntersectionObserver((a) => { const on = a[a.length - 1].isIntersecting; clearTimeout(t); if (on && !used.current) t = setTimeout(() => !used.current && setTidy(true), 1500) }, { threshold: 0.55 })
        const move = (e) => { if (e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)) }
        eye.observe(el); el.addEventListener("pointermove", move); return () => { clearTimeout(t); eye.disconnect(); el.removeEventListener("pointermove", move) }
    }, [])
    const pick = (v) => { used.current = true; setTidy(v) }
    return (
        <div className="gwt" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="bx" ref={box} data-tidy={tidy} role="img" aria-label="An example: loose notes, messages and spreadsheet rows become one screen that shows the day’s jobs, payments and messages.">
                <div className="win"><b>Today</b><i /></div>
                {P.map((p, i) => { const s = p.s || [0, 0, 0, 0], q = p.q || [0, 0, 0]; return (
                    <div key={i} className={"pc " + p.k} data-s={!!p.s} style={{ "--k": i, "--z": [-26, 34, -18, 22, -30, 40, -14, 28, -36, 20][i], "--l": p.w[0], "--t": p.w[1], "--w": p.w[2], "--h": p.w[3], "--mx": p.m[0], "--my": p.m[1], "--r": p.m[2], "--sl": s[0], "--st": s[1], "--sw": s[2], "--sh": s[3], "--sx": q[0], "--sy": q[1], "--sr": q[2] }}>
                        <div className="fc ms">{p.k === "r" ? p.a.map((c, j) => <span key={j}>{c}</span>) : <span>{p.a}</span>}</div>
                        <div className={"fc td" + (p.on || p.hot ? " hot" : "") + (p.msg ? " msg" : "")}>{p.k === "r" ? <><span>{p.t[0]}</span><span>{p.t[1]}</span><em>{p.t[2]}</em></> : p.k === "g" ? <><span>{p.t}</span><div className="bars">{[52, 82, 64, 100, 38].map((b, j) => <i key={j} style={{ "--b": b + "%", "--j": j }} />)}</div></> : <><span>{p.t}</span><big>{p.v}</big>{p.x ? <span>{p.x}</span> : null}</>}</div>
                    </div>) })}
            </div>
            <div className="sw" role="group" aria-label="Show before or after"><button type="button" aria-pressed={!tidy} onClick={() => pick(false)}>{before}</button><button type="button" aria-pressed={tidy} onClick={() => pick(true)}>{after}</button></div>
        </div>
    )
}
addPropertyControls(GW_TidyUp, { before: { type: ControlType.String, title: "Before", defaultValue: "Before" }, after: { type: ControlType.String, title: "After", defaultValue: "After" } })
