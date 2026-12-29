// @ts-nocheck
/* GenWright Studio - Lost (404)
   The zero rolls away from its number. Drag it back into the gap, or pick a page. Width Fill, height Auto. */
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
const LINKS = [{ text: "Home", link: "/" }, { text: "Projects", link: "/projects" }, { text: "Systems", link: "/systems" }, { text: "Contact", link: "/contact" }]
const CSS = `${presets({ h3: ".gwn .h", b3: ".gwn .x", h4: ".gwn .ln a", b4: ".gwn .nt" })}
.gwn{position:relative;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;gap:30px;padding:110px 60px 54px;color:#000;background:#FAFAFF;overflow:hidden;container-type:inline-size}.gwn,.gwn *{box-sizing:border-box}.gwn h1,.gwn p{margin:0}
.gwn .st{position:relative;flex:1;min-height:calc(var(--d)*1.12);--d:min(33cqw,50vh);touch-action:pan-y}
.gwn .dg{position:absolute;left:0;right:0;bottom:0;height:var(--d);display:flex;justify-content:center;gap:calc(var(--d)*.07);user-select:none;-webkit-user-select:none}.gwn .dg svg{height:100%;width:auto;display:block;overflow:visible;will-change:transform}
.gwn .gap{flex:none;width:var(--d);height:var(--d);border-radius:50%;border:2px dashed rgba(0,0,248,.45);opacity:0;transition:opacity .4s,transform .5s cubic-bezier(.3,1.6,.4,1)}.gwn [data-out=true] .gap{opacity:1}.gwn [data-near=true] .gap{transform:scale(1.05);border-style:solid;border-color:#0000F8}
.gwn .fl{position:absolute;left:-60px;right:-60px;bottom:-2px;height:2px;background:#000}
.gwn .o{position:absolute;left:0;bottom:0;width:var(--d);height:var(--d);border-radius:50%;border:calc(var(--d)*.215) solid #F95523;cursor:grab;touch-action:none;will-change:transform;background:none;padding:0}.gwn .o::after{content:"";position:absolute;left:50%;top:calc(var(--d)*-.145);width:calc(var(--d)*.075);height:calc(var(--d)*.075);margin-left:calc(var(--d)*-.0375);border-radius:50%;background:#000}.gwn .o:active{cursor:grabbing}.gwn .o:focus-visible{outline:3px solid #0000F8;outline-offset:4px}
.gwn .bt{display:grid;grid-template-columns:7fr 5fr;gap:60px;align-items:end;max-width:1620px;width:100%;margin:0 auto}.gwn .x{margin-top:16px;max-width:27em;color:rgba(0,0,0,.72);text-wrap:pretty}.gwn .sw{animation:gwnS .6s cubic-bezier(.22,1,.36,1)}@keyframes gwnS{from{opacity:0;transform:translateY(16px)}}
.gwn .nt{margin-top:18px;border:0;background:none;padding:0;color:#0000F8;cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.gwn .ln{display:grid;grid-template-columns:1fr 1fr;column-gap:24px}.gwn .ln a{position:relative;display:flex;justify-content:space-between;align-items:center;padding:18px 0 14px;border-top:1px solid rgba(0,0,0,.2);color:inherit;text-decoration:none;transition:padding .5s cubic-bezier(.22,1,.36,1),color .3s}.gwn .ln a::before{content:"";position:absolute;inset:0;z-index:-1;background:#0000F8;transform:scaleY(0);transform-origin:0 100%;transition:transform .45s cubic-bezier(.22,1,.36,1)}.gwn .ln{isolation:isolate}.gwn .ln a:hover,.gwn .ln a:focus-visible{padding-left:16px;padding-right:16px;color:#fff}.gwn .ln a:hover::before,.gwn .ln a:focus-visible::before{transform:none}.gwn a:focus-visible,.gwn .nt:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
@media(max-width:1199.98px){.gwn{padding:110px 40px 44px}.gwn .fl{left:-40px;right:-40px}.gwn .bt{gap:36px}.gwn .ln{grid-template-columns:1fr}.gwn .ln a{padding:14px 0 11px}}
@media(max-width:809.98px){.gwn{padding:90px 20px 30px;gap:34px}.gwn .st{--d:min(33cqw,30vh)}.gwn .fl{left:-20px;right:-20px}.gwn .bt{display:flex;flex-direction:column;align-items:stretch;gap:26px}.gwn .ln{grid-template-columns:1fr 1fr;column-gap:16px}}
@media(min-width:810px) and (max-height:760px){.gwn{padding-top:90px;padding-bottom:34px}.gwn .st{--d:min(33cqw,42vh)}}
@media(prefers-reduced-motion:reduce){.gwn *{animation:none!important;transition:none!important}}`
const Four = () => <svg viewBox="0 0 86 100" aria-hidden="true"><path fill="#000" fillRule="evenodd" d="M50 0H72V63H86V80H72V100H51V80H0V62ZM51 28 21 63H51Z" /></svg>
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function GW_Lost({ title = "This page has gone missing.", text = "The link may be old, or the page may have moved. The zero ran off too. Put it back if you like, or pick a page.", foundTitle = "Found it. Well, the zero.", foundText = "The page itself is still missing. One of these should get you where you were going.", button = "Put the zero back", links = LINKS, style }) {
    const st = React.useRef(null), ball = React.useRef(null), gap = React.useRef(null), api = React.useRef({}), [out, setOut] = React.useState(false), [near, setNear] = React.useState(false), [found, setFound] = React.useState(false)
    React.useEffect(() => {
        const el = st.current, b = ball.current; let D = 1, W = 1, H = 1, hx = 0, x = 0, y = 0, a = 0, vx = 0, vy = 0, raf = 0, last = 0, hold = null, mode = "home", t0 = 0, isNear = false, alive = true
        const calm = still(), paint = () => { b.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${a.toFixed(2)}deg)` }
        const fit = () => { const r = el.getBoundingClientRect(), g = gap.current.getBoundingClientRect(), old = hx; D = b.offsetWidth; W = r.width; H = r.height; const pad = parseFloat(getComputedStyle(el.parentNode).paddingLeft) || 0; hx = gap.current.offsetLeft + gap.current.parentNode.offsetLeft; if (mode === "home") { x = hx; y = 0 } else x = Math.min(W + pad - D, Math.max(-pad, x + (hx - old) * 0)); fit.pad = pad; paint() }
        const seen = (v) => { if (v !== isNear) { isNear = v; setNear(v) } }
        const home = () => { mode = "back"; seen(false); kick() }
        const done = () => { mode = "home"; x = hx; y = 0; vx = vy = 0; a = 0; paint(); setOut(false); setFound(true); if (!calm) [...el.querySelectorAll(".dg svg")].forEach((s, i) => s.animate([{ transform: "none" }, { transform: `translateY(-14%) rotate(${i ? 7 : -7}deg)`, offset: 0.35 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,1.3,.4,1)" })) }
        const go = () => { if (calm || mode !== "home" || !alive) return; mode = "free"; setOut(true); vx = W * 0.42; vy = -Math.sqrt(2 * 2600 * Math.min(D * 0.75, H - D * 0.4)); kick() }
        const step = (now) => {
            raf = 0; const dt = Math.min(0.03, (now - (last || now - 16)) / 1000); last = now; let busy = true
            const L = -fit.pad, R = W + fit.pad - D
            if (mode === "back") { x += (hx - x) * Math.min(1, dt * 11); y += (0 - y) * Math.min(1, dt * 11); a += (Math.round(a / 360) * 360 - a) * Math.min(1, dt * 11); if (Math.abs(hx - x) + Math.abs(y) < 1.2) { done(); busy = false } }
            else if (mode === "free" && !hold) {
                const ox = x; vy += 2600 * dt; x += vx * dt; y += vy * dt
                if (y >= 0) { y = 0; vy = Math.abs(vy) > 130 ? -vy * 0.42 : 0; vx *= 1 - dt * 0.55 }
                if (x < L) { x = L; vx = Math.abs(vx) * 0.6 } if (x > R) { x = R; vx = -Math.abs(vx) * 0.6 }
                a += ((x - ox) / (D / 2)) * 57.3; if (y === 0 && vy === 0 && Math.abs(vx) < 150 && Math.abs(x - hx) < D * 0.95) vx += (x < hx ? -1 : 1) * 1700 * dt; if (y === 0 && vy === 0 && Math.abs(vx) < 7) { vx = 0; busy = false }
            } else if (mode === "home") busy = false
            paint(); if (busy && alive) raf = requestAnimationFrame(step); else last = 0
        }
        const kick = () => { if (!raf && alive) raf = requestAnimationFrame(step) }
        const down = (e) => { if (calm || e.button) return; e.preventDefault(); if (mode === "home") { setOut(true); setFound(false) } mode = "free"; hold = { x: e.clientX - x, y: e.clientY - y, px: e.clientX, py: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; vx = vy = 0; b.setPointerCapture(e.pointerId); kick() }
        const move = (e) => { if (!hold) return; const now = performance.now(), d = Math.max(1, now - hold.t), ox = x; vx = vx * 0.5 + ((e.clientX - hold.px) / d) * 500; vy = vy * 0.5 + ((e.clientY - hold.py) / d) * 500; hold.px = e.clientX; hold.py = e.clientY; hold.t = now; x = e.clientX - hold.x; y = Math.min(0, e.clientY - hold.y); a += ((x - ox) / (D / 2)) * 57.3; seen(Math.hypot(x - hx, y) < D * 0.55); paint() }
        const up = () => { if (!hold) return; const tap = Math.hypot(hold.px - hold.sx, hold.py - hold.sy) < 5; hold = null; if (Math.hypot(x - hx, y) < D * 0.55 && !tap) home(); else { if (tap) { vy = -900; vx = (x > W / 2 ? -1 : 1) * 260 } kick() } }
        api.current = { home: () => { if (mode !== "home" || out) home() } }
        fit(); const size = new ResizeObserver(fit); size.observe(el); if (!calm) t0 = setTimeout(go, 1100)
        b.addEventListener("pointerdown", down); b.addEventListener("pointermove", move); b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up)
        return () => { alive = false; clearTimeout(t0); cancelAnimationFrame(raf); size.disconnect(); b.removeEventListener("pointerdown", down); b.removeEventListener("pointermove", move); b.removeEventListener("pointerup", up); b.removeEventListener("pointercancel", up) }
    }, [])
    return (
        <div className="gwn" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="st" ref={st} data-out={out} data-near={near}><div className="dg"><Four /><span className="gap" ref={gap} /><Four /></div><div className="fl" /><button type="button" className="o" ref={ball} aria-label={button} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); api.current.home() } }} /></div>
            <div className="bt"><div className="sw" key={found ? "f" : "l"}><h1 className="h">{found ? foundTitle : title}</h1><p className="x" aria-live="polite">{found ? foundText : text}</p>{out && !found ? <button type="button" className="nt" onClick={() => api.current.home()}>{button}</button> : null}</div>
                <nav className="ln" aria-label="Pages to try">{(links || []).map((l, i) => <a key={i} href={l.link}><span>{l.text}</span><svg width="18" height="18" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M1 13 13 1M4 1h9v9" /></svg></a>)}</nav></div>
        </div>
    )
}
addPropertyControls(GW_Lost, {
    title: { type: ControlType.String, title: "Headline", displayTextArea: true, defaultValue: "This page has gone missing." }, text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "The link may be old, or the page may have moved. The zero ran off too. Put it back if you like, or pick a page." },
    foundTitle: { type: ControlType.String, title: "When found", displayTextArea: true, defaultValue: "Found it. Well, the zero." }, foundText: { type: ControlType.String, title: "Found text", displayTextArea: true, defaultValue: "The page itself is still missing. One of these should get you where you were going." }, button: { type: ControlType.String, title: "Button", defaultValue: "Put the zero back" },
    links: { type: ControlType.Array, title: "Pages", defaultValue: LINKS, control: { type: ControlType.Object, controls: { text: { type: ControlType.String }, link: { type: ControlType.String } } } },
})
