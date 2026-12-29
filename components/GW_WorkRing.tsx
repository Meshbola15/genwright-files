// @ts-nocheck
/* GenWright Studio - Work ring
   Projects on a wheel. Drag, swipe or use the arrows to turn it; the one in front plays its film. Every picture keeps its own shape, so nothing is cut off. Make it full width, height Auto. */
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
const CSS = `${presets({ h4: ".gwr .nm", b4: ".gwr .li,.gwr .kd" })}
.gwr{position:relative;color:#000;container-type:inline-size;overflow:hidden}.gwr *{box-sizing:border-box}
.gwr .sc{--w:48cqw;--h:30cqw;position:relative;height:calc(var(--h) + 5cqw);perspective:120cqw;perspective-origin:50% 50%;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}.gwr .sc:active{cursor:grabbing}
.gwr .c{position:absolute;left:50%;top:50%;--k:min(var(--w),calc(var(--h)*var(--r)));width:var(--k);height:calc(var(--k)/var(--r));margin:calc(var(--k)/var(--r)*-.5) 0 0 calc(var(--k)*-.5);border-radius:1cqw;overflow:hidden;background:var(--t);will-change:transform;backface-visibility:hidden;transition:width .5s cubic-bezier(.22,1,.36,1),height .5s cubic-bezier(.22,1,.36,1),margin .5s cubic-bezier(.22,1,.36,1)}
.gwr .c>*{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}.gwr .c video{opacity:0;transition:opacity .4s .15s;background:var(--t)}.gwr .c video[data-go=true]{opacity:1}
.gwr .cp{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:30px;padding:0 60px;max-width:1740px;margin:0 auto;min-height:92px}.gwr .cp a{color:inherit;text-decoration:none}.gwr .mid{text-align:center;max-width:34em}.gwr .mid a,.gwr .mid span{display:block}.gwr .mid .li{margin-top:9px;color:rgba(0,0,0,.62);text-wrap:balance}.gwr .mid>div{animation:gwrU .5s cubic-bezier(.22,1,.36,1)}@keyframes gwrU{from{opacity:0;transform:translateY(12px)}}
.gwr .kd{justify-self:start;color:rgba(0,0,0,.55)}.gwr .ar{justify-self:end;display:flex;gap:8px}.gwr .ar button{width:52px;height:52px;border-radius:50%;border:1px solid #000;background:none;color:#000;display:grid;place-items:center;cursor:pointer;--f:#000;--h:#fff}.gwr .ar button{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwr .ar button::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwr .ar button:hover::before,.gwr .ar button:focus-visible::before{transform:none}.gwr .ar button:hover,.gwr .ar button:focus-visible{color:var(--h)}.gwr button:focus-visible,.gwr a:focus-visible,.gwr .sc:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
@container(max-width:809px){.gwr .sc{--w:calc(100cqw - 40px);--h:62cqw;height:calc(var(--h) + 24px)}.gwr .c{border-radius:12px}.gwr .cp{display:flex;flex-direction:column;gap:18px;padding:0 20px;min-height:200px}.gwr .kd{display:none}}
@media(min-width:810px) and (max-width:1199.98px){.gwr .cp{padding:0 40px}}
@media(prefers-reduced-motion:reduce){.gwr *{animation:none!important;transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function GW_WorkRing({ projects = [], turn = 4.5, style }) {
    const list = projects || [], n = list.length, sc = React.useRef(null), api = React.useRef({}), [top, setTop] = React.useState(0), [play, setPlay] = React.useState(-1), [shape, setShape] = React.useState({}), [first, setFirst] = React.useState(false), [films, setFilms] = React.useState(false), p = list[top] || {}
    // The front picture loads first, then the others, then the films. Slow connections keep the pictures.
    React.useEffect(() => { const t = setTimeout(() => setFirst(true), 4000); return () => clearTimeout(t) }, [])
    React.useEffect(() => {
        const c = navigator.connection || {}; if (!first || c.saveData || /2g|3g/.test(c.effectiveType || "")) return
        let t = 0; const go = () => { t = setTimeout(() => setFilms(true), 900) }
        if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true })
        return () => { clearTimeout(t); removeEventListener("load", go) }
    }, [first])
    React.useEffect(() => {
        const el = sc.current; if (!el || !n) return
        const cards = [...el.children], calm = still()
        let pos = 0, goal = 0, vel = 0, raf = 0, last = 0, idle = 0, hold = null, on = false, hot = false, front = 0, mx = 0, tilt = 0, born = calm ? 1 : 0, alive = true
        const wrap = (d) => ((((d + n / 2) % n) + n) % n) - n / 2
        const paint = () => {
            const W = el.clientWidth, small = W < 810, open = 1 - Math.pow(1 - born, 3)
            // Where a picture sits when it is in front, next in line, or waiting out of sight
            const SPOT = small ? [[0, 1, 0, 1], [0.62, 0.72, 0, 0], [0.8, 0.5, 0, 0]] : [[0, 1, 0, 1], [0.365, 0.44, 24, 1], [0.56, 0.3, 40, 0]]
            cards.forEach((c, i) => {
                const d = wrap(i - pos), far = Math.abs(d), side = d < 0 ? -1 : 1
                if (far >= 2) { c.style.visibility = "hidden"; return }
                const k = Math.floor(far), u = far - k, A = SPOT[k], B = SPOT[k + 1], m = (n) => A[n] + (B[n] - A[n]) * u
                c.style.visibility = "visible"; c.style.zIndex = 50 - Math.round(far * 10); c.style.opacity = (m(3) * open).toFixed(3)
                c.style.transform = `translate3d(${(side * m(0) * W * (0.4 + 0.6 * open)).toFixed(1)}px,${((1 - open) * 110).toFixed(1)}px,0) rotateY(${(-side * m(2) + tilt * (1 - Math.min(1, far)) * 7).toFixed(2)}deg) scale(${m(1).toFixed(4)})`
            })
            const f = ((Math.round(pos) % n) + n) % n; if (f !== front) { front = f; setTop(f); setPlay(-1) }
        }
        const step = (now) => {
            raf = 0; const dt = Math.min(0.04, (now - (last || now - 16)) / 1000); last = now
            born = Math.min(1, born + dt / 1.3); tilt += (mx - tilt) * Math.min(1, dt * 5)
            if (!hold) { vel += ((goal - pos) * 70 - vel * 15) * dt; pos += vel * dt; idle += dt; if (idle > turn && !hot && !document.hidden) { goal = Math.round(goal) + 1; idle = 0 } if (Math.abs(goal - pos) < 0.02 && Math.abs(vel) < 0.05) setPlay(front) }
            paint(); if (on && alive) raf = requestAnimationFrame(step)
        }
        const kick = () => { if (!raf && alive) raf = requestAnimationFrame(step) }
        const go = (k) => { goal = Math.round(goal) + k; idle = -3; if (calm) { pos = goal; paint(); setPlay(-1) } else kick() }
        api.current = { go }
        const down = (e) => { if (e.button) return; hold = { x: e.clientX, from: pos, px: e.clientX, t: performance.now(), v: 0, card: e.target.closest(".c") }; el.setPointerCapture(e.pointerId); setPlay(-1) }
        const move = (e) => { const r = el.getBoundingClientRect(); if (e.pointerType === "mouse") mx = ((e.clientX - r.left) / r.width - 0.5) * -2; if (!hold) return; const w = el.clientWidth * (el.clientWidth < 810 ? 0.62 : 0.37), now = performance.now(); hold.v = hold.v * 0.6 + (-(e.clientX - hold.px) / w / Math.max(1, now - hold.t)) * 400; hold.px = e.clientX; hold.t = now; pos = hold.from - (e.clientX - hold.x) / w; goal = pos; if (calm) paint() }
        const up = (e) => { if (!hold) return; const h = hold; hold = null; if (Math.abs(e.clientX - h.x) < 6) { goal = Math.round(h.from); const i = cards.indexOf(h.card); if (i >= 0) { const d = Math.round(wrap(i - goal)); if (!d) { const u = list[i].link; if (u) /^https?:/.test(u) ? open(u, "_blank", "noopener") : (location.href = u) } else go(d) } return } vel = h.v; goal = Math.round(pos + Math.max(-2, Math.min(2, h.v * 0.22))); idle = -3; if (calm) { pos = goal; paint() } }
        const key = (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1) } }
        const eye = new IntersectionObserver((a) => { on = a[a.length - 1].isIntersecting; last = 0; if (on && !calm) kick() }, { threshold: 0.15 }), size = new ResizeObserver(paint)
        const enter = (e) => (hot = e.pointerType === "mouse"), leave = () => { hot = false; mx = 0 }
        paint(); eye.observe(el); size.observe(el)
        el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("keydown", key); el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave)
        return () => { alive = false; cancelAnimationFrame(raf); eye.disconnect(); size.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("keydown", key); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave) }
    }, [n, turn])
    // Measured once per picture. Measuring on every redraw could loop until React shut the section down
    const known = React.useRef({})
    const measure = (i, e) => { if (!i && e && e.complete && e.naturalWidth && !first) setTimeout(() => setFirst(true), 0); const z = e && e.naturalWidth ? e.naturalWidth / e.naturalHeight : 0; if (z && !known.current[i]) { known.current[i] = z; setShape((o) => ({ ...o, [i]: z })) } }
    const Arrow = ({ flip }) => <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" style={flip ? { transform: "scaleX(-1)" } : undefined}><path d="M1 9h15M10 3l6 6-6 6" /></svg>
    return (
        <div className="gwr" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="sc" ref={sc} tabIndex={0} role="group" aria-label="Selected projects. Use the left and right arrow keys to turn the wheel.">{list.map((q, i) => <div key={i} className="c" style={{ "--t": q.tint || "#DDE0EE", "--r": (play === i && shape["f" + i]) || shape[i] || 1.6 }}><img fetchpriority={i ? "low" : "high"} srcSet={i && !first ? undefined : /framerusercontent/.test(src(q.image)) ? [1024, 2048].map((w) => at(src(q.image), w) + " " + w + "w").join(", ") : undefined} sizes="(max-width: 809px) 62vw, 48vw" src={i && !first ? undefined : at(src(q.image), 1024)} alt={q.name} draggable={false} loading={i ? "lazy" : "eager"} ref={(e) => measure(i, e)} onLoad={(e) => { measure(i, e.currentTarget); if (!i) setFirst(true) }} />{play === i && films && src(q.film) ? <video src={src(q.film)} muted loop playsInline autoPlay onLoadedMetadata={(e) => { const v = e.currentTarget, z = v.videoWidth / v.videoHeight; if (z) setShape((o) => (o["f" + i] === z ? o : { ...o, ["f" + i]: z })) }} onPlaying={(e) => (e.currentTarget.dataset.go = "true")} /> : null}</div>)}</div>
            <div className="cp"><span className="kd">{p.kind}</span><div className="mid"><div key={top}><a className="nm" href={p.link || undefined} {...(/^https?:/.test(p.link || "") ? { target: "_blank", rel: "noopener" } : {})}>{p.name}</a><span className="li">{p.line}</span></div></div><div className="ar"><button type="button" aria-label="Previous project" onClick={() => api.current.go(-1)}><Arrow flip /></button><button type="button" aria-label="Next project" onClick={() => api.current.go(1)}><Arrow /></button></div></div>
        </div>
    )
}
addPropertyControls(GW_WorkRing, {
    projects: { type: ControlType.Array, title: "Projects", control: { type: ControlType.Object, controls: { name: { type: ControlType.String }, kind: { type: ControlType.String }, line: { type: ControlType.String, displayTextArea: true }, link: { type: ControlType.String, title: "Page" }, image: { type: ControlType.ResponsiveImage }, film: { type: ControlType.String, title: "Film address" }, tint: { type: ControlType.Color } } } },
    turn: { type: ControlType.Number, title: "Turn every", min: 2, max: 20, step: 0.5, unit: "s", defaultValue: 4.5 },
})
