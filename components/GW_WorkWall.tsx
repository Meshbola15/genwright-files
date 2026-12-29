// @ts-nocheck
/* GenWright Studio - Work wall
   Colour strips that open into the project under the pointer, with a filter. Give a project a new Group and its filter button appears by itself. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const still = () => RenderTarget.current() === RenderTarget.canvas || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)
const CSS = `${presets({ h4: ".gww .cap b,.gww .side", b4: ".gww .cap p" })}.gww{--g:10px;--e:cubic-bezier(.22,1,.36,1);container-type:inline-size;font-family:${HEAD};color:#000}.gww *{box-sizing:border-box}
.gww .tabs{position:relative;display:flex;gap:4px;width:max-content;max-width:100%;padding:5px;margin:0 0 22px;border-radius:99px;background:#ECEBF3;overflow-x:auto;scrollbar-width:none}.gww .tabs::-webkit-scrollbar{display:none}
.gww .tabs i{position:absolute;top:5px;bottom:5px;left:0;border-radius:99px;background:#000;transition:transform .55s var(--e),width .55s var(--e)}
.gww .tabs button{position:relative;flex:none;height:44px;padding:0 20px;border:0;background:none;border-radius:99px;font:inherit;font-size:17px;letter-spacing:-.03em;color:#000;cursor:pointer;transition:color .3s}.gww .tabs button[aria-pressed=true]{color:#fff}
.gww button:focus-visible,.gww a:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
.gww .wall{--m:calc(var(--a)*.625);position:relative;display:flex;gap:var(--g);height:calc(var(--m) + 140px)}
.gww .p{position:relative;flex:none;display:block;width:var(--c);height:100%;overflow:hidden;border-radius:16px;background:var(--t);color:var(--i);text-decoration:none;cursor:pointer;transition:width .8s var(--e),height .7s var(--e)}
.gww .p[data-on=true]{width:var(--a)}
.gww .pic{position:absolute;top:0;left:50%;width:var(--a);height:var(--m);margin-left:calc(var(--a)/-2);overflow:hidden;clip-path:inset(0 0 54% 0);transition:clip-path .8s var(--e)}.gww .p[data-on=true] .pic{clip-path:inset(0)}
.gww .pic>*{position:absolute;left:50%;top:50%;width:min(calc(var(--a) - 45px),calc((var(--m) - 28px)*var(--r)));height:auto;aspect-ratio:var(--r);border-radius:9px;object-fit:cover;display:block;transform:translate(-50%,-50%) scale(1.22);transition:transform .9s var(--e),opacity .5s}.gww .p[data-on=true] .pic>*{transform:translate(calc(-50% + var(--x,0)*-3px),calc(-50% + var(--y,0)*-3px))}
.gww .side{position:absolute;left:50%;bottom:22px;transform:translateX(-50%) rotate(180deg);writing-mode:vertical-rl;white-space:nowrap;transition:opacity .3s .25s}.gww .side small{display:none}.gww .p[data-on=true] .side{opacity:0;transition-delay:0s}
.gww .cap{position:absolute;left:50%;bottom:0;width:var(--a);height:140px;margin-left:calc(var(--a)/-2);padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:28px;opacity:0;transform:translateY(16px);transition:opacity .2s,transform .5s var(--e)}.gww .p[data-on=true] .cap{opacity:1;transform:none;transition:opacity .45s .28s,transform .7s .28s var(--e)}
.gww .cap b{display:flex;flex-wrap:wrap;align-items:center;gap:7px 12px;font-weight:400}.gww .cap p{margin:9px 0 0;max-width:33em;opacity:.95;text-wrap:pretty}
.gww .go{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;border:1px solid currentColor;transition:background .3s,color .3s}.gww .p:hover .go{background:var(--i);color:var(--t)}
.gww .cap small{padding:7px 12px;border:1px solid currentColor;border-radius:99px;font-size:14px;line-height:1;letter-spacing:-.01em;white-space:nowrap}
.gww .wall[data-wait=true] .p{clip-path:inset(100% 0 0 0 round 16px)}.gww .wall[data-wait=false][data-run=true] .p{animation:gwwUp .85s var(--e) both;animation-delay:calc(var(--k)*65ms)}.gww .wall[data-swap=true] .p{animation:gwwIn .7s var(--e) both;animation-delay:calc(var(--k)*35ms)}@keyframes gwwIn{from{transform:translateY(36px)}to{transform:none}}@keyframes gwwUp{from{clip-path:inset(100% 0 0 0 round 16px);transform:translateY(40px)}to{clip-path:inset(0 0 0 0 round 16px);transform:none}}
@container(max-width:700px){.gww .tabs{width:calc(100% + 20px);max-width:none;margin-right:-20px;border-radius:99px 0 0 99px}.gww .wall{--g:8px;--m:66cqw;flex-direction:column;height:auto}.gww .p,.gww .p[data-on=true]{width:100%}.gww .p{height:74px}.gww .p[data-on=true]{height:calc(66cqw + 158px)}.gww .pic{left:0;margin:0;width:100cqw;clip-path:inset(0 0 100% 0)}.gww .pic>*{width:min(calc(100cqw - 28px),calc((66cqw - 18px)*var(--r)))}
.gww .side{left:0;right:0;top:0;bottom:auto;height:74px;transform:none;writing-mode:horizontal-tb;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:0 18px}.gww .side{white-space:normal}.gww .side>span{min-width:0;line-height:1.05;text-wrap:balance}.gww .side small{display:block;flex:none;max-width:38cqw;font-size:14px;line-height:1.2;letter-spacing:-.01em;text-align:right;white-space:normal;text-wrap:balance;opacity:.8}.gww .cap{left:0;margin:0;width:100cqw;height:158px;padding:0 18px;gap:16px}.gww .cap small{padding:6px 10px;font-size:13px}.gww .go{width:48px;height:48px}}
@media(prefers-reduced-motion:reduce){.gww *{transition:none!important;animation:none!important}}`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_WorkWall({ projects = [], first = "Best of", max = 7, font, style }) {
    const list = projects || [], groups = [...(list.some((p) => p.best) ? [first] : []), ...new Set(list.map((p) => p.group).filter(Boolean))]
    const [tab, setTab] = React.useState(groups[0]), [on, setOn] = React.useState(0), [wait, setWait] = React.useState(null), [near, setNear] = React.useState(false), [bar, setBar] = React.useState([5, 0]), [shape, setShape] = React.useState({}), [swap, setSwap] = React.useState(false)
    // Measured once per picture. Measuring on every redraw could loop until React shut the section down
    const known = React.useRef({})
    const see = (k, e) => { const z = e && e.naturalWidth ? e.naturalWidth / e.naturalHeight : 0; if (z && !known.current[k]) { known.current[k] = z; setShape((o) => ({ ...o, [k]: z })) } }
    const wall = React.useRef(null), tabs = React.useRef(null), was = React.useRef(0), now = groups.includes(tab) ? tab : groups[0]
    const show = (now === first ? list.filter((p) => p.best) : list.filter((p) => p.group === now)).slice(0, max), n = show.length
    const wide = n > 2 ? "61.4cqw" : n === 2 ? "68cqw" : "100cqw", thin = n > 1 ? `calc((100cqw - ${wide} - ${n - 1}*var(--g))/${n - 1})` : "0px"
    React.useEffect(() => {
        const el = wall.current
        if (!el || still()) return
        if (el.getBoundingClientRect().top > innerHeight * 0.8) setWait(true)
        const eye = new IntersectionObserver((e) => { const x = e[e.length - 1].isIntersecting; setNear(x); x && setWait((w) => (w ? false : w)) }, { threshold: 0.15 })
        eye.observe(el)
        return () => eye.disconnect()
    }, [])
    React.useEffect(() => {
        const box = tabs.current
        if (!box) return
        const fit = () => { const b = box.querySelector("[aria-pressed=true]"); b && setBar([b.offsetLeft, b.offsetWidth]) }
        fit(); const size = new ResizeObserver(fit); [...box.children].forEach((c) => c.tagName === "BUTTON" && size.observe(c))
        return () => size.disconnect()
    }, [now, groups.length])
    React.useEffect(() => {
        const el = wall.current
        if (!el || still()) return
        el.querySelectorAll("video").forEach((v) => {
            if (near && v.closest("[data-on=true]")) { v.muted = true; if (!v.src) v.src = v.dataset.film; const q = v.play(); q && q.catch(() => {}) } else v.pause()
        })
    }, [near, on, now])
    const pick = (g, e) => { if (g === now) return; setTab(g); setOn(0); if (!still()) setSwap(true); if (!still()) setWait(false); e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: still() ? "auto" : "smooth" }) }
    const lean = (e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5) * 2); e.currentTarget.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5) * 2) }
    return (
        <div className="gww" style={{ ...style, width: "100%", ...(font && font.fontFamily ? { fontFamily: font.fontFamily } : {}) }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="tabs" ref={tabs} role="group" aria-label="Filter the work">
                <i style={{ transform: `translateX(${bar[0]}px)`, width: bar[1] }} />
                {groups.map((g) => <button key={g} type="button" aria-pressed={g === now} onClick={(e) => pick(g, e)}>{g}</button>)}
            </div>
            <div className="wall" ref={wall} key={now} data-wait={wait === true} data-run={wait === false && !swap} data-swap={swap} style={{ "--a": wide, "--c": thin }}>
                {show.map((p, i) => {
                    const pic = src(p.image)
                    return (
                        <a key={p.name + i} className="p" href={p.link || undefined} {...(/^https?:/.test(p.link || "") ? { target: "_blank", rel: "noopener" } : {})} data-on={i === on} style={{ "--t": p.tint || "#111", "--i": p.ink || "#fff", "--k": i, "--r": shape[p.name] || 1.6 }}
                            aria-label={[p.name, p.kind, p.line].filter(Boolean).join(". ")} onPointerDown={() => { was.current = on }} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} onPointerMove={lean} onFocus={() => setOn(i)}
                            onClick={(e) => { if (e.detail && was.current !== i) { e.preventDefault(); setOn(i); was.current = i } }}>
                            <span className="pic">
                                {pic && <img src={at(pic, 1024)} srcSet={/framerusercontent/.test(pic) ? [1024, 2048].map((w) => at(pic, w) + " " + w + "w").join(", ") : undefined} sizes="(max-width:809px) 100vw, 62vw" alt="" loading={swap ? "eager" : "lazy"} draggable={false} ref={(e) => see(p.name, e)} onLoad={(e) => see(p.name, e.currentTarget)} />}
                                {p.film && <video key={p.film} data-film={p.film} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" style={{ opacity: 0 }} onPlaying={(e) => { e.currentTarget.style.opacity = 1 }} />}
                            </span>
                            <span className="side"><span>{p.name}</span><small>{p.kind}</small></span>
                            <span className="cap"><span><b>{p.name}{p.kind && <small>{p.kind}</small>}</b><p>{p.line}</p></span><span className="go"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 16 16 2M5 2h11v11" /></svg></span></span>
                        </a>
                    )
                })}
            </div>
        </div>
    )
}
addPropertyControls(GW_WorkWall, {
    projects: { type: ControlType.Array, title: "Projects", maxCount: 60, control: { type: ControlType.Object, controls: { name: { type: ControlType.String, title: "Name" }, group: { type: ControlType.String, title: "Group", description: "A new group makes a new filter button" }, best: { type: ControlType.Boolean, title: "In Best of", defaultValue: false }, kind: { type: ControlType.String, title: "Label" }, line: { type: ControlType.String, title: "Text", displayTextArea: true }, link: { type: ControlType.String, title: "Page", placeholder: "/projects/name" }, image: { type: ControlType.ResponsiveImage, title: "Picture" }, film: { type: ControlType.String, title: "Film address" }, tint: { type: ControlType.Color, title: "Strip", defaultValue: "#111111" }, ink: { type: ControlType.Color, title: "Text colour", defaultValue: "#FFFFFF" } } } },
    first: { type: ControlType.String, title: "First filter", defaultValue: "Best of" },
    max: { type: ControlType.Number, title: "Most strips", min: 2, max: 9, step: 1, defaultValue: 7 },
    font: { type: ControlType.Font, title: "Font" },
})
