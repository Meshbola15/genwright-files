// @ts-nocheck
/* GenWright Studio · Screen reel
   The walk through the screens: a title, a line of text and one whole desktop screen for each step. A step with a recording plays it. Empty steps are left out. Width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// The font picked in the panel, or the site's own two. Sizes stay with the component.
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const face = (f, d = HEAD) => ({ fontFamily: (f && f.fontFamily) || d })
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
const SANS = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const CSS = `.gwr{container-type:inline-size;font-family:${SANS};letter-spacing:-.02em;color:#000}.gwr>div{display:grid;gap:clamp(70px,8.5cqw,140px)}.gwr figure{margin:0}.gwr figcaption{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:14px 60px;align-items:end;margin:0 0 clamp(20px,2.4cqw,36px)}
.gwr h3{margin:0;font-weight:400;font-size:clamp(34px,4.6cqw,65px);line-height:1;letter-spacing:-.072em;text-wrap:balance}.gwr p{margin:0;font-size:18px;line-height:1.35;max-width:26em;color:#272727}.gwr img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover}
@container(max-width:860px){.gwr figcaption{grid-template-columns:minmax(0,1fr)}}`
function Step({ title, text, image, clip, tilt, radius }) {
    const box = useTilt(tilt)
    return <figure><figcaption><h3>{title}</h3><p>{text}</p></figcaption><div ref={box} style={{ transformOrigin: "50% 0", borderRadius: radius, overflow: "hidden", boxShadow: "0 0 0 1px rgba(0,0,0,.1)" }}>{clip ? <Film video={small(clip)} large={small(clip).replace(/\.mp4$/, "-2x.mp4")} still={src(image)} end={false} radius={radius} alt={title + ", recording"} /> : <img src={src(image)} alt={title} loading="lazy" />}</div></figure>
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_ScreenReel(props) {
    const { tilt = 16, radius = 16, font, style } = props, steps = [1, 2, 3, 4, 5, 6].map((n) => ({ title: props["title" + n], text: props["text" + n], image: props["image" + n], clip: props["clip" + n] })).filter((s) => src(s.image))
    return <div className="gwr" style={{ ...style, width: "100%", overflowX: "clip", ...face(font) }}><style dangerouslySetInnerHTML={{ __html: CSS }} /><div>{steps.length ? steps.map((s, i) => <Step key={i} {...s} tilt={tilt} radius={radius} />) : <p style={{ padding: 30 }}>Add an image and a title for each step in the panel on the right.</p>}</div></div>
}

addPropertyControls(GW_ScreenReel, {
    image1: { type: ControlType.ResponsiveImage, title: "Image 1" },
    title1: { type: ControlType.String, title: "Title 1" },
    text1: { type: ControlType.String, title: "Text 1", displayTextArea: true },
    clip1: { type: ControlType.String, title: "Recording 1", placeholder: "https://…/rec/runout-deck.mp4" },
    image2: { type: ControlType.ResponsiveImage, title: "Image 2" },
    title2: { type: ControlType.String, title: "Title 2" },
    text2: { type: ControlType.String, title: "Text 2", displayTextArea: true },
    clip2: { type: ControlType.String, title: "Recording 2", placeholder: "https://…/rec/runout-deck.mp4" },
    image3: { type: ControlType.ResponsiveImage, title: "Image 3" },
    title3: { type: ControlType.String, title: "Title 3" },
    text3: { type: ControlType.String, title: "Text 3", displayTextArea: true },
    clip3: { type: ControlType.String, title: "Recording 3", placeholder: "https://…/rec/runout-deck.mp4" },
    image4: { type: ControlType.ResponsiveImage, title: "Image 4" },
    title4: { type: ControlType.String, title: "Title 4" },
    text4: { type: ControlType.String, title: "Text 4", displayTextArea: true },
    clip4: { type: ControlType.String, title: "Recording 4", placeholder: "https://…/rec/runout-deck.mp4" },
    image5: { type: ControlType.ResponsiveImage, title: "Image 5" },
    title5: { type: ControlType.String, title: "Title 5" },
    text5: { type: ControlType.String, title: "Text 5", displayTextArea: true },
    clip5: { type: ControlType.String, title: "Recording 5", placeholder: "https://…/rec/runout-deck.mp4" },
    image6: { type: ControlType.ResponsiveImage, title: "Image 6" },
    title6: { type: ControlType.String, title: "Title 6" },
    text6: { type: ControlType.String, title: "Text 6", displayTextArea: true },
    clip6: { type: ControlType.String, title: "Recording 6", placeholder: "https://…/rec/runout-deck.mp4" },
    tilt: { type: ControlType.Number, title: "Tilt", min: 0, max: 40, defaultValue: 16 },
    radius: { type: ControlType.Number, title: "Corners", min: 0, max: 40, defaultValue: 16 },
    font: { type: ControlType.Font, title: "Font" },
})
