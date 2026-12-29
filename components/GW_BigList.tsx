// @ts-nocheck
/* GenWright Studio - Big list
   Large rows that fill with colour and open their text. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const CSS = `${presets({ h2: ".gwb b", b4: ".gwb .w span" })}.gwb{container-type:inline-size;color:#000;border-top:1px solid rgba(0,0,0,.18)}.gwb *{box-sizing:border-box}
.gwb button{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.92fr);column-gap:40px;align-items:center;width:100%;margin:0;padding:clamp(18px,2.2cqw,30px) 0;border:0;border-bottom:1px solid rgba(0,0,0,.18);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;overflow:hidden;border-radius:0;transition:padding .6s cubic-bezier(.22,1,.36,1),color .35s}
.gwb button::before{content:"";position:absolute;inset:0;border-radius:12px;background:var(--c);transform:scaleY(0);transform-origin:50% var(--o,100%);transition:transform .55s cubic-bezier(.22,1,.36,1)}.gwb button[aria-expanded=true]::before{transform:none}.gwb button[aria-expanded=true]{color:var(--k);padding-left:clamp(18px,2.4cqw,36px);padding-right:clamp(18px,2.4cqw,36px)}
.gwb button:focus-visible{outline:2px solid #000;outline-offset:3px}.gwb b{position:relative;font-weight:400}.gwb span{position:relative;display:block;opacity:0;transform:translateX(24px);transition:opacity .2s,transform .5s cubic-bezier(.22,1,.36,1);text-wrap:pretty}.gwb [aria-expanded=true] span{opacity:1;transform:none;transition:opacity .4s .14s,transform .7s .1s cubic-bezier(.22,1,.36,1)}
@container(max-width:700px){.gwb button{display:block}.gwb .w{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.22,1,.36,1)}.gwb [aria-expanded=true] .w{grid-template-rows:1fr}.gwb .w span{min-height:0;overflow:hidden;padding:0}.gwb [aria-expanded=true] .w span{padding-top:12px}}
@media(prefers-reduced-motion:reduce){.gwb *,.gwb *::before{transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_BigList({ rows = [{ title: "Row", text: "Text" }], color = "#0000F8", ink = "#FFFFFF", style }) {
    const [on, setOn] = React.useState(0)
    const over = (e, i) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--o", e.clientY < r.top + r.height / 2 ? "0%" : "100%"); setOn(i) }
    return (
        <div className="gwb" style={{ ...style, width: "100%", "--c": color, "--k": ink }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {rows.map((r, i) => <button key={i} type="button" aria-expanded={on === i} onPointerEnter={(e) => over(e, i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}><b>{r.title}</b><span className="w" style={{ opacity: 1, transform: "none" }}><span>{r.text}</span></span></button>)}
        </div>
    )
}
addPropertyControls(GW_BigList, {
    rows: { type: ControlType.Array, title: "Rows", maxCount: 10, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true } } } },
    color: { type: ControlType.Color, title: "Fill", defaultValue: "#0000F8" },
    ink: { type: ControlType.Color, title: "Text on fill", defaultValue: "#FFFFFF" },
})
