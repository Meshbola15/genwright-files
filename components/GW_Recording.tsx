// @ts-nocheck
/* GenWright Studio · Recording
   The preloader and the first screen of a live build, on a loop. Always a whole 16:10 desktop screen, never cropped. Width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const onCanvas = () => RenderTarget.current() === RenderTarget.canvas
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const small = (u) => (u || "").replace(/-2x\.mp4$/, ".mp4")
/* Plays while it is on screen, rests on the sharp still, then starts again. Stays still for visitors who have Reduce Motion on. */
function Film({ video, large, still, hold = 2.6, end = true, alt, radius = 16, play = true }) {
    const box = React.useRef(null), [rest, setRest] = React.useState(true)
    React.useEffect(() => {
        const v = box.current && box.current.querySelector("video"); if (!v || !play || onCanvas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let near = false, t = 0; v.muted = true
        v.src = large && v.clientWidth * devicePixelRatio > 1560 ? large : video // the 2880 px file for big, sharp screens
        const go = () => { if (!near) return; if (v.ended) v.currentTime = 0; const q = v.play(); q && q.catch(() => setRest(true)) }
        const on = () => setRest(false), off = () => { end && setRest(true); t = setTimeout(go, hold * 1000) }
        const eye = new IntersectionObserver((e) => { near = e[e.length - 1].isIntersecting; clearTimeout(t); near ? go() : v.pause() }, { threshold: 0.3 })
        v.addEventListener("playing", on); v.addEventListener("ended", off); eye.observe(box.current)
        return () => { clearTimeout(t); eye.disconnect(); v.removeEventListener("playing", on); v.removeEventListener("ended", off); v.pause() }
    }, [video, large, hold, end, play])
    const fill = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }
    return (
        <span ref={box} style={{ display: "block", position: "relative", width: "100%", aspectRatio: "16 / 10", borderRadius: radius, overflow: "hidden", background: "#0B0B0D" }}>
            {video && <video muted playsInline preload="none" tabIndex={-1} aria-label={alt} style={fill} />}
            {still && <img src={still} alt={alt} style={{ ...fill, opacity: rest ? 1 : 0, transition: rest ? "opacity .4s" : "none" }} />}
        </span>
    )
}
/* Leans back as it comes in from the bottom, flat by the time it is in view */
function useTilt(deg) {
    const ref = React.useRef(null)
    React.useEffect(() => {
        const el = ref.current; if (!el || !deg || onCanvas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let raf = 0
        const move = () => { raf = 0; const top = el.parentElement.getBoundingClientRect().top + el.offsetTop - el.parentElement.offsetTop, e = 1 - Math.pow(1 - Math.min(1, Math.max(0, (innerHeight * 1.02 - top) / (innerHeight * 0.62))), 3); el.style.transform = e > 0.999 ? "" : `perspective(1700px) rotateX(${(1 - e) * deg}deg) scale(${1 - (1 - e) * deg * 0.0045})` }
        const ask = () => { if (!raf) raf = requestAnimationFrame(move) }
        move(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask)
        return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(raf) }
    }, [deg])
    return ref
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_Recording({ video, link, still, end = true, hold = 2.6, tilt = 38, radius = 16, alt, style }) {
    const box = useTilt(tilt)
    return <div style={{ ...style, width: "100%", overflowX: "clip" }}><div ref={box} style={{ transformOrigin: "50% 0" }}><Film video={src(video) || small(link)} large={src(video) ? "" : small(link).replace(/\.mp4$/, "-2x.mp4")} still={src(still)} end={end} hold={hold} radius={radius} alt={alt} /></div></div>
}

addPropertyControls(GW_Recording, {
    video: { type: ControlType.File, title: "Recording", allowedFileTypes: ["mp4"] },
    link: { type: ControlType.String, title: "Or its address", placeholder: "https://…/rec/westmere.mp4" },
    still: { type: ControlType.ResponsiveImage, title: "Still" },
    end: { type: ControlType.Boolean, title: "Rest on still", defaultValue: true, description: "Turn off for Clearwell and the Mac apps. Their recordings end somewhere else" },
    hold: { type: ControlType.Number, title: "Rest for", min: 0, max: 10, step: 0.1, unit: "s", defaultValue: 2.6 },
    tilt: { type: ControlType.Number, title: "Tilt", min: 0, max: 60, defaultValue: 38 },
    radius: { type: ControlType.Number, title: "Corners", min: 0, max: 40, defaultValue: 16 },
    alt: { type: ControlType.String, title: "Description", defaultValue: "The app opening and loading its main screen" },
})
