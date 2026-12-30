// @ts-nocheck
/* GenWright Studio - Sketch to real
   A wireframe draws itself, a line wipes across it and the finished project appears. Move the pointer over it, or drag on a phone, to compare the two. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
/* Each box: left, top, width, height on a 1440 x 900 screen, then what it holds */
const BOXES = {
    website: [[40, 22, 224, 52, "b"], [1180, 28, 150, 36, "t"], [1350, 22, 52, 52, "b"], [40, 268, 572, 66, "h"], [40, 346, 400, 66, "h"], [738, 338, 330, 32, "t"], [738, 378, 330, 32, "t"], [1140, 334, 262, 80, "k"], [40, 454, 1360, 446, "p"], [1400, 454, 0, 446, "p"], [40, 900, 0, 0, "t"], [500, 900, 0, 0, "t"], [900, 900, 0, 0, "t"], [1400, 900, 0, 0, "t"], [1400, 22, 0, 0, "b"], [600, 22, 0, 40, "t"], [700, 22, 0, 40, "t"], [800, 22, 0, 40, "t"]],
    laundry: [[22, 22, 64, 64, "b"], [1002, 27, 128, 64, "b"], [1138, 27, 280, 64, "t"], [108, 24, 300, 44, "h"], [108, 74, 206, 20, "t"], [22, 218, 64, 64, "k"], [22, 290, 64, 208, "t"], [108, 435, 1310, 465, "b"], [1218, 463, 170, 46, "k"], [108, 117, 323, 312, "p"], [437, 117, 323, 312, "p"], [766, 117, 323, 312, "p"], [1095, 117, 323, 312, "p"], [138, 466, 502, 62, "t"], [341, 723, 88, 177, "b"], [544, 690, 88, 210, "k"], [646, 822, 88, 78, "b"], [950, 723, 187, 177, "b"]],
    hire: [[32, 18, 168, 56, "b"], [208, 18, 400, 56, "t"], [1075, 20, 93, 52, "k"], [32, 146, 552, 64, "h"], [32, 228, 676, 20, "t"], [941, 20, 126, 52, "b"], [1177, 20, 231, 52, "t"], [1124, 208, 284, 40, "b"], [0, 282, 1440, 210, "p"], [0, 492, 864, 155, "p"], [864, 492, 168, 155, "b"], [1032, 492, 168, 155, "b"], [1200, 492, 240, 155, "b"], [0, 647, 1440, 104, "t"], [32, 775, 282, 125, "b"], [314, 775, 271, 125, "b"], [585, 775, 271, 125, "b"], [856, 775, 552, 125, "b"]],
    solar: [[0, 0, 1440, 820, "p"], [370, 16, 698, 58, "b"], [948, 25, 113, 41, "k"], [210, 99, 1030, 243, "h"], [47, 420, 463, 78, "h"], [47, 514, 267, 86, "h"], [47, 621, 494, 76, "t"], [47, 720, 161, 53, "k"], [218, 720, 167, 53, "b"], [784, 315, 395, 300, "b"], [960, 605, 430, 173, "b"], [983, 627, 140, 70, "t"], [1183, 627, 160, 70, "t"], [983, 720, 385, 14, "h"], [0, 820, 1440, 80, "b"], [560, 32, 360, 26, "t"], [865, 360, 247, 86, "h"], [994, 552, 40, 60, "k"]],
    invoice: [[20, 12, 1400, 68, "b"], [39, 29, 167, 33, "h"], [1249, 23, 162, 56, "k"], [710, 33, 514, 25, "t"], [39, 103, 514, 82, "h"], [39, 191, 362, 86, "h"], [39, 288, 461, 43, "t"], [39, 362, 193, 49, "k"], [245, 362, 179, 49, "b"], [47, 621, 391, 78, "h"], [880, 140, 360, 379, "b"], [901, 249, 319, 245, "t"], [948, 187, 222, 54, "h"], [782, 504, 568, 185, "p"], [839, 561, 251, 75, "b"], [679, 531, 121, 154, "k"], [49, 747, 891, 93, "b"], [759, 763, 169, 60, "k"]],
}
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || ""), clean = (u) => (/framerusercontent\.com\/images\//.test(u) ? u.split("?")[0] + "?scale-down-to=4096" : u)
// A normal screen picture comes in two sizes; a long page picture stays whole, because Framer sizes by the longest side
const sizes = (f) => { const u = src(f), m = /width=(\d+)&(?:amp;)?height=(\d+)/.exec(u); return /framerusercontent\.com\/images\//.test(u) && m && +m[1] > +m[2] ? { srcSet: [1024, 2048].map((w) => u.split("?")[0] + "?scale-down-to=" + w + " " + w + "w").join(", "), sizes: "(max-width: 809px) 100vw, 50vw" } : {} }
const CSS = `.gws{position:relative;color:#000}.gws *{box-sizing:border-box}${presets({ h6: ".gws .cap" })}
.gws .st{position:relative;width:100%;aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#EDECF7 radial-gradient(rgba(0,0,248,.2) 1px,transparent 1.4px) 0 0/22px 22px;touch-action:pan-y;cursor:ew-resize;user-select:none;-webkit-user-select:none}
.gws .bx{position:absolute;border:1.5px solid #0000F8;border-radius:5px;background:rgba(250,250,255,.72);transition:left .8s cubic-bezier(.65,0,.2,1),top .8s cubic-bezier(.65,0,.2,1),width .8s cubic-bezier(.65,0,.2,1),height .8s cubic-bezier(.65,0,.2,1),opacity .4s;transition-delay:calc(var(--i)*26ms);overflow:hidden}
.gws .bx.h{background:rgba(0,0,248,.16)}.gws .bx.k{background:#F95523;border-color:#F95523}.gws .bx.t{background:repeating-linear-gradient(180deg,rgba(0,0,248,.2) 0 5px,transparent 5px 13px);border-color:rgba(0,0,248,.45)}.gws .bx.p{background:linear-gradient(to top right,transparent calc(50% - .75px),rgba(0,0,248,.4) calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px)),linear-gradient(to bottom right,transparent calc(50% - .75px),rgba(0,0,248,.4) calc(50% - .75px) calc(50% + .75px),transparent calc(50% + .75px)),rgba(250,250,255,.72)}
.gws .re{position:absolute;inset:0;overflow:hidden;clip-path:inset(0 calc(100% - var(--w,0)*100%) 0 0)}.gws .re img{position:absolute;left:0;top:0;width:100%;height:auto;min-height:100%;object-fit:cover;object-position:50% 0;display:block;transform:translate3d(0,var(--s,0px),0);opacity:0}.gws .re img[data-on=true]{opacity:1}
.gws .ln{position:absolute;top:0;bottom:0;left:calc(var(--w,0)*100%);width:2px;margin-left:-1px;background:#0000F8;opacity:var(--l,0)}.gws .ln::after{content:"";position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px;border-radius:50%;background:#0000F8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 38' fill='none' stroke='%23fff' stroke-width='1.8'%3E%3Cpath d='m15 13-6 6 6 6M23 13l6 6-6 6'/%3E%3C/svg%3E")}
.gws .cap{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:12px;min-height:28px}.gws .cap a{color:inherit;text-decoration:none}.gws .cap a:hover{text-decoration:underline}.gws .cap span{color:rgba(0,0,0,.5)}.gws .dots{display:flex;gap:2px}.gws .dots button{width:38px;height:28px;padding:0;border:0;background:none;cursor:pointer}.gws .dots i{display:block;height:3px;border-radius:3px;background:rgba(0,0,0,.16);overflow:hidden;margin:0 3px}.gws .dots i::after{content:"";display:block;height:100%;background:#0000F8;transform:scaleX(var(--p,0));transform-origin:0 0}
.gws button:focus-visible,.gws a:focus-visible,.gws .st:focus-visible{outline:2px solid #0000F8;outline-offset:3px}@media(prefers-reduced-motion:reduce){.gws .bx{transition:none}}`
const SCENES = [{ name: "Domovate", kind: "website", link: "/projects/domovate", layout: "website" }, { name: "Loomline", kind: "custom system", link: "/systems/loomline", layout: "laundry" }, { name: "Westmere", kind: "custom system", link: "/systems/westmere", layout: "hire" }]
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 640
 */
export default function GW_SketchToReal({ scenes = SCENES, hold = 3.4, style }) {
    const [at, setAt] = React.useState(0), box = React.useRef(null), dots = React.useRef(null), run = React.useRef(null), n = scenes.length, list = BOXES[(scenes[at] || {}).layout] || BOXES.website
    React.useEffect(() => {
        const el = box.current
        const put = (w, l) => { el.style.setProperty("--w", w); el.style.setProperty("--l", l) }
        if (RenderTarget.current() === RenderTarget.canvas) { put(0.56, 1); return }
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
        let raf = 0, t = 0, last = 0, w = calm ? 0.56 : 0, on = false, grab = null, i = 0, alive = true
        const D = 1.35, W = 1.25, H = hold, B = 0.75, all = D + W + H + B, ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
        const go = (k) => { i = (k + n) % n; t = 0; setAt(i) }
        const step = (now) => {
            raf = 0
            const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now
            let goal = w
            if (grab != null) goal = grab
            else if (!calm) { t += dt; goal = t < D ? 0 : t < D + W ? ease((t - D) / W) : t < D + W + H ? 1 : 1 - ease(Math.min(1, (t - D - W - H) / B)); if (t > all) { go(i + 1); goal = 0 } }
            w += (goal - w) * (grab != null ? Math.min(1, dt * 14) : Math.min(1, dt * 30)); if (Math.abs(goal - w) < 0.0008) w = goal
            put(w, w > 0.004 && w < 0.996 ? 1 : 0)
            const im = el.querySelector("img[data-on=true]"), more = im ? im.clientHeight - el.clientHeight : 0
            if (im) im.style.setProperty("--s", more > 60 && !calm ? -Math.min(more, el.clientHeight * 1.05) * ease(Math.min(1, Math.max(0, (t - D - W - 0.5) / (H - 0.7)))) + "px" : "0px")
            dots.current && [...dots.current.children].forEach((b, k) => b.firstChild.style.setProperty("--p", k === i ? Math.min(1, t / (all - 0.1)) : 0))
            if (on && alive) raf = requestAnimationFrame(step)
        }
        const kick = () => { if (!raf && alive) raf = requestAnimationFrame(step) }, x = (e) => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) }
        const move = (e) => { if (e.pointerType === "mouse" || e.buttons) { grab = x(e); kick() } }, off = () => { if (grab == null) return; grab = null; if (!calm) t = Math.max(t, D + W * 0.99) }
        const key = (e) => { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); grab = Math.min(1, Math.max(0, (grab ?? w) + (e.key === "ArrowRight" ? 0.08 : -0.08))); kick() }
        const eye = new IntersectionObserver((a) => { on = a[a.length - 1].isIntersecting; last = 0; if (on) kick() }, { threshold: 0.2 })
        run.current = (k) => { grab = null; w = calm ? 0.56 : 0; go(k); kick() }; eye.observe(el); put(w, calm ? 1 : 0)
        el.addEventListener("pointermove", move); el.addEventListener("pointerdown", move); el.addEventListener("pointerleave", off); el.addEventListener("pointercancel", off); el.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && off()); el.addEventListener("keydown", key); el.addEventListener("blur", off)
        return () => { alive = false; cancelAnimationFrame(raf); eye.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); el.removeEventListener("pointerleave", off); el.removeEventListener("pointercancel", off); el.removeEventListener("keydown", key); el.removeEventListener("blur", off) }
    }, [n, hold])
    const now = scenes[at] || scenes[0]
    return (
        <div className="gws" style={{ ...style, width: "100%" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="st" ref={box} tabIndex={0} role="img" aria-label={`${now.name}: the sketch on one side and the finished ${now.kind} on the other. Use the arrow keys to compare them.`}>
                {list.map((b, i) => <span key={i} className={"bx " + b[4]} style={{ "--i": i, left: b[0] / 14.4 + "%", top: b[1] / 9 + "%", width: b[2] / 14.4 + "%", height: b[3] / 9 + "%", opacity: b[2] && b[3] ? 1 : 0 }} />)}
                <div className="re">{scenes.map((s, i) => (src(s.image) ? <img key={i} {...sizes(s.image)} src={clean(src(s.image))} alt="" data-on={i === at} draggable={false} loading={i ? "lazy" : "eager"} /> : null))}</div>
                <div className="ln" />
            </div>
            <div className="cap"><a href={now.link || undefined} {...(/^https?:/.test(now.link || "") ? { target: "_blank", rel: "noopener" } : {})}>{now.name} <span>{now.kind}</span></a><div className="dots" ref={dots}>{scenes.map((s, i) => <button key={i} type="button" aria-label={"Show " + s.name} aria-pressed={i === at} onClick={() => run.current && run.current(i)}><i /></button>)}</div></div>
        </div>
    )
}
addPropertyControls(GW_SketchToReal, {
    scenes: { type: ControlType.Array, title: "Projects", maxCount: 5, defaultValue: SCENES, control: { type: ControlType.Object, controls: { name: { type: ControlType.String }, kind: { type: ControlType.String }, link: { type: ControlType.String, title: "Page" }, image: { type: ControlType.ResponsiveImage, title: "Screen" }, layout: { type: ControlType.Enum, title: "Sketch", options: Object.keys(BOXES), optionTitles: ["Website", "Dashboard, light", "Dashboard, dark", "Rooflight", "Tallyroom"] } } } },
    hold: { type: ControlType.Number, title: "Show for", min: 1, max: 10, step: 0.2, unit: "s", defaultValue: 3.4 },
})
