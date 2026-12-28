// @ts-nocheck
/* GenWright Studio - Big list
   Large rows that fill with colour and open their text. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const CSS = `.gwb{container-type:inline-size;font-family:${HEAD};color:#000;border-top:1px solid rgba(0,0,0,.18)}.gwb *{box-sizing:border-box}
.gwb button{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.92fr);column-gap:40px;align-items:center;width:100%;margin:0;padding:clamp(18px,2.2cqw,30px) 0;border:0;border-bottom:1px solid rgba(0,0,0,.18);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;overflow:hidden;border-radius:0;transition:padding .6s cubic-bezier(.22,1,.36,1),color .35s}
.gwb button::before{content:"";position:absolute;inset:0;border-radius:12px;background:var(--c);transform:scaleY(0);transform-origin:50% var(--o,100%);transition:transform .55s cubic-bezier(.22,1,.36,1)}.gwb button[aria-expanded=true]::before{transform:none}.gwb button[aria-expanded=true]{color:var(--k);padding-left:clamp(18px,2.4cqw,36px);padding-right:clamp(18px,2.4cqw,36px)}
.gwb button:focus-visible{outline:2px solid #000;outline-offset:3px}.gwb b{position:relative;font-weight:400;font-size:clamp(38px,6.4cqw,96px);line-height:1;letter-spacing:-.06em}.gwb span{position:relative;display:block;font-size:19px;line-height:1.38;letter-spacing:-.015em;opacity:0;transform:translateX(24px);transition:opacity .2s,transform .5s cubic-bezier(.22,1,.36,1);text-wrap:pretty}.gwb [aria-expanded=true] span{opacity:1;transform:none;transition:opacity .4s .14s,transform .7s .1s cubic-bezier(.22,1,.36,1)}
@container(max-width:700px){.gwb button{display:block}.gwb .w{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.22,1,.36,1)}.gwb [aria-expanded=true] .w{grid-template-rows:1fr}.gwb .w span{min-height:0;overflow:hidden;font-size:17px;padding:0}.gwb [aria-expanded=true] .w span{padding-top:12px}}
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
            <style>{CSS}</style>
            {rows.map((r, i) => <button key={i} type="button" aria-expanded={on === i} onPointerEnter={(e) => over(e, i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}><b>{r.title}</b><span className="w" style={{ opacity: 1, transform: "none" }}><span>{r.text}</span></span></button>)}
        </div>
    )
}
addPropertyControls(GW_BigList, {
    rows: { type: ControlType.Array, title: "Rows", maxCount: 10, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true } } } },
    color: { type: ControlType.Color, title: "Fill", defaultValue: "#0000F8" },
    ink: { type: ControlType.Color, title: "Text on fill", defaultValue: "#FFFFFF" },
})
