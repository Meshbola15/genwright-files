// @ts-nocheck
/* GenWright Studio - Big email
   The address across the whole width. Letters lift under the pointer and one click copies it. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const CSS = `.gwe{container-type:inline-size;font-family:${HEAD};color:#000}.gwe button{display:block;width:100%;margin:0;padding:.16em 0 .1em;border:0;background:none;color:inherit;font:inherit;font-size:9.6cqw;line-height:1.1;letter-spacing:-.065em;text-align:left;white-space:nowrap;cursor:copy}.gwe button:hover{color:#0000F8}.gwe button:focus-visible{outline:2px solid #0000F8;outline-offset:4px}.gwe span{display:inline-block;transition:transform .5s cubic-bezier(.22,1,.36,1)}.gwe p{margin:10px 0 0;font-size:17px;line-height:1.35;color:rgba(0,0,0,.6)}.gwe a{color:#000}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_BigEmail({ email = "hello@genwright.studio", style }) {
    const [said, setSaid] = React.useState(""), box = React.useRef(null)
    const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches
    const move = (e) => { if (e.pointerType !== "mouse" || calm()) return; const s = box.current.clientWidth / 9; [...box.current.children].forEach((l) => { const d = (e.clientX - box.current.getBoundingClientRect().left - l.offsetLeft - l.offsetWidth / 2) / s; l.style.transform = `translateY(${-0.13 * Math.exp(-d * d)}em)` }) }
    const rest = () => [...box.current.children].forEach((l) => (l.style.transform = ""))
    const copy = async () => { try { await navigator.clipboard.writeText(email); setSaid("Copied.") } catch (e) { setSaid("Your browser blocked the copy.") } }
    return (
        <div className="gwe" style={{ ...style, width: "100%" }}>
            <style>{CSS}</style>
            <button ref={box} type="button" aria-label={"Copy " + email} onPointerMove={move} onPointerLeave={rest} onClick={copy}>{[...email].map((c, i) => <span key={i} aria-hidden="true" style={c === "@" ? { fontFamily: '"PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,sans-serif', margin: "0 .02em" } : undefined}>{c}</span>)}</button>
            <p><span aria-live="polite">{said || "Click to copy the address."}</span> Or <a href={"mailto:" + email}>open your email app</a>.</p>
        </div>
    )
}
addPropertyControls(GW_BigEmail, { email: { type: ControlType.String, title: "Email", defaultValue: "hello@genwright.studio" } })
