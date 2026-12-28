// @ts-nocheck
/* GenWright Studio - Lit text
   Words light up as the reader scrolls. Put *stars* around words for the italic serif. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const SERIF = '"Instrument Serif","Instrument Serif Placeholder",Georgia,serif'
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_LitText({ text = "Words light up *as you read.*", color = "#000", big = 72, small = 34, style }) {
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
    let it = false
    const words = text.split(/\s+/).filter(Boolean).map((raw) => { const a = raw.startsWith("*"); if (a) it = true; const o = { t: raw.replace(/\*/g, ""), it }; if (/\*[.,!?]?$/.test(a ? raw.slice(1) : raw)) it = false; return o })
    return (
        <div style={{ ...style, width: "100%", containerType: "inline-size" }}>
            <p ref={box} style={{ margin: 0, color, fontFamily: HEAD, fontSize: `clamp(${small}px, 5.4cqw, ${big}px)`, lineHeight: 1.06, letterSpacing: "-.055em", textWrap: "pretty" }}>
                {words.map((w, i) => <React.Fragment key={i}><span data-w="" style={w.it ? { fontFamily: SERIF, fontStyle: "italic", fontSize: "1.08em", letterSpacing: "-.03em" } : undefined}>{w.t}</span> </React.Fragment>)}
            </p>
        </div>
    )
}
addPropertyControls(GW_LitText, {
    text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "Words light up *as you read.*" },
    color: { type: ControlType.Color, title: "Colour", defaultValue: "#000000" },
    big: { type: ControlType.Number, title: "Largest", min: 20, max: 160, defaultValue: 72 },
    small: { type: ControlType.Number, title: "Smallest", min: 16, max: 80, defaultValue: 34 },
})
