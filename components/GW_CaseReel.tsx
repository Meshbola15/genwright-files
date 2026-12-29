// @ts-nocheck
/* GenWright Studio - Case study reel
   Up to six pictures with a title and a line each. The first runs full width, the next two sit left and right with the words staying in view. Steps with no picture are left out. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const quiet = () => RenderTarget.current() === RenderTarget.canvas || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const CSS = ".gwc{container-type:inline-size;letter-spacing:-.02em;color:#000}.gwc>div{display:grid;gap:clamp(64px,8cqw,130px)}.gwc figure{margin:0;display:grid;--p:1}" +
    ".gwc .t{display:grid;gap:14px;align-content:start}.gwc .n{font-size:16px;letter-spacing:-.04em;color:rgba(0,0,0,.5)}.gwc h3{margin:0;font-weight:400;font-size:clamp(32px,4.2cqw,60px);line-height:1;letter-spacing:-.065em;text-wrap:balance}.gwc p{margin:0;font-size:18px;line-height:1.38;color:#272727;max-width:30em}" +
    ".gwc .f{overflow:hidden;border-radius:var(--r);box-shadow:0 0 0 1px rgba(0,0,0,.08);clip-path:inset(calc((1 - var(--p))*10%) calc((1 - var(--p))*7%) 0 round var(--r))}.gwc img{display:block;width:100%;height:auto;max-height:63cqw;object-fit:cover;transform:scale(calc(1.12 - var(--p)*.12));will-change:transform}" +
    ".gwc .wide{gap:clamp(22px,2.6cqw,38px)}.gwc .wide .t{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:14px 60px;align-items:end}.gwc .wide .n{grid-column:1/-1}" +
    ".gwc .left,.gwc .right{gap:clamp(30px,4.6cqw,70px);align-items:start}.gwc .left{grid-template-columns:minmax(0,1fr) minmax(0,1.75fr)}.gwc .right{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr)}.gwc .right .f{order:-1}.gwc .left .t,.gwc .right .t{position:sticky;top:120px}.gwc .left h3,.gwc .right h3{font-size:clamp(30px,3.3cqw,48px)}" +
    "@container(max-width:860px){.gwc figure.left,.gwc figure.right,.gwc .wide .t{grid-template-columns:minmax(0,1fr)}.gwc .left .t,.gwc .right .t{position:static}.gwc .right .f{order:0}.gwc figure{gap:22px}.gwc img{max-height:none}}"
function Step({ title, text, image, kind, n, of }) {
    const ref = React.useRef(null), u = src(image)
    React.useEffect(() => {
        const el = ref.current
        if (!el || quiet()) return
        let raf = 0
        const f = el.querySelector(".f")
        const move = () => { raf = 0; const top = f.getBoundingClientRect().top, t = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * 0.55))); el.style.setProperty("--p", String(1 - Math.pow(1 - t, 3))) }
        const ask = () => { if (!raf) raf = requestAnimationFrame(move) }
        move(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask)
        return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(raf) }
    }, [])
    return (
        <figure ref={ref} className={kind}>
            <figcaption className="t"><span className="n">{n} / {of}</span><h3>{title}</h3><p>{text}</p></figcaption>
            <div className="f"><img src={at(u, 2048)} srcSet={/\.gif/.test(u) ? undefined : [1024, 2048, 4096].map((w) => at(u, w) + " " + w + "w").join(", ")} sizes={kind === "wide" ? "100vw" : "(max-width: 860px) 100vw, 62vw"} alt={(image && image.alt) || title} loading="lazy" /></div>
        </figure>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_CaseReel(props) {
    const { radius = 12, font, style } = props
    const steps = [1, 2, 3, 4, 5, 6].map((n) => ({ title: props["title" + n], text: props["text" + n], image: props["image" + n] })).filter((s) => src(s.image) && s.title)
    const two = (n) => String(n).padStart(2, "0"), kinds = ["wide", "left", "right"]
    return <div className="gwc" style={{ ...style, width: "100%", overflowX: "clip", "--r": radius + "px", fontFamily: (font && font.fontFamily) || HEAD }}><style dangerouslySetInnerHTML={{ __html: CSS }} /><div>{steps.length ? steps.map((s, i) => <Step key={i} {...s} kind={kinds[i % 3]} n={two(i + 1)} of={two(steps.length)} />) : <p>Add a picture and a title for each step.</p>}</div></div>
}
const one = (n) => ({ ["image" + n]: { type: ControlType.ResponsiveImage, title: "Picture " + n }, ["title" + n]: { type: ControlType.String, title: "Title " + n }, ["text" + n]: { type: ControlType.String, title: "Text " + n, displayTextArea: true } })
addPropertyControls(GW_CaseReel, { ...one(1), ...one(2), ...one(3), ...one(4), ...one(5), ...one(6), radius: { type: ControlType.Number, title: "Corners", min: 0, max: 40, defaultValue: 12 }, font: { type: ControlType.Font, title: "Font" } })
