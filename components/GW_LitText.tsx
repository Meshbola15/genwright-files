// @ts-nocheck
/* GenWright Studio - Lit text
   Words light up as the reader scrolls. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_LitText({ text = "Words light up as you read.", color = "#000", style }) {
    const box = React.useRef(null)
    React.useEffect(() => {
        const el = box.current
        if (!el || RenderTarget.current() === RenderTarget.canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const w = [...el.querySelectorAll("[data-w]")]
        let raf = 0
        const go = () => { raf = 0; const r = el.getBoundingClientRect(), p = (innerHeight * 0.86 - r.top) / (r.height + innerHeight * 0.3), h = p * (w.length + 6); w.forEach((s, i) => { s.style.opacity = Math.min(1, Math.max(0.13, (h - i) / 5)) }) }
        const ask = () => { if (!raf) raf = requestAnimationFrame(go) }
        go(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask)
        return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(raf) }
    }, [text])
    const words = text.replace(/\*/g, "").split(/\s+/).filter(Boolean).map((t) => ({ t }))
    return (
        <div style={{ ...style, width: "100%" }}>
            <style dangerouslySetInnerHTML={{ __html: presets({ h2: ".gwlit" }) }} />
            <p ref={box} className="gwlit" style={{ margin: 0, color, textWrap: "pretty" }}>
                {words.map((w, i) => <React.Fragment key={i}><span data-w="">{w.t}</span> </React.Fragment>)}
            </p>
        </div>
    )
}
addPropertyControls(GW_LitText, {
    text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "Words light up as you read." },
    color: { type: ControlType.Color, title: "Colour", defaultValue: "#000000" },
})
