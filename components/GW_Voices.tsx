// @ts-nocheck
/* GenWright Studio - Voices
   Client quotes in two layouts. Cards: a deck you can drag, throw or pick from by name. Big words: one line at full size, the colour spreads out from the person you pick. Width Fill, height Auto. */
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
const PEOPLE = [
    { name: "Kado Huang", role: "Founder, Brighter Brokers", mark: "someone we can genuinely rely on", quote: "We’ve been working with Meshack for almost a year across multiple websites and landing pages. The quality is consistently strong, turnaround is fast, and communication is easy. He’s become someone we can genuinely rely on and has made the web development side of our agency much easier.", tint: "#0000F8", ink: "#FFFFFF" },
    { name: "Chris Tan", role: "Co-Founder, Tarino", mark: "always finds a way to make things work", quote: "Meshack’s been a huge help to Tarino. From building our website to creating ad graphics and other promotional assets, he’s become someone I can throw all sorts of creative work at and know it’ll get handled properly. He’s quick, reliable, easy to work with, and always finds a way to make things work. Definitely someone I’m happy to keep working with.", tint: "#F95523", ink: "#000000" },
    { name: "Remo Behdasht", role: "Executive Director, OPTINT", mark: "consistently delivers high quality work", quote: "I had a great experience working with Him on two websites. He is skilled, reliable, easy to work with, and consistently delivers high quality work. I would confidently recommend him to anyone looking for a dependable developer.", tint: "#000000", ink: "#FFFFFF" },
    { name: "Tomaas", role: "CEO, xARTelligence", mark: "reliable, responsive, patient", quote: "Meshack did a great job on my Framer website. He’s reliable, responsive, patient, and committed to finding solutions and getting things done properly. I was happy enough with his work to recommend him for a client project as well, which he handled just as well. I’d definitely recommend working with him.", tint: "#DDE0EE", ink: "#000000" },
    { name: "Gordon Silvera", role: "CEO, Thedatastrategist", mark: "exceeded my expectations", quote: "I gave Meshack a vague request and his results exceeded my expectations! Highly recommended.", tint: "#0000F8", ink: "#FFFFFF" },
]
const CSS = `${presets({ h1: ".gwv .huge", h4: ".gwv .card blockquote", h5: ".gwv .nm", b3: ".gwv .full", b4: ".gwv .rl,.gwv .hint" })}
.gwv{position:relative;color:#000}.gwv *{box-sizing:border-box}.gwv blockquote,.gwv p{margin:0}.gwv button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;text-align:left}
.gwv button:focus-visible,.gwv .card:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
.gwv .ph{flex:none;border-radius:50%;object-fit:cover;object-position:50% 20%;background:#DDE0EE;display:block}.gwv .nm{display:block}.gwv .rl{display:block;margin-top:5px;opacity:.65}
.gwv.deck{display:grid;grid-template-columns:minmax(260px,4fr) 9fr;gap:70px;align-items:center}
.gwv .who{display:flex;flex-direction:column;border-top:1px solid rgba(0,0,0,.16)}.gwv .who button{position:relative;display:flex;align-items:center;gap:16px;padding:15px 0;border-bottom:1px solid rgba(0,0,0,.16);transition:padding .5s cubic-bezier(.22,1,.36,1)}
.gwv .who .ph{width:48px;height:48px;filter:grayscale(1);opacity:.75;transition:filter .4s,opacity .4s,transform .5s cubic-bezier(.22,1,.36,1)}.gwv .who button::before{content:"";position:absolute;left:0;top:-1px;bottom:-1px;width:100%;background:#0000F8;height:1px;top:auto;transform:scaleX(0);transform-origin:0 0;transition:transform .7s cubic-bezier(.22,1,.36,1)}
.gwv .who button[aria-pressed=true]{padding-left:14px}.gwv .who button[aria-pressed=true]::before{transform:none}.gwv .who button:hover .ph,.gwv .who button[aria-pressed=true] .ph{filter:none;opacity:1}.gwv .who button[aria-pressed=true] .ph{transform:scale(1.12)}
.gwv .hint{margin-top:18px;opacity:.55}
.gwv .pile{position:relative;height:480px;margin-right:86px}
.gwv .card{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:26px;padding:38px 40px 34px;border-radius:16px;background:var(--t);color:var(--i);will-change:transform;user-select:none;-webkit-user-select:none;touch-action:pan-y;cursor:grab;overflow:hidden}.gwv .card:active{cursor:grabbing}
.gwv .card::after{content:"";position:absolute;inset:0;background:#FAFAFF;opacity:var(--dim,0);pointer-events:none;transition:opacity .4s}
.gwv mark{color:inherit;background:linear-gradient(var(--mk) 0 0) 0 92%/0 100% no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone;border-radius:4px;transition:background-size .2s}.gwv .card[data-top=true] mark{background-size:100% 100%;transition:background-size 1s .35s cubic-bezier(.65,0,.2,1)}
.gwv .by{display:flex;align-items:center;gap:16px}.gwv .by .ph{width:58px;height:58px}.gwv .nx{margin-left:auto!important;flex:none;display:grid!important;place-items:center;width:56px;height:56px;border-radius:50%!important;border:1px solid currentColor!important;--f:var(--i);--h:var(--t)}.gwv .nx{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwv .nx::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwv .nx:hover::before,.gwv .nx:focus-visible::before{transform:none}.gwv .nx:hover,.gwv .nx:focus-visible{color:var(--h)!important;border-color:var(--i)!important}
.gwv.words{overflow:hidden;border-radius:16px;min-height:620px;background:var(--was,#0000F8);isolation:isolate}
.gwv .lay{position:absolute;inset:0;z-index:-1}.gwv.words[data-run=true] .lay{animation:gwvIn .95s cubic-bezier(.65,0,.2,1) both}@keyframes gwvIn{from{clip-path:circle(0 at var(--ox) var(--oy))}to{clip-path:circle(170% at var(--ox) var(--oy))}}
.gwv .in{display:flex;flex-direction:column;justify-content:space-between;gap:60px;min-height:620px;padding:44px 50px 46px;color:var(--i);transition:color .4s .15s}
.gwv .pick{display:flex;gap:12px}.gwv .pick button{position:relative;width:64px;height:64px;border-radius:50%;padding:5px}.gwv .pick .ph{width:54px;height:54px}.gwv .pick svg{position:absolute;inset:0;width:64px;height:64px;transform:rotate(-90deg)}.gwv .pick circle{fill:none;stroke:var(--i);stroke-width:2;stroke-dasharray:100;stroke-dashoffset:100}.gwv .pick button[aria-pressed=true] circle{stroke-dashoffset:calc(100 - var(--p,1)*100)}.gwv .pick button:focus-visible{outline-color:currentColor}
.gwv .huge{max-width:13em;text-wrap:balance}.gwv .huge span{display:inline-block;white-space:pre}.gwv.words[data-run=true] .huge span{animation:gwvW .8s calc(.25s + var(--k)*55ms) cubic-bezier(.22,1,.36,1) both}@keyframes gwvW{from{opacity:0;transform:translateY(.7em) rotate(7deg)}to{opacity:1;transform:none}}
.gwv .foot{display:grid;grid-template-columns:minmax(200px,4fr) 9fr;gap:40px;align-items:end}.gwv .foot .full{max-width:760px;opacity:.92;min-height:6.5em;display:flex;align-items:flex-end}.gwv.words[data-run=true] .foot>*{animation:gwvF .6s .5s both}@keyframes gwvF{from{opacity:0}}
@media(max-width:1439.98px){.gwv.deck{gap:50px}.gwv .pile{height:470px;margin-right:70px}}
@media(max-width:1199.98px){.gwv.deck{gap:36px;grid-template-columns:minmax(210px,4fr) 8fr}.gwv .pile{height:430px;margin-right:46px}.gwv .card{padding:28px 28px 26px}.gwv .in{padding:32px 34px 34px;min-height:560px}.gwv.words{min-height:560px}}
@media(max-width:809.98px){.gwv.deck{display:flex;flex-direction:column;align-items:stretch;gap:44px}.gwv .pile{order:-1;height:470px;margin:0}.gwv .card{padding:24px 22px 22px}.gwv .nx{width:48px;height:48px}.gwv .by .ph{width:50px;height:50px}.gwv .who{flex-direction:row;justify-content:space-between;border:0}.gwv .who button,.gwv .who button[aria-pressed=true]{padding:0;border:0}.gwv .who button::before,.gwv .who .ph+span{display:none}.gwv .who .ph{width:54px;height:54px}.gwv .hint{margin-top:16px}
.gwv.words,.gwv .in{min-height:640px}.gwv .in{padding:24px 20px 26px;gap:36px}.gwv .pick{gap:4px;justify-content:space-between}.gwv .pick button{width:58px;height:58px;padding:5px}.gwv .pick .ph{width:48px;height:48px}.gwv .pick svg{width:58px;height:58px}.gwv .foot{display:flex;flex-direction:column-reverse;align-items:stretch;gap:24px}.gwv .foot .full{min-height:15.6em;align-items:flex-start}}
@media(prefers-reduced-motion:reduce){.gwv *{animation:none!important;transition:none!important}}`
const Quote = ({ p }) => { const q = p.quote || "", i = p.mark ? q.indexOf(p.mark) : -1; return i < 0 ? q : <>{q.slice(0, i)}<mark>{p.mark}</mark>{q.slice(i + p.mark.length)}</> }
const Face = ({ p }) => (src(p.photo) ? <img className="ph" src={at(src(p.photo), 512)} alt="" draggable={false} loading="lazy" /> : <span className="ph" />)

