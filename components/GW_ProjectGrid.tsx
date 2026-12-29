// @ts-nocheck
/* GenWright Studio · Project grid
   Every project as a whole desktop screen that plays its recording, with a filter. Put the img and rec folders online and paste the address they share in Files address. Width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// The font picked in the panel, or the site's own two. Sizes stay with the component.
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const face = (f, d = HEAD) => ({ fontFamily: (f && f.fontFamily) || d })
const onCanvas = () => RenderTarget.current() === RenderTarget.canvas
const SANS = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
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
const PROJECTS = [
    {
        "slug": "westmere",
        "name": "Westmere",
        "group": "Operations",
        "line": "Runs a construction hire company with two depots, from the first call to the final invoice.",
        "rest": true
    },
    {
        "slug": "stratum",
        "name": "Stratum",
        "group": "Operations",
        "line": "Follows a sample of concrete from the building site to a signed test report.",
        "rest": true
    },
    {
        "slug": "longhand",
        "name": "Longhand",
        "group": "Apps",
        "line": "A calendar and a focus timer where the sun is the clock.",
        "rest": false
    },
    {
        "slug": "heliora",
        "name": "Heliora",
        "group": "Buildings and energy",
        "line": "Tells a building owner what the roof is earning and which panels need a clean.",
        "rest": true
    },
    {
        "slug": "loomline",
        "name": "Loomline",
        "group": "Operations",
        "line": "Follows nine tonnes of linen a day through a laundry, ten kilos at a time.",
        "rest": true
    },
    {
        "slug": "runout",
        "name": "Runout",
        "group": "Apps",
        "line": "Your music, played like a record you can touch.",
        "rest": false
    },
    {
        "slug": "runline",
        "name": "Runline",
        "group": "Operations",
        "line": "Watches a bottling line and lets the shift lead write rules for when things go wrong.",
        "rest": true
    },
    {
        "slug": "kerbline",
        "name": "Kerbline",
        "group": "Operations",
        "line": "Shows a town where its bin lorries are, which bins are full and how much gets recycled.",
        "rest": true
    },
    {
        "slug": "undertow",
        "name": "Undertow",
        "group": "Apps",
        "line": "Shapes the sound of the whole computer by pushing sand.",
        "rest": false
    },
    {
        "slug": "tillery",
        "name": "Tillery",
        "group": "Selling",
        "line": "Helps a small online shop get through December without missing a parcel.",
        "rest": true
    },
    {
        "slug": "classroll",
        "name": "Classroll",
        "group": "People",
        "line": "Collects school fees kindly and takes the register in under a minute.",
        "rest": true
    },
    {
        "slug": "werkfluss",
        "name": "Werkfluss",
        "group": "Operations",
        "line": "Tells a factory manager what stopped, why it stopped and what it will cost.",
        "rest": true
    },
    {
        "slug": "aurel",
        "name": "Likeness",
        "group": "People",
        "line": "Runs three skin clinics as if they were one, from the booking to the follow-up.",
        "rest": true
    },
    {
        "slug": "steelyard",
        "name": "Steelyard",
        "group": "Operations",
        "line": "Plans two weeks of diggers, dumpers and generators across four depots.",
        "rest": true
    },
    {
        "slug": "clearwell",
        "name": "Clearwell",
        "group": "Buildings and energy",
        "line": "Lets one technician watch and run a whole water works from a tablet.",
        "rest": false
    }
]
const CSS = `.gwp{font-family:${SANS};letter-spacing:-.02em;color:#000;container-type:inline-size}.gwp a{display:block;color:inherit;text-decoration:none}.gwp a:focus-visible,.gwp button:focus-visible{outline:2px solid #F95523;outline-offset:4px}
.gwp .big{background:#070707;color:#fff;border-radius:16px;overflow:hidden}.gwp .big div{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(18px,2cqw,30px) clamp(18px,2.2cqw,34px)}.gwp .big b{font-weight:400;font-size:clamp(28px,3.4cqw,54px);line-height:1;letter-spacing:-.072em}.gwp .big i{font-style:normal;border:1px solid currentColor;border-radius:99px;padding:16px 24px;font-size:16px;line-height:1;letter-spacing:-.03em;text-transform:uppercase;white-space:nowrap}
.gwp .pk{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 36px}.gwp .big+.pk{margin-top:clamp(60px,7cqw,110px)}.gwp button{height:46px;padding:0 20px;border-radius:99px;border:1px solid #000;background:none;color:#000;font:inherit;font-size:17px;letter-spacing:-.04em;cursor:pointer}.gwp button[aria-pressed=true]{background:#000;color:#fff}
.gwp .hush{margin-left:auto}.gwp .gd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(36px,4.2cqw,64px) 24px}.gwp .gd a:nth-child(odd):last-child{grid-column:1/-1}.gwp .gd a>span{transition:transform .7s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 0 1px rgba(0,0,0,.1)}.gwp .gd a:hover>span{transform:translateY(-8px)}
.gwp h3{margin:18px 0 0;font-weight:400;font-size:clamp(25px,2.1cqw,40px);line-height:1.02;letter-spacing:-.06em}.gwp p{margin:7px 0 0;color:rgba(0,0,0,.56);max-width:32em;font-size:18px;line-height:1.35}
@container(max-width:560px){.gwp .gd{grid-template-columns:minmax(0,1fr)}.gwp .pk{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.gwp .pk button{flex:none}.gwp .big div{flex-direction:column;align-items:flex-start}}@media(prefers-reduced-motion:reduce){.gwp *{transition:none!important}}`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_ProjectGrid({ projects = PROJECTS, files = "", base = "/systems/", feature = true, hold = 2.6, font, style }) {
    const [only, setOnly] = React.useState("All"), [play, setPlay] = React.useState(true), groups = ["All", ...new Set(projects.map((p) => p.group))], slash = (s) => s.replace(/\/?$/, "/"), big = feature && only === "All" && projects[0]
    const list = projects.filter((p, i) => (only === "All" ? !(feature && i === 0) : p.group === only))
    const film = (p, radius) => <Film video={files && slash(files) + "rec/" + p.slug + ".mp4"} large={files && slash(files) + "rec/" + p.slug + "-2x.mp4"} still={files && slash(files) + "img/" + p.slug + "-tile.webp"} end={p.rest !== false} hold={hold} play={play} radius={radius} alt={p.name + " opening"} />
    return (
        <div className="gwp" style={{ ...style, width: "100%", ...face(font) }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {big && <a className="big" href={slash(base) + big.slug}>{film(big, 0)}<div><b>{big.name}</b><i>View case study</i></div></a>}
            <div className="pk" role="group" aria-label="Filter projects">{groups.map((g) => <button key={g} aria-pressed={only === g} onClick={() => setOnly(g)}>{g} {g === "All" ? projects.length : projects.filter((p) => p.group === g).length}</button>)}<button className="hush" aria-pressed={!play} onClick={() => setPlay(!play)}>{play ? "Pause recordings" : "Play recordings"}</button></div>
            <div className="gd">{list.map((p) => <a key={p.slug} href={slash(base) + p.slug}>{film(p, 16)}<h3>{p.name}</h3><p>{p.line}</p></a>)}</div>
        </div>
    )
}

addPropertyControls(GW_ProjectGrid, {
    files: { type: ControlType.String, title: "Files address", placeholder: "https://…/", description: "The folder that holds img and rec" },
    base: { type: ControlType.String, title: "Case study base", defaultValue: "/systems/" },
    feature: { type: ControlType.Boolean, title: "First one large", defaultValue: true },
    hold: { type: ControlType.Number, title: "Rest for", min: 0, max: 10, step: 0.1, unit: "s", defaultValue: 2.6 },
    projects: { type: ControlType.Array, title: "Projects", defaultValue: PROJECTS, maxCount: 40, control: { type: ControlType.Object, controls: { slug: { type: ControlType.String }, name: { type: ControlType.String }, group: { type: ControlType.String }, line: { type: ControlType.String, displayTextArea: true }, rest: { type: ControlType.Boolean, title: "Rest on still", defaultValue: true } } } },
    font: { type: ControlType.Font, title: "Font" },
})
