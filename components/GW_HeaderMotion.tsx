// @ts-nocheck
/* GenWright Studio - Header motion
   One rule for the header on every page: it slides away as you scroll down and comes straight back when you scroll up. It never fades or changes layout.
   Lives once in the page template. It looks for the header by its id, "header". */
import * as React from "react"
import { RenderTarget } from "framer"
const CSS = `#header{transition:transform .5s cubic-bezier(.22,1,.36,1)}html[data-gwh~=away] #header{transform:translate3d(0,-101%,0)!important;transition-duration:.38s;transition-timing-function:cubic-bezier(.55,0,.6,1)}
#header::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(0,0,0,.12);opacity:0;transition:opacity .25s;pointer-events:none}html[data-gwh~=line] #header::after{opacity:1}
@media(prefers-reduced-motion:reduce){#header,#header::after{transition:none!important}}`
/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth 1
 * @framerIntrinsicHeight 1
 */
export default function GW_HeaderMotion({ style }) {
    React.useEffect(() => {
        if (RenderTarget.current() === RenderTarget.canvas) return
        const root = document.documentElement
        let last = scrollY, run = 0, away = false, raf = 0, now = ""
        const set = (y) => {
            const h = document.getElementById("header"), open = !!h && h.offsetHeight > 140
            if (open) away = false
            const v = [away ? "away" : "", y > 12 && !open ? "line" : ""].filter(Boolean).join(" ")
            if (v !== now) { now = v; v ? (root.dataset.gwh = v) : delete root.dataset.gwh }
        }
        const read = () => {
            raf = 0
            const end = root.scrollHeight - innerHeight, y = Math.max(0, Math.min(end, scrollY)), d = y - last; last = y
            run = d * run < 0 ? d : run + d
            if (y < 90) away = false
            else if (run > 14) away = true
            else if (run < -10) away = false
            set(y)
        }
        const on = () => { if (!raf) raf = requestAnimationFrame(read) }
        const focus = (e) => { if (e.target.closest && e.target.closest("#header") && e.target.matches(":focus-visible")) { away = false; run = 0; set(scrollY) } }
        read(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); document.addEventListener("focusin", focus)
        return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); document.removeEventListener("focusin", focus); delete root.dataset.gwh }
    }, [])
    return <div style={{ ...style, width: 0, height: 0, overflow: "hidden", pointerEvents: "none" }} aria-hidden="true"><style dangerouslySetInnerHTML={{ __html: CSS }} /></div>
}