function Deck({ list, hint, quiet, style }) {
    const pile = React.useRef(null), api = React.useRef({}), [top, setTop] = React.useState(0), n = list.length
    React.useEffect(() => {
        const box = pile.current, els = [...box.children]
        let order = list.map((_, i) => i), raf = 0, last = 0, hold = null, live = true
        const small = () => box.clientWidth < 560
        const slot = (d) => { const k = Math.min(d, 3); if (quiet) return small() ? { x: 0, y: -k * 12, r: 0, s: 1 - k * 0.045 } : { x: k * 36, y: 0, r: 0, s: 1 - k * 0.045 }; return small() ? { x: 0, y: -k * 13, r: [0, 2.2, -1.8, 1][k], s: 1 - k * 0.045 } : { x: k * 27, y: k * 5 - 4, r: [-1.1, 1.9, 4.6, 7.2][k], s: 1 - k * 0.035 } }
        const C = els.map((_, i) => ({ ...slot(i), vx: 0, vy: 0, vr: 0, vs: 0, out: 0, to: "" }))
        const deal = () => order.forEach((c, d) => { els[c].style.zIndex = n - d; els[c].dataset.top = d === 0; els[c].style.setProperty("--dim", d ? 0.05 * d : 0); els[c].inert = d > 0; els[c].setAttribute("aria-hidden", d > 0) })
        const paint = () => C.forEach((c, i) => { els[i].style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0) rotate(${c.r.toFixed(3)}deg) scale(${c.s.toFixed(4)})` })
        const lead = (i) => { deal(); setTop(i) }
        const step = (now) => {
            raf = 0; const dt = Math.min(0.032, (now - (last || now - 16)) / 1000), W = box.clientWidth; last = now; let busy = false
            order.slice().forEach((i) => {
                const c = C[i], d = order.indexOf(i)
                if (c.wait > 0) { c.wait -= dt; busy = true; return }
                if (hold && hold.i === i) { busy = true; return }
                let g = slot(d)
                if (c.out) { g = { x: c.out * W * 1.12, y: -30, r: c.out * 16, s: 1 }; if (Math.abs(c.x) > W * 0.74) { order = order.filter((k) => k !== i); c.to === "top" ? order.unshift(i) : order.push(i); c.out = 0; lead(order[0]); g = slot(order.indexOf(i)) } }
                const K = c.out ? 95 : 130, D = c.out ? 13 : 15
                for (const [a, v] of [["x", "vx"], ["y", "vy"], ["r", "vr"], ["s", "vs"]]) { c[v] += ((g[a] - c[a]) * K - c[v] * D) * dt; c[a] += c[v] * dt }
                if (c.out || Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.vr) > 0.4 || Math.abs(g.x - c.x) + Math.abs(g.y - c.y) > 0.3) busy = true
            })
            paint(); if (busy && live) raf = requestAnimationFrame(step); else last = 0
        }
        const kick = () => { if (!raf && live) raf = requestAnimationFrame(step) }
        const calm = still()
        const jump = () => { C.forEach((c, i) => Object.assign(c, slot(order.indexOf(i)))); lead(order[0]); paint() }
        const next = (dir = 1, v = 0) => { const i = order[0], c = C[i]; if (c.out) return; if (calm) { order.push(order.shift()); jump(); return } c.out = dir; c.to = "end"; c.vx += v; kick() }
        const pull = (i) => { if (order[0] === i || C[i].out) return; if (calm) { order = [i, ...order.filter((k) => k !== i)]; jump(); return } C[i].out = 1; C[i].to = "top"; kick() }
        api.current = { next, pull }
        const down = (e) => { if (calm || e.button || e.target.closest("button")) return; const i = els.indexOf(e.target.closest(".card")); if (i !== order[0] || C[i].out) return; const r = box.getBoundingClientRect(); hold = { i, sx: e.clientX, sy: e.clientY, x: C[i].x, y: C[i].y, lean: e.clientY - r.top < r.height / 2 ? 1 : -1, vx: 0, px: e.clientX, t: performance.now() }; els[i].setPointerCapture(e.pointerId); kick() }
        const move = (e) => { if (!hold) return; const c = C[hold.i], dx = e.clientX - hold.sx, now = performance.now(); hold.vx = hold.vx * 0.6 + ((e.clientX - hold.px) / Math.max(1, now - hold.t)) * 400; hold.px = e.clientX; hold.t = now; c.x = hold.x + dx; c.y = hold.y + (e.clientY - hold.sy) * (e.pointerType === "mouse" ? 1 : 0.25); c.r = (quiet ? 0 : -1) + dx * (quiet ? 0.018 : 0.035) * hold.lean; c.s = 1.01 }
        const up = () => { if (!hold) return; const h = hold, c = C[h.i], dx = c.x - h.x; hold = null; c.vx = h.vx; if (Math.abs(dx) > box.clientWidth * 0.2 || (Math.abs(h.vx) > 420 && Math.abs(dx) > 24)) next(Math.sign(dx) || 1, 0); else if (Math.abs(dx) < 5) next(1); kick() }
        box.addEventListener("pointerdown", down); box.addEventListener("pointermove", move); box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up)
        deal(); paint()
        const eye = new IntersectionObserver((a) => { if (!a[a.length - 1].isIntersecting) return; eye.disconnect(); order.forEach((i, d) => { C[i].wait = (n - d) * 0.09 }); kick() }, { threshold: 0.25 })
        if (!calm && !quiet && box.getBoundingClientRect().top > innerHeight * 0.75) { C.forEach((c, i) => { c.y = innerHeight * 0.7; c.x = (i - 2) * 90; c.r = (i - 2) * 14 }); paint(); eye.observe(box) }
        const size = new ResizeObserver(() => (calm ? jump() : kick())); size.observe(box)
        return () => { live = false; cancelAnimationFrame(raf); eye.disconnect(); size.disconnect(); box.removeEventListener("pointerdown", down); box.removeEventListener("pointermove", move); box.removeEventListener("pointerup", up); box.removeEventListener("pointercancel", up) }
    }, [n, quiet])
    return (
        <div className="gwv deck" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div><div className="who">{list.map((p, i) => <button key={i} type="button" aria-pressed={i === top} aria-label={`Read what ${p.name} said`} onClick={() => api.current.pull(i)}><Face p={p} /><span><span className="nm">{p.name}</span><span className="rl">{p.role}</span></span></button>)}</div>{hint ? <p className="hint">{hint}</p> : null}</div>
            <div className="pile" ref={pile}>{list.map((p, i) => <article key={i} className="card" data-top={i === 0} style={{ "--t": p.tint, "--i": p.ink, "--mk": /^(#fff|rgb\(25)/i.test(p.ink || "") ? "rgba(255,255,255,.26)" : "rgba(255,255,255,.5)", zIndex: n - i }}><blockquote><Quote p={p} /></blockquote><div className="by"><Face p={p} /><span><span className="nm">{p.name}</span><span className="rl">{p.role}</span></span><button className="nx" type="button" aria-label="Next quote" onClick={() => api.current.next(1)}><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 9h15M10 3l6 6-6 6" /></svg></button></div></article>)}</div>
        </div>
    )
}

function Words({ list, every, style }) {
    const root = React.useRef(null), [{ i, was, o }, go] = React.useState({ i: 0, was: null, o: ["0px", "0px"] }), [run, setRun] = React.useState(false), p = list[i] || list[0], n = list.length, hot = React.useRef(false)
    const pick = (k, by) => { const r = root.current.getBoundingClientRect(), b = root.current.querySelectorAll(".pick button")[k].getBoundingClientRect(); setRun(!still()); go((s) => (s.i === k ? s : { i: k, was: list[s.i].tint, o: [b.left + b.width / 2 - r.left + "px", b.top + b.height / 2 - r.top + "px"] })) }
    React.useEffect(() => {
        if (still()) return
        let raf = 0, t = 0, last = 0, on = false
        const el = root.current, step = (now) => { const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; if (!hot.current) t += dt; el.style.setProperty("--p", Math.min(1, t / every)); if (t >= every) { pick((i + 1) % n); return } if (on) raf = requestAnimationFrame(step) }
        const eye = new IntersectionObserver((a) => { on = a[a.length - 1].isIntersecting; last = 0; cancelAnimationFrame(raf); if (on) { setRun(true); raf = requestAnimationFrame(step) } }, { threshold: 0.35 })
        eye.observe(el); return () => { cancelAnimationFrame(raf); eye.disconnect() }
    }, [i, n, every])
    const line = p.mark || p.quote, words = ("“" + line + "”").split(" ")
    return (
        <div ref={root} className="gwv words" data-run={run} style={{ ...style, width: "100%", "--was": was || p.tint, "--i": p.ink, "--ox": o[0], "--oy": o[1] }} onPointerEnter={(e) => (hot.current = e.pointerType === "mouse")} onPointerLeave={() => (hot.current = false)}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="lay" key={"l" + i} style={{ background: p.tint }} />
            <div className="in">
                <div className="pick">{list.map((q, k) => <button key={k} type="button" aria-pressed={k === i} aria-label={`Read what ${q.name} said`} onClick={() => pick(k)}><Face p={q} /><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" pathLength="100" /></svg></button>)}</div>
                <p className="huge" key={"h" + i}>{words.map((w, k) => <React.Fragment key={k}><span style={{ "--k": k }}>{w}</span>{" "}</React.Fragment>)}</p>
                <div className="foot" key={"f" + i}><div><span className="nm">{p.name}</span><span className="rl">{p.role}</span></div><blockquote className="full"><span>{p.quote}</span></blockquote></div>
            </div>
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Voices({ layout = "cards", people = PEOPLE, hint = "Drag the card, or pick a name.", every = 8, quiet = true, style }) {
    const list = people && people.length ? people : PEOPLE
    return layout === "words" ? <Words list={list} every={every} style={style} /> : <Deck list={list} hint={hint} quiet={quiet} style={style} />
}
addPropertyControls(GW_Voices, {
    layout: { type: ControlType.Enum, title: "Layout", options: ["cards", "words"], optionTitles: ["Cards", "Big words"], defaultValue: "cards" },
    people: { type: ControlType.Array, title: "People", defaultValue: PEOPLE, control: { type: ControlType.Object, controls: { name: { type: ControlType.String }, role: { type: ControlType.String }, photo: { type: ControlType.ResponsiveImage }, quote: { type: ControlType.String, displayTextArea: true }, mark: { type: ControlType.String, title: "Key words", displayTextArea: true, description: "Copy these exactly from the quote." }, tint: { type: ControlType.Color, title: "Card" }, ink: { type: ControlType.Color, title: "Text" } } } },
    hint: { type: ControlType.String, title: "Hint", defaultValue: "Drag the card, or pick a name.", hidden: (p) => p.layout === "words" },
    quiet: { type: ControlType.Boolean, title: "Tidy stack", description: "Off: the cards lie tilted and fly in.", defaultValue: true, hidden: (p) => p.layout === "words" },
    every: { type: ControlType.Number, title: "Change every", min: 4, max: 20, unit: "s", defaultValue: 8, hidden: (p) => p.layout !== "words" },
})
