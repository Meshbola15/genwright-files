// @ts-nocheck
/* GenWright Studio - Case study cover
   The project film or picture. It leans back as it arrives and lies flat once it is in view. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const quiet = () => RenderTarget.current() === RenderTarget.canvas || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_CaseHero({ image, video, alt = "", tilt = 30, radius = 16, ratio = 1.6, style }) {
    const box = React.useRef(null), film = React.useRef(null), pic = src(image), mov = src(video)
    React.useEffect(() => {
        const el = box.current
        if (!el || !tilt || quiet()) return
        let raf = 0
        const move = () => {
            raf = 0
            const r = el.parentElement.getBoundingClientRect(), t = Math.min(1, Math.max(0, (innerHeight * 1.05 - r.top) / (innerHeight * 0.6))), e = 1 - Math.pow(1 - t, 3)
            el.style.transform = e > 0.999 ? "" : "perspective(1700px) rotateX(" + (1 - e) * tilt + "deg) scale(" + (1 - (1 - e) * 0.14) + ")"
        }
        const ask = () => { if (!raf) raf = requestAnimationFrame(move) }
        move(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask)
        return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(raf) }
    }, [tilt])
    React.useEffect(() => {
        const v = film.current
        if (!v || !mov || quiet()) return
        v.muted = true
        const show = () => { v.style.opacity = 1 }
        const eye = new IntersectionObserver((e) => { if (e[e.length - 1].isIntersecting) { if (!v.src) v.src = mov; const q = v.play(); q && q.catch(() => {}) } else v.pause() }, { threshold: 0.2 })
        v.addEventListener("playing", show); eye.observe(v)
        return () => { eye.disconnect(); v.removeEventListener("playing", show); v.pause() }
    }, [mov])
    const fill = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }
    return (
        <div style={{ ...style, width: "100%", overflowX: "clip" }}>
            <div ref={box} style={{ position: "relative", width: "100%", aspectRatio: String(ratio), borderRadius: radius, overflow: "hidden", background: "rgba(127,127,127,.25)", transformOrigin: "50% 0" }}>
                {pic && <img src={at(pic, 2048)} srcSet={/\.gif/.test(pic) ? undefined : [1024, 2048, 4096].map((w) => at(pic, w) + " " + w + "w").join(", ")} sizes="100vw" alt={alt} style={fill} />}
                {mov && <video ref={film} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" style={{ ...fill, opacity: 0, transition: "opacity .5s" }} />}
            </div>
        </div>
    )
}
addPropertyControls(GW_CaseHero, {
    image: { type: ControlType.ResponsiveImage, title: "Picture" },
    video: { type: ControlType.File, title: "Film", allowedFileTypes: ["mp4"] },
    alt: { type: ControlType.String, title: "Description" },
    tilt: { type: ControlType.Number, title: "Tilt", min: 0, max: 60, defaultValue: 30 },
    radius: { type: ControlType.Number, title: "Corners", min: 0, max: 40, defaultValue: 16 },
    ratio: { type: ControlType.Number, title: "Shape", min: 1, max: 2.4, step: 0.05, defaultValue: 1.6 },
})
