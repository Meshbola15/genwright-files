// @ts-nocheck
/* GenWright Studio - Services
   Big rows that open into colour with a picture and a short text. Point at one or tap it. Width Fill, height Auto. */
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
const ROWS = [{ title: "Strategy & Positioning", text: "Give customers a clear reason to choose you.", tint: "#0000F8", ink: "#FFFFFF" }, { title: "Website Design & Development", text: "", tint: "#F95523", ink: "#000000" }, { title: "Landing Pages & Conversion", text: "", tint: "#000000", ink: "#FFFFFF" }, { title: "Ongoing Website Growth", text: "", tint: "#DDE0EE", ink: "#000000" }, { title: "Brand & Digital Support", text: "", tint: "#0000F8", ink: "#FFFFFF" }]
const CSS = `${presets({ h3: ".gwz .t", b3: ".gwz .x" })}
.gwz{color:#000;border-bottom:1px solid rgba(0,0,0,.18)}.gwz *{box-sizing:border-box}.gwz h3,.gwz p{margin:0}
.gwz .r{position:relative;border-top:1px solid rgba(0,0,0,.18);isolation:isolate;cursor:pointer;transition:color .3s;overflow:hidden}.gwz .r::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--t);clip-path:inset(0 0 100% 0);transition:clip-path .7s cubic-bezier(.22,1,.36,1)}.gwz .r[data-on=true]{color:var(--i)}.gwz .r[data-on=true]::before{clip-path:inset(0)}
.gwz button{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;padding:24px 0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;transition:padding .6s cubic-bezier(.22,1,.36,1)}.gwz .r:hover button{padding-left:14px}.gwz .r[data-on=true] button{padding:28px 32px 16px}.gwz button:focus-visible{outline:2px solid #0000F8;outline-offset:-4px}.gwz .r[data-on=true] button:focus-visible{outline-color:currentColor}
.gwz .pl{flex:none;position:relative;width:30px;height:30px;transition:transform .6s cubic-bezier(.22,1,.36,1)}.gwz .pl::before,.gwz .pl::after{content:"";position:absolute;left:0;top:14px;width:30px;height:2px;background:currentColor}.gwz .pl::after{transform:rotate(90deg);transition:transform .5s cubic-bezier(.22,1,.36,1)}.gwz .r[data-on=true] .pl::after{transform:rotate(0)}
.gwz .fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .7s cubic-bezier(.22,1,.36,1)}.gwz .r[data-on=true] .fold{grid-template-rows:1fr}.gwz .fold>div{overflow:hidden;min-height:0}.gwz .in{display:grid;grid-template-columns:1fr 1.15fr;gap:60px;align-items:end;padding:6px 32px 32px}.gwz .x{max-width:22em;opacity:0;transform:translateY(18px);transition:opacity .4s,transform .7s cubic-bezier(.22,1,.36,1);text-wrap:pretty}.gwz .r[data-on=true] .x{opacity:.95;transform:none;transition-delay:.2s}
.gwz .pic{height:330px;border-radius:12px;overflow:hidden;clip-path:inset(0 0 0 100% round 12px);transition:clip-path .9s cubic-bezier(.65,0,.2,1)}.gwz .r[data-on=true] .pic{clip-path:inset(0 0 0 0 round 12px);transition-delay:.1s}.gwz .pic>*{display:block;width:108%;height:108%;margin:-4% 0 0 -4%;object-fit:cover;transform:translate3d(calc(var(--mx,0)*-2.6%),calc(var(--my,0)*-2.6%),0);transition:transform .8s cubic-bezier(.22,1,.36,1)}
@media(max-width:1199.98px){.gwz .in{gap:30px;padding:4px 24px 24px}.gwz .r[data-on=true] button{padding:24px 24px 14px}.gwz .pic{height:240px}}
@media(max-width:809.98px){.gwz button{padding:18px 0}.gwz .r[data-on=true] button{padding:20px 16px 12px}.gwz .r:hover button{padding-left:0}.gwz .r[data-on=true]:hover button{padding-left:16px}.gwz .in{display:flex;flex-direction:column-reverse;align-items:stretch;gap:18px;padding:0 16px 20px}.gwz .pic{height:56vw}.gwz .pl{width:22px;height:22px}.gwz .pl::before,.gwz .pl::after{width:22px;top:10px}}
@media(prefers-reduced-motion:reduce){.gwz *,.gwz *::before,.gwz *::after{transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Services({ rows = ROWS, style }) {
    const [on, setOn] = React.useState(0), id = React.useId ? React.useId() : "s", s = React.useRef({ t: 0, last: 0, y: 0 })
    const point = (e, i) => {
        if (e.pointerType !== "mouse") return
        const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 2 - 1); e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 2 - 1)
        if (i === on || s.current.want === i) return
        clearTimeout(s.current.t); s.current.want = i; s.current.t = setTimeout(() => { s.current.want = -1; if (Date.now() - s.current.last < 650) return; s.current.last = Date.now(); setOn(i) }, 160)
    }
    const out = () => { clearTimeout(s.current.t); s.current.want = -1 }
    React.useEffect(() => out, [])
    return <div className="gwz" style={{ ...style, width: "100%" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />{(rows || []).map((r, i) => <div key={i} className="r" data-on={i === on} style={{ "--t": r.tint, "--i": r.ink }} onPointerMove={(e) => point(e, i)} onPointerLeave={out} onClick={() => { s.current.last = Date.now(); setOn(i) }}><h3 className="t"><button type="button" aria-expanded={i === on} aria-controls={id + i}><span>{r.title}</span><span className="pl" aria-hidden="true" /></button></h3><div className="fold" id={id + i}><div><div className="in"><p className="x">{r.text}</p><div className="pic">{src(r.image) ? <img src={at(src(r.image), 1024)} alt={(r.image && r.image.alt) || ""} loading="lazy" draggable={false} /> : <i style={{ background: "rgba(128,128,160,.35)" }} />}</div></div></div></div></div>)}</div>
}
addPropertyControls(GW_Services, { rows: { type: ControlType.Array, title: "Services", defaultValue: ROWS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true }, image: { type: ControlType.ResponsiveImage }, tint: { type: ControlType.Color, title: "Colour" }, ink: { type: ControlType.Color, title: "Text colour" } } } } })
