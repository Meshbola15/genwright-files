// @ts-nocheck
/* GenWright Studio - Footer
   The name drops in letter by letter and stands on the bottom edge. Letters move out of the way of the pointer and can be thrown. It stays fixed behind the page and shows itself as the page scrolls away. Width Fill, height Auto. */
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
const COLS = [{ title: "Studio", links: [{ text: "Projects", link: "/projects" }, { text: "Systems", link: "/systems" }, { text: "Services", link: "/#services" }, { text: "About", link: "/about" }, { text: "Contact", link: "/contact" }] }, { title: "Elsewhere", links: [{ text: "LinkedIn", link: "https://www.linkedin.com/company/genwright" }] }, { title: "Legal", links: [{ text: "Terms of service", link: "/terms-and-conditions" }, { text: "Privacy policy", link: "/privacy-policy" }, { text: "Refund policy", link: "/refund-policy" }] }]
const CSS = `${presets({ h1: ".gwf .h", b3: ".gwf .x", h5: ".gwf .ln a", b4: ".gwf .ln small,.gwf .bt" })}
.gwf{position:relative;background:var(--bg);color:var(--ink);clip-path:inset(0)}.gwf .fx{position:relative;overflow:hidden;background:var(--bg);container-type:inline-size;display:flex;flex-direction:column;justify-content:space-between}.gwf[data-reveal=true] .fx{min-height:100vh;min-height:100lvh}.gwf[data-pin=true] .fx{position:fixed;left:0;right:0;top:0;width:100%}.gwf *{box-sizing:border-box}.gwf h2,.gwf p{margin:0}.gwf a{color:inherit;text-decoration:none}
.gwf .in{position:relative;z-index:2;width:100%;max-width:1740px;margin:0 auto;padding:110px 60px 0;display:grid;grid-template-columns:7fr 5fr;gap:80px}.gwf .h{max-width:8.6em}.gwf .x{margin-top:26px;max-width:26em}
.gwf .bs{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}.gwf .b{display:inline-flex;align-items:center;gap:14px;height:56px;padding:0 26px;border-radius:99px;border:1px solid var(--ink);font:400 17px/1 ${HEAD};letter-spacing:-.02em;--f:var(--ink);--h:var(--bg)}.gwf .b:first-child{background:var(--ink);color:var(--bg);--f:#FAFAFF;--h:#000}.gwf .b{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwf .b::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwf .b:hover::before,.gwf .b:focus-visible::before{transform:none}.gwf .b:hover,.gwf .b:focus-visible{color:var(--h)}
.gwf .ln{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;align-content:start;gap:40px 30px;padding-top:10px}.gwf .ln small{display:block;margin-bottom:20px;opacity:.65}.gwf .ln a{display:block;width:max-content;max-width:100%;padding:6px 0;position:relative}.gwf .ln a::after{content:"";position:absolute;left:0;right:0;bottom:3px;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:100% 0;transition:transform .5s cubic-bezier(.22,1,.36,1)}.gwf .ln a:hover::after{transform:none;transform-origin:0 0}
.gwf a:focus-visible,.gwf button:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.gwf .bt{position:relative;z-index:2;width:100%;max-width:1740px;margin:auto auto 0;padding-top:50px!important;padding:0 60px;display:flex;justify-content:space-between;align-items:center;gap:20px}.gwf .bt button{font:inherit;color:inherit;background:none;border:0;padding:10px 0;flex:none;white-space:nowrap;cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.gwf .wd{position:relative;flex:none;height:calc(var(--fs)*1.05);margin-top:20px;user-select:none;-webkit-user-select:none;font-family:"Helvetica Neue Medium","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif;font-weight:500;font-size:var(--fs);line-height:1;letter-spacing:0;white-space:nowrap;touch-action:pan-y}
.gwf .wd span{position:absolute;left:0;top:-.03em;display:block;will-change:transform;cursor:grab;transform-origin:50% 72%}.gwf .wd span:active{cursor:grabbing}
@media(max-width:1199.98px){.gwf .in{padding:90px 40px 0;gap:50px}.gwf .bt{padding:0 40px}.gwf .ln{grid-template-columns:auto auto}}
@media(max-width:809.98px){.gwf .in{display:flex;flex-direction:column;padding:92px 20px 0;gap:40px}.gwf .bt{padding:0 20px;padding-top:34px!important;align-items:flex-end}.gwf .ln{grid-template-columns:1fr 1fr;gap:26px 20px}.gwf .ln>div:first-child{grid-row:span 2}.gwf .ln small{margin-bottom:8px}.gwf .b{height:50px;padding:0 20px;font-size:15px;gap:10px}.gwf .bs{gap:8px;margin-top:26px}.gwf .x{margin-top:18px}}
@media(prefers-reduced-motion:reduce){.gwf *,.gwf *::after{transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function GW_Footer({ title = "What does your business need next?", text = "", button = "Start a project", link = "/contact", second = "Book a 15-min intro", secondLink = "https://cal.com/genwright/15min-intro-call", columns = COLS, word = "GenWright", legal = "© 2026 GENWRIGHT LTD. Registered in England and Wales, company number 17324553.", background = "#F95523", color = "#000000", fixed = true, style }) {
    const wd = React.useRef(null), root = React.useRef(null), fx = React.useRef(null), letters = [...(word || "")]
    // Held at the top of the screen while the page slides off it. A footer taller than the screen then scrolls on as normal.
    React.useEffect(() => {
        const r = root.current, b = fx.current; if (!fixed || onCanvas()) return
        for (let e = r.parentElement; e && e !== document.body; e = e.parentElement) { const m = getComputedStyle(e); if (m.transform !== "none" || m.filter !== "none" || m.perspective !== "none" || /transform|filter/.test(m.willChange) || /paint|layout|strict|content/.test(m.contain)) return }
        r.dataset.reveal = "true"
        const pin = () => { const q = r.getBoundingClientRect(), v = String(q.top > 0 && q.top < innerHeight * 1.6 && q.bottom > innerHeight + 1); if (r.dataset.pin !== v) r.dataset.pin = v }, size = () => { r.style.height = b.offsetHeight + "px"; pin() }
        size(); const o = new ResizeObserver(size); o.observe(b); addEventListener("scroll", pin, { passive: true }); addEventListener("resize", size)
        return () => { o.disconnect(); removeEventListener("scroll", pin); removeEventListener("resize", size); delete r.dataset.reveal; delete r.dataset.pin; r.style.height = "" }
    }, [fixed])
    React.useEffect(() => {
        const el = wd.current; if (!el) return
        const sp = [...el.children], calm = still(); let L = [], W = 0, raf = 0, last = 0, on = false, alive = true, fell = calm, hold = null, mx = -9999, my = -9999, fs = 100
        const pair = (a, b) => ({ Ge: -0.055, en: -0.05, nW: -0.055, Wr: -0.1, ri: -0.045, ig: -0.045, gh: -0.045, ht: -0.055 })[a + b] ?? -0.05
        const fit = () => {
            W = el.clientWidth; if (!W) return
            el.style.setProperty("--fs", "200px"); const w = sp.map((s) => s.offsetWidth / 200), sum = w.reduce((a, b, i) => a + b + (i ? pair(letters[i - 1], letters[i]) : 0), 0), pad = W < 810 ? 10 : W * 0.028; fs = (W - pad * 2) / sum
            el.style.setProperty("--fs", fs.toFixed(2) + "px"); let x = pad - fs * 0.02
            sp.forEach((s, i) => { if (i) x += pair(letters[i - 1], letters[i]) * fs; const o = L[i] || { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, wait: calm ? 0 : i * 0.075 + (i % 3) * 0.05 }; o.home = x; o.w = w[i] * fs; if (!L[i] && !calm) { o.y = -(el.offsetTop + fs * 1.3); o.r = (i % 2 ? 1 : -1) * (14 + i * 3) } L[i] = o; x += w[i] * fs }); paint()
        }
        const paint = () => L.forEach((o, i) => { sp[i].style.visibility = fell && !(o.wait > 0) ? "visible" : "hidden"; sp[i].style.transform = `translate3d(${(o.home + o.x).toFixed(1)}px,${o.y.toFixed(1)}px,0) rotate(${o.r.toFixed(2)}deg)` })
        const step = (now) => {
            raf = 0; const dt = Math.min(0.03, (now - (last || now - 16)) / 1000); last = now; let busy = false
            if (!fell) { const w = el.getBoundingClientRect(), t = root.current.getBoundingClientRect().top; fell = Math.min(innerHeight, w.bottom) - Math.max(t, w.top) > w.height * 0.3 }
            L.forEach((o, i) => {
                if (!fell) { busy = true; return }
                if (o.wait > 0) { o.wait -= dt; busy = true; return }
                if (hold && hold.i === i) { busy = true; return }
                if (!o.land) { o.vy += 5200 * dt; o.y += o.vy * dt; o.r *= 1 - Math.min(1, dt * 4.5); if (o.y >= 0) { o.y = 0; if (o.vy > 420) { o.vy *= -0.32; o.vr = (i % 2 ? 1 : -1) * 60 } else { o.land = true; o.vy = 0 } } busy = true; return }
                let tx = 0, ty = 0, tr = 0; const cx = o.home + o.w / 2, dx = cx - mx, dy = fs * 0.42 - my, R = fs * 0.62, d = Math.hypot(dx, dy)
                if (d < R) { const k = 1 - d / R; ty = -k * fs * 0.24; tx = Math.sign(dx || 1) * k * fs * 0.05; tr = (dx / R) * k * 16 }
                o.vx += ((tx - o.x) * 150 - o.vx * 13) * dt; o.vy += ((ty - o.y) * 150 - o.vy * 11) * dt; o.vr += ((tr - o.r) * 130 - o.vr * 9) * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt
                if (Math.abs(o.vx) + Math.abs(o.vy) + Math.abs(o.vr) > 0.5 || Math.abs(tx - o.x) + Math.abs(ty - o.y) > 0.4) busy = true
            })
            paint(); if (busy && on && alive) raf = requestAnimationFrame(step); else last = 0
        }
        const kick = () => { if (!raf && on && alive && !calm) raf = requestAnimationFrame(step) }
        const move = (e) => { const r = el.getBoundingClientRect(); if (e.pointerType === "mouse" || hold) { mx = e.clientX - r.left; my = e.clientY - r.top } if (hold) { const o = L[hold.i], now = performance.now(), d = Math.max(1, now - hold.t); o.vx = o.vx * 0.5 + ((e.clientX - hold.px) / d) * 500; o.vy = o.vy * 0.5 + ((e.clientY - hold.py) / d) * 500; hold.px = e.clientX; hold.py = e.clientY; hold.t = now; o.x = hold.x + e.clientX - hold.sx; o.y = hold.y + e.clientY - hold.sy; o.r = Math.max(-30, Math.min(30, o.vx * 0.02)) } kick() }
        const down = (e) => { const i = sp.indexOf(e.target); if (i < 0 || calm || e.pointerType !== "mouse") return; const o = L[i]; o.land = true; o.wait = 0; hold = { i, sx: e.clientX, sy: e.clientY, px: e.clientX, py: e.clientY, x: o.x, y: o.y, t: performance.now() }; el.setPointerCapture(e.pointerId); kick() }
        const up = () => { hold = null; kick() }, out = () => { if (!hold) mx = my = -9999; kick() }
        const tap = (e) => { if (e.pointerType === "mouse" || calm) return; const i = sp.indexOf(e.target); if (i >= 0 && L[i].land) { L[i].vy = -fs * 9; L[i].vr = (i % 2 ? 1 : -1) * 260; kick() } }
        const eye = new IntersectionObserver((a) => { const x = a[a.length - 1]; on = x.isIntersecting; last = 0; kick() })
        const size = new ResizeObserver(fit); fit(); document.fonts && document.fonts.ready.then(() => alive && fit()); size.observe(el); eye.observe(root.current)
        el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("pointerleave", out); el.addEventListener("pointerup", tap)
        return () => { alive = false; cancelAnimationFrame(raf); eye.disconnect(); size.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("pointerleave", out); el.removeEventListener("pointerup", tap) }
    }, [word])
    const ext = (u) => (/^https?:/.test(u || "") ? { target: "_blank", rel: "noopener" } : {})
    const arrow = <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 13 13 1M4 1h9v9" /></svg>
    return (
        <div className="gwf" ref={root} style={{ ...style, width: "100%", "--bg": background, "--ink": color }}><style dangerouslySetInnerHTML={{ __html: CSS }} /><div className="fx" ref={fx}>
            <div className="in"><div><h2 className="h">{title}</h2>{text ? <p className="x">{text}</p> : null}<div className="bs"><a className="b" href={link} {...ext(link)}>{button}{arrow}</a>{second ? <a className="b" href={secondLink} {...ext(secondLink)}>{second}{arrow}</a> : null}</div></div>
                <nav className="ln" aria-label="Footer">{(columns || []).map((c, i) => <div key={i}><small>{c.title}</small>{((c.links && c.links.length ? c.links : (COLS.find((d) => d.title === c.title) || {}).links) || []).map((l, k) => <a key={k} href={l.link} {...ext(l.link)}>{l.text}</a>)}</div>)}</nav></div>
            <div className="bt"><span>{legal}</span><button type="button" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button></div>
            <div className="wd" ref={wd} role="img" aria-label={word} style={{ "--fs": "15cqw" }}>{letters.map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}</div>
        </div></div>
    )
}
const L = { type: ControlType.Object, controls: { text: { type: ControlType.String }, link: { type: ControlType.String } } }
addPropertyControls(GW_Footer, {
    title: { type: ControlType.String, title: "Headline", displayTextArea: true, defaultValue: "What does your business need next?" }, text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Start a project" }, link: { type: ControlType.String, title: "Button page", defaultValue: "/contact" }, second: { type: ControlType.String, title: "Button 2", defaultValue: "Book a 15-min intro" }, secondLink: { type: ControlType.String, title: "Button 2 link", defaultValue: "https://cal.com/genwright/15min-intro-call" },
    columns: { type: ControlType.Array, title: "Links", defaultValue: COLS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, links: { type: ControlType.Array, control: L } } } },
    word: { type: ControlType.String, title: "Word", defaultValue: "GenWright" }, legal: { type: ControlType.String, title: "Legal line", displayTextArea: true, defaultValue: "© 2026 GENWRIGHT LTD. Registered in England and Wales, company number 17324553." }, background: { type: ControlType.Color, title: "Background", defaultValue: "#F95523" }, color: { type: ControlType.Color, title: "Text colour", defaultValue: "#000000" }, fixed: { type: ControlType.Boolean, title: "Reveal", enabledTitle: "On", disabledTitle: "Off", defaultValue: true },
})
