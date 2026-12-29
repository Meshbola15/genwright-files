// @ts-nocheck
/* GenWright Studio - Big email
   The address across the whole width. Letters lift under the pointer and one click copies it. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const CSS = `${presets({ b4: ".gwe p" })}.gwe{container-type:inline-size;color:#000}.gwe button{display:block;width:100%;margin:0;padding:.16em 0 .1em;border:0;background:none;color:inherit;font:400 9.6cqw/1.1 ${HEAD};line-height:1.1;letter-spacing:-.08em;text-align:left;white-space:nowrap;cursor:copy}.gwe button:hover{color:#0000F8}.gwe button:focus-visible{outline:2px solid #0000F8;outline-offset:4px}.gwe span{display:inline-block;transition:transform .5s cubic-bezier(.22,1,.36,1)}.gwe p{margin:10px 0 0;color:rgba(0,0,0,.6)}.gwe a{color:#000}`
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
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <button ref={box} type="button" aria-label={"Copy " + email} onPointerMove={move} onPointerLeave={rest} onClick={copy}>{[...email].map((c, i) => <span key={i} aria-hidden="true" style={c === "@" ? { fontFamily: '"PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,sans-serif', margin: "0 .02em" } : undefined}>{c}</span>)}</button>
            <p><span aria-live="polite">{said || "Click to copy the address."}</span> Or <a href={"mailto:" + email}>open your email app</a>.</p>
        </div>
    )
}
addPropertyControls(GW_BigEmail, { email: { type: ControlType.String, title: "Email", defaultValue: "hello@genwright.studio" } })
