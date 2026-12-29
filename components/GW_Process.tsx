// @ts-nocheck
/* GenWright Studio - Process
   One small website that grows through five steps: questions, plan, design, build, live. Stage: the picture stays while the steps scroll past. Stack: big colour cards that pile up. Row: all five side by side, still, on one screen. Width Fill, height Auto. */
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
const STEPS = [
    { title: "Understand", lead: "First, we understand what is going on.", text: "We start with your business, your customers and the problem you want to solve. We look at what’s working, what’s getting in the way and what a useful result would look like." },
    { title: "Define", lead: "Then, we work out what you actually need.", text: "Together, we agree on the priorities, scope and deliverables. You’ll know what we’re building, why it matters and what the project involves." },
    { title: "Design", lead: "Now we give it a clear form.", text: "We turn the direction into something you can see and review. Your feedback helps shape the work before it moves into production." },
    { title: "Build", lead: "Then, we make it work.", text: "We develop the approved work, check how it functions and prepare it for real use." },
    { title: "Launch & improve", lead: "We test it, launch it, and improve it as needed.", text: "We help you put the finished work into use and understand how to manage it. If you need continued support, we can plan the next improvements together." },
]
const CARDS = [["#0000F8", "#FFFFFF"], ["#DDE0EE", "#000000"], ["#F95523", "#000000"], ["#000000", "#FFFFFF"], ["#0000F8", "#FFFFFF"]]
/* The same 16 pieces in every step: left, top, width, height on a 100 x 70 stage, look, words, turn */
const pack = (f) => (b) => [f[0] + (b[0] - 10) * f[2], f[1] + (b[1] - 5) * f[3], b[2] * f[2], b[3] * f[3], ...b.slice(4)]
const page = (k) => [
    [14, 17, 38, 6.5, k ? "ink" : "sk"], [14, 25.5, 27, 6.5, k ? "ink" : "sk"], [14, 36, 17, 6.5, "or sm", "Book a call"], [57, 17, 29, 25.5, k ? "pic" : "sk x"],
    [14, 47.5, 22, 14, k ? "lav" : "sk x"], null, [14, 9, 9, 3, k ? "blue" : "sk"], [62, 9.4, 24, 2.2, k ? "gr" : "sk"], [39, 47.5, 22, 14, k ? "blue" : "sk x"], [64, 47.5, 22, 14, k ? "lav" : "sk x"], null, null, [10, 5, 80, 60, "win"], null, null, null,
]
const mix = (list, more) => list.map((b, i) => more[i] || b)
const fit = pack([40, 10, 0.7, 0.84])
const ART = [
    [[7, 8, 40, 14, "blue", "Who is it for?", -5], [52, 5, 41, 14, "win", "What gets in the way?", 4], [13, 29, 46, 14, "or", "What should it do for you?", 3], [62, 27, 32, 14, "win", "What works now?", -4], [21, 50, 47, 14, "win", "How will we know it worked?", -3], [72, 49, 22, 14, "ink", "Why now?", 7]],
    [[37, 6, 26, 11, "blue", "Home"], [5, 30, 20, 10, "win", "Services"], [28.3, 30, 20, 10, "win", "Work"], [51.6, 30, 20, 10, "win", "About"], [75, 30, 20, 10, "or", "Contact"], [5, 50, 90, 13, "ink", "Agreed first: the pages, the price and the dates"], [49.8, 17, 0.5, 6.5, "ln"], [14.8, 23.3, 70.4, 0.6, "ln"], [14.8, 23.3, 0.5, 6.7, "ln"], [38, 23.3, 0.5, 6.7, "ln"], [61.4, 23.3, 0.5, 6.7, "ln"], [84.8, 23.3, 0.5, 6.7, "ln"]],
    mix(page(0), { 5: [40, 31.5, 34, 9, "ink tip", "Can this be bigger?", 0] }),
    mix(page(1).map((b) => b && fit(b)), { 13: [4, 5, 37, 55, "code"], 5: [10, 55, 50, 9, "ink tip", "Works on phone, tablet, desktop", 0] }),
    mix(page(1), { 5: [73, 1.5, 21, 8, "or tip", "It’s live", 0], 14: [53, 38, 41, 28, "win up", "Enquiries"] }),
]
const CODE = [[0, 34, 1], [1, 52, 0], [2, 40, 2], [2, 58, 0], [3, 30, 1], [2, 22, 0], [1, 46, 2], [2, 60, 0], [2, 36, 1], [1, 20, 0], [0, 28, 0]]
function Art({ step, from }) {
    const [s, set] = React.useState(from == null ? step : from), el = React.useRef(null)
    React.useEffect(() => {
        if (from == null || still()) { set(step); return }
        const eye = new IntersectionObserver((a) => { if (a[a.length - 1].isIntersecting) { set(step); eye.disconnect() } }, { threshold: 0.6 })
        eye.observe(el.current); return () => eye.disconnect()
    }, [step, from])
    const A = ART[s], old = React.useRef([])
    return (
        <div className="art" ref={el} data-s={s} aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => { const b = A[i], g = b || old.current[i] || [50, 35, 0, 0, "win"]; if (b) old.current[i] = b
                return <div key={i} className={"bk " + g[4]} style={{ "--i": i, left: g[0] + "%", top: g[1] / 0.7 + "%", width: g[2] + "%", height: g[3] / 0.7 + "%", opacity: b ? 1 : 0, transform: `rotate(${g[6] || 0}deg) scale(${b ? 1 : 0.6})`, zIndex: i === 12 ? 0 : i === 13 ? 3 : i === 5 || i === 14 ? 4 : i === 2 ? 2 : 1 }}>
                    {b && b[5] ? <span key={s}>{b[5]}</span> : null}
                    {i === 13 ? CODE.map((c, j) => <i key={j} style={{ "--j": j, marginLeft: c[0] * 7 + "%", width: c[1] + "%", background: ["#8D92B8", "#7C86FF", "#F95523"][c[2]] }} />) : null}
                    {i === 14 ? <svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M2 36 C18 34 24 28 36 29 S56 20 66 17 S84 9 98 3" /></svg> : null}
                </div> })}
        </div>
    )
}
const CSS = `${presets({ h1: ".gwp .big", h2: ".gwp .ti", h4: ".gwp .hd", h5: ".gwp .le", b4: ".gwp .tx" })}
.gwp{position:relative;color:#000}.gwp *{box-sizing:border-box}.gwp h3,.gwp p{margin:0}
.gwp .art{position:relative;width:100%;aspect-ratio:10/7;border-radius:14px;overflow:hidden;container-type:inline-size;background:#ECEBF3 radial-gradient(rgba(0,0,248,.2) 1px,transparent 1.4px) 50% 50%/22px 22px}
.gwp .bk{position:absolute;border-radius:1.4cqw;font-family:${HEAD};font-size:3.1cqw;line-height:1.05;letter-spacing:-.04em;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 1.6cqw;transition:left .9s cubic-bezier(.65,0,.15,1),top .9s cubic-bezier(.65,0,.15,1),width .9s cubic-bezier(.65,0,.15,1),height .9s cubic-bezier(.65,0,.15,1),transform .9s cubic-bezier(.3,1.3,.4,1),opacity .4s,background-color .5s .3s,color .3s,border-color .4s;transition-delay:calc(var(--i)*24ms);border:0 solid transparent}
.gwp .bk span{animation:gwpT .45s .45s both}@keyframes gwpT{from{opacity:0}}
.gwp .blue{background-color:#0000F8;color:#fff}.gwp .or{background-color:#F95523;color:#000}.gwp .ink{background-color:#000;color:#fff}.gwp .lav{background-color:#C9CEFF}.gwp .gr{background-color:#C4C6D6}.gwp .win{background-color:#FAFAFF;color:#000;box-shadow:0 .8cqw 3cqw rgba(0,0,60,.1)}.gwp .ln{background-color:#0000F8;border-radius:0;padding:0}
.gwp .sk{background-color:rgba(0,0,248,.08);border:1.5px solid #0000F8;border-radius:.7cqw}.gwp .x{background-image:linear-gradient(to top right,transparent calc(50% - .75px),rgba(0,0,248,.45) calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px)),linear-gradient(to bottom right,transparent calc(50% - .75px),rgba(0,0,248,.45) calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px))}
.gwp .pic{background:radial-gradient(circle at 74% 28%,#F95523 0 17%,transparent 17.6%),linear-gradient(160deg,#0000F8 0 58%,#00009C 58.4%)}.gwp .sm{font-size:2.2cqw}.gwp .tip{font-size:2.7cqw;box-shadow:0 1cqw 3cqw rgba(0,0,60,.22)}.gwp [data-s="2"] .tip{border-radius:2.4cqw 2.4cqw 2.4cqw 0}
.gwp .code{background-color:#0B0B24;flex-direction:column;align-items:flex-start;justify-content:center;gap:2.1cqw;padding:0 3cqw;box-shadow:0 1.4cqw 4cqw rgba(0,0,60,.28)}.gwp .code i{display:block;height:1.1cqw;border-radius:1cqw;transform:scaleX(0);transform-origin:0 0}.gwp [data-s="3"] .code i{transform:none;transition:transform .5s calc(.6s + var(--j)*75ms) cubic-bezier(.22,1,.36,1)}
.gwp .up{align-items:flex-start;justify-content:flex-start;padding:2.2cqw 2.6cqw}.gwp .up svg{position:absolute;left:6%;right:6%;bottom:12%;width:88%;height:56%;overflow:visible}.gwp .up path{fill:none;stroke:#0000F8;stroke-width:3;vector-effect:non-scaling-stroke;stroke-linecap:round}.gwp .up svg{clip-path:inset(-20% 100% -20% -5%)}.gwp [data-s="4"] .up svg{clip-path:inset(-20% -5% -20% -5%);transition:clip-path 1.5s .75s cubic-bezier(.4,0,.2,1)}
.gwp.stage{display:grid;grid-template-columns:5fr 7fr;gap:80px;align-items:start}.gwp .hold{position:sticky;top:max(100px,calc(50vh - 270px))}.gwp .bar{display:flex;gap:6px;margin-top:18px}.gwp .bar i{flex:1;height:3px;border-radius:3px;background:rgba(0,0,0,.14);overflow:hidden}.gwp .bar i::after{content:"";display:block;height:100%;background:#0000F8;transform:scaleX(0);transform-origin:0 0;transition:transform .7s cubic-bezier(.65,0,.2,1)}.gwp .bar i[data-on=true]::after{transform:none}
.gwp .st{min-height:78vh;display:flex;flex-direction:column;justify-content:center;transition:opacity .5s}.gwp .st:first-child{min-height:540px}.gwp .st:last-child{min-height:540px}.gwp .st[data-on=false]{opacity:.22}.gwp .st .le{margin-top:26px}.gwp .st .tx{margin-top:12px;max-width:28em;color:rgba(0,0,0,.62)}.gwp .st .art{display:none}
.gwp .cd{position:sticky;top:calc(92px + var(--n)*14px);margin-bottom:24px;border-radius:18px;background:var(--t);color:var(--k);display:grid;grid-template-columns:1fr 1.12fr;gap:50px;padding:34px 34px 34px 40px;min-height:min(600px,76vh);transform-origin:50% 0;transform:scale(calc(1 - var(--q,0)*.05));overflow:hidden}.gwp .cd>div:first-child{display:flex;flex-direction:column;justify-content:space-between;gap:40px;padding:6px 0 4px}.gwp .cd .art{align-self:center;background-color:#FAFAFF}.gwp .cd .win{background-color:#fff}.gwp .cd .tx{margin-top:12px;max-width:30em;opacity:.8}.gwp .big{overflow-wrap:anywhere}
.gwp.row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:20px}.gwp.row .rs{display:grid;grid-template-rows:subgrid;grid-row:span 4;row-gap:0;border-top:1px solid rgba(0,0,0,.2);padding-top:20px}.gwp.row .rs>div:last-child{display:contents}.gwp.row .tip{display:none}.gwp.row .art{border-radius:10px;background-size:14px 14px}.gwp.row .bk>span{display:none}.gwp.row .bk{transition-duration:1.1s}.gwp.row .hd{margin-top:24px}.gwp.row .le{margin-top:12px;line-height:1.15}.gwp.row .tx{margin-top:10px;color:rgba(0,0,0,.62);text-wrap:pretty}
@media(max-width:1199.98px){.gwp.row{display:block}.gwp.row .rs{display:grid;grid-template-rows:auto;grid-row:auto;grid-template-columns:200px minmax(0,1fr);gap:0 30px;padding:22px 0;align-items:center}.gwp.row .rs>div:last-child{display:block}.gwp.row .hd{margin-top:0}.gwp.row .le{margin-top:10px}}
@media(max-width:809.98px){.gwp.row .rs{grid-template-columns:104px minmax(0,1fr);gap:0 18px;padding:18px 0;align-items:start}}
@media(max-width:1199.98px){.gwp.stage{gap:44px}.gwp .hold{top:calc(50vh - 180px)}.gwp .st:first-child,.gwp .st:last-child{min-height:440px}.gwp .cd{gap:30px;padding:26px;min-height:440px}}
@media(max-width:809.98px){.gwp.stage{display:block}.gwp .hold{display:none}.gwp .st,.gwp .st:first-child,.gwp .st:last-child{min-height:0;display:block;padding-bottom:58px}.gwp .st:last-child{padding-bottom:0}.gwp .st[data-on=false]{opacity:1}.gwp .st .art{display:block;margin-bottom:22px}.gwp .st .le{margin-top:14px}.gwp .bk{font-size:3.5cqw}.gwp .sm{font-size:2.6cqw}.gwp .tip{font-size:3cqw}
.gwp .cd{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:24px;padding:14px 14px 24px;min-height:500px;top:calc(76px + var(--n)*10px)}.gwp .cd>div:first-child{padding:0 6px;gap:18px}}
@media(prefers-reduced-motion:reduce){.gwp *{transition:none!important;animation:none!important}.gwp .code i{transform:none}.gwp .up svg{clip-path:none}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Process({ layout = "stage", steps = STEPS, style }) {
    const root = React.useRef(null), [now, setNow] = React.useState(0), list = (steps && steps.length ? steps : STEPS).slice(0, 5)
    React.useEffect(() => {
        const el = root.current; if (!el || onCanvas() || layout === "row") return
        let raf = 0
        const read = () => {
            raf = 0; const mid = innerHeight * 0.5
            if (layout === "stage") { const a = [...el.querySelectorAll(".st")]; let k = 0; a.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) k = i }); setNow(k) }
            else { const a = [...el.querySelectorAll(".cd")]; a.forEach((c, i) => { const nx = a[i + 1]; if (!nx) return; const r = c.getBoundingClientRect(), t = nx.getBoundingClientRect().top; c.style.setProperty("--q", Math.min(1, Math.max(0, 1 - (t - r.top) / Math.max(1, c.offsetHeight))).toFixed(3)) }) }
        }
        const on = () => { if (!raf) raf = requestAnimationFrame(read) }
        read(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on) }
    }, [layout, list.length])
    if (layout === "row")
        return <div className="gwp row" ref={root} style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />{list.map((s, i) => <section key={i} className="rs"><Art step={i} from={i ? i - 1 : null} /><div><h3 className="hd">{s.title}</h3><p className="le">{s.lead}</p><p className="tx">{s.text}</p></div></section>)}</div>
    if (layout === "stack")
        return <div className="gwp" ref={root} style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />{list.map((s, i) => <section key={i} className="cd" style={{ "--n": i, "--t": CARDS[i][0], "--k": CARDS[i][1], ...(onCanvas() ? { position: "relative", top: 0 } : {}) }}><div><h3 className="big">{s.title}</h3><div><p className="le">{s.lead}</p><p className="tx">{s.text}</p></div></div><Art step={i} from={Math.max(0, i - 1)} /></section>)}</div>
    return (
        <div className="gwp stage" ref={root} style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div>{list.map((s, i) => <section key={i} className="st" data-on={onCanvas() || i === now}><Art step={i} from={Math.max(0, i - 1)} /><h3 className="ti">{s.title}</h3><p className="le">{s.lead}</p><p className="tx">{s.text}</p></section>)}</div>
            <div className="hold"><Art step={onCanvas() ? 2 : now} /><div className="bar">{list.map((_, i) => <i key={i} data-on={i <= (onCanvas() ? 2 : now)} />)}</div></div>
        </div>
    )
}
addPropertyControls(GW_Process, {
    layout: { type: ControlType.Enum, title: "Layout", options: ["stage", "stack", "row"], optionTitles: ["Stage", "Stack", "Row"], defaultValue: "stage" },
    steps: { type: ControlType.Array, title: "Steps", maxCount: 5, defaultValue: STEPS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, lead: { type: ControlType.String, displayTextArea: true }, text: { type: ControlType.String, displayTextArea: true } } } },
})
