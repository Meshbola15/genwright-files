// @ts-nocheck
/* GenWright Studio - Folders (services)
   Five folders in a drawer. Pick a tab and that folder slides up over the last one, then its picture pops out as a print. Every print keeps its own shape, so nothing is cut off.
   On phones the folders lie on top of each other and open in place. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], b2: [BOOK, -0.02, 1.2, 28, 28, 24, 20], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const onCanvas = () => RenderTarget.current() === RenderTarget.canvas
const still = () => onCanvas() || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || "")
const at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)
const ROWS = [
    { tab: "Strategy", title: "Strategy & Positioning", text: "Give customers a clear reason to choose you. We help you define who you’re speaking to, what makes your offer valuable and how to communicate it.", list: "Positioning, Messaging, Sitemap", tint: "#0000F8", ink: "#FFFFFF" },
    { tab: "Websites", title: "Website Design & Development", text: "Give your business a website that reflects what you offer and makes the next step clear.", list: "Design, Development, CMS setup, Analytics, Basic SEO", tint: "#F95523", ink: "#000000" },
    { tab: "Landing pages", title: "Landing Pages & Conversion", text: "Make the most of the attention your campaigns bring in.", list: "Landing pages, Funnels, Campaign pages", tint: "#000000", ink: "#FFFFFF" },
    { tab: "Growth", title: "Ongoing Website Growth", text: "Keep improving your website as your business changes.", list: "New pages, Campaign updates, Improvements, Maintenance", tint: "#DDE0EE", ink: "#000000" },
    { tab: "Brand", title: "Brand & Digital Support", text: "Build a consistent identity wherever customers meet you.", list: "New brand, Visual refresh, Marketing materials", tint: "#9BA1FF", ink: "#000000" },
]
const CSS = `${presets({ h2: ".gwd .t", h5: ".gwd .tab,.gwd .li,.gwd .cap", h4: ".gwd .strip", b3: ".gwd .x" })}
.gwd{--e:cubic-bezier(.22,1,.36,1);--pop:cubic-bezier(.3,1.45,.45,1);color:#000}.gwd *{box-sizing:border-box}.gwd h3,.gwd p,.gwd ul{margin:0;padding:0}.gwd button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;cursor:pointer}
.gwd .tabs{position:relative;z-index:3;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;align-items:end;height:70px}
.gwd .tab{position:relative;height:52px;padding:4px 22px 0!important;border-radius:16px 16px 0 0;background:var(--t)!important;color:var(--i)!important;text-align:left;white-space:nowrap;transition:height .5s var(--pop)}.gwd .tab:hover{height:60px}.gwd .tab[aria-selected=true]{height:70px}
.gwd .tab::before,.gwd .tab::after{content:"";position:absolute;bottom:0;width:16px;height:16px;opacity:0;transition:opacity .15s}.gwd .tab::before{right:100%;background:radial-gradient(circle at 0 0,transparent 15.5px,var(--t) 16px)}.gwd .tab::after{left:100%;background:radial-gradient(circle at 100% 0,transparent 15.5px,var(--t) 16px)}.gwd .tab[aria-selected=true]{z-index:2}.gwd .tab[aria-selected=true]::before,.gwd .tab[aria-selected=true]::after{opacity:1;transition:opacity .2s .25s}.gwd .tab:first-child::before,.gwd .tab:last-child::after{display:none}
.gwd .tab:focus-visible,.gwd .strip:focus-visible,.gwd a:focus-visible{outline:2px solid currentColor;outline-offset:-6px}
.gwd .well{position:relative;height:clamp(540px,43vw,640px);overflow:hidden;border-radius:0 0 18px 18px}
.gwd .fo{position:absolute;inset:0;background:var(--t);color:var(--i);visibility:hidden}.gwd .fo[data-was=true]{visibility:visible;z-index:1}.gwd .fo[data-on=true]{visibility:visible;z-index:2}.gwd[data-run=true] .fo[data-on=true]{animation:gwdUp .75s var(--e) both}.gwd[data-run=true] .fo[data-was=true]{animation:gwdBack .75s var(--e) both}@keyframes gwdUp{from{transform:translateY(100%);border-radius:26px 26px 0 0}70%{border-radius:26px 26px 0 0}to{transform:none;border-radius:0}}@keyframes gwdBack{to{transform:translateY(-40px)}}
.gwd .strip{display:none}.gwd .fold,.gwd .fold>div{height:100%}.gwd .in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;height:100%;padding:44px 48px 44px}
.gwd .wo{display:flex;flex-direction:column;justify-content:space-between;gap:28px}.gwd .t{max-width:8em;text-wrap:balance}.gwd .x{margin-bottom:26px!important;max-width:24em;opacity:.95;text-wrap:pretty}.gwd .ls{list-style:none;display:flex;flex-wrap:wrap;gap:8px}.gwd .li{padding:11px 16px 9px;border:1px solid currentColor;border-radius:99px;font-size:17px!important;line-height:1}
.gwd .pr{position:relative;display:grid;place-items:center;min-width:0;perspective:1400px}.gwd .pa{--k:min(100%,calc(var(--h)*var(--r)));--h:clamp(380px,31.5vw,470px);display:block;width:var(--k);color:inherit;text-decoration:none;transform:rotate(var(--a)) rotateY(calc(var(--x,0)*5deg)) rotateX(calc(var(--y,0)*-5deg));transition:transform .7s var(--e)}.gwd .pa:hover{--a:0deg!important}
.gwd .pa img{display:block;width:100%;height:auto;aspect-ratio:var(--r);border-radius:10px;border:8px solid #FAFAFF;background:#FAFAFF;box-shadow:0 24px 60px rgba(0,0,40,.3)}.gwd .cap{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;font-size:17px!important}
.gwd[data-run=true] .fo[data-on=true] .pa{animation:gwdPop .85s .22s var(--pop) backwards}@keyframes gwdPop{from{transform:translateY(105%) rotate(13deg)}}.gwd[data-run=true] .fo[data-on=true] .t,.gwd[data-run=true] .fo[data-on=true] .x,.gwd[data-run=true] .fo[data-on=true] .li{animation:gwdIn .65s calc(.24s + var(--k,0)*50ms) var(--e) backwards}@keyframes gwdIn{from{opacity:0;transform:translateY(26px)}}
@media(max-width:1439.98px){.gwd .in{gap:44px;padding:36px 40px}}
@media(max-width:1199.98px){.gwd .tab{padding:3px 14px 0!important}.gwd .well{height:480px}.gwd .in{gap:28px;padding:30px 28px;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}.gwd .pa{--h:300px}.gwd .li,.gwd .cap{font-size:15px!important}.gwd .li{padding:9px 12px 7px}.gwd .pa img{border-width:6px}}
@media(max-width:809.98px){.gwd .tabs{display:none}.gwd .well{height:auto;overflow:visible;border-radius:0}.gwd .fo,.gwd .fo[data-on=true]{position:relative;inset:auto;visibility:visible;z-index:auto;border-radius:18px 18px 0 0;margin-top:-16px;animation:none!important}.gwd .fo:first-child{margin-top:0}.gwd .fo:last-child{border-radius:18px}
.gwd .strip{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;padding:24px 18px 34px!important;text-align:left}.gwd .fo:last-child .strip{padding-bottom:24px!important}.gwd .strip svg{flex:none;transition:transform .5s var(--e)}.gwd .fo[data-on=true] .strip{padding-bottom:12px!important}.gwd .fo[data-on=true] .strip svg{transform:rotate(45deg)}
.gwd .fold{height:auto;display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--e)}.gwd .fo[data-on=true] .fold{grid-template-rows:1fr}.gwd .fold>div{height:auto;min-height:0;overflow:hidden;visibility:hidden;transition:visibility .6s}.gwd .fo[data-on=true] .fold>div{visibility:visible}.gwd .in{display:flex;flex-direction:column-reverse;gap:24px;height:auto;padding:14px 18px 44px}.gwd .fo:last-child .in{padding-bottom:26px}.gwd .t{display:none}.gwd .wo{gap:0}.gwd .x{margin-bottom:18px!important}.gwd .pa{--k:100%;--a:0deg!important}.gwd .cap{margin-top:12px}}
@media(prefers-reduced-motion:reduce){.gwd *,.gwd *::before{animation:none!important;transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Folders({ rows = ROWS, style }) {
    const list = rows && rows.length ? rows : ROWS, n = list.length, [st, setSt] = React.useState({ on: 0, was: -1, run: false }), [shape, setShape] = React.useState({}), tabs = React.useRef(null), id = React.useId ? React.useId() : "f"
    const pick = (i) => setSt((s) => (s.on === i ? s : { on: i, was: s.on, run: !still() }))
    // On a phone a tap on the open folder closes it
    const tap = (i, e) => { const el = e.currentTarget; setSt((s) => (s.on === i ? { on: -1, was: i, run: false } : { on: i, was: s.on, run: !still() })); setTimeout(() => { const t = el.getBoundingClientRect().top; if (t < 70) scrollBy({ top: t - 84, behavior: still() ? "auto" : "smooth" }) }, 620) }
    React.useEffect(() => { const m = matchMedia("(min-width:810px)"), f = () => m.matches && setSt((s) => (s.on < 0 ? { on: 0, was: -1, run: false } : s)); m.addEventListener("change", f); return () => m.removeEventListener("change", f) }, [])
    const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (st.on + d + n) % n; pick(i); tabs.current.children[i].focus() }
    // Measured once per picture. Measuring on every redraw could loop until React shut the section down
    const known = React.useRef({})
    const see = (i, e) => { const z = e && e.naturalWidth ? e.naturalWidth / e.naturalHeight : 0; if (z && !known.current[i]) { known.current[i] = z; setShape((o) => ({ ...o, [i]: z })) } }
    const lean = (e) => { if (e.pointerType !== "mouse" || still()) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", ((e.clientX - r.left) / r.width) * 2 - 1); e.currentTarget.style.setProperty("--y", ((e.clientY - r.top) / r.height) * 2 - 1) }
    const flat = (e) => { e.currentTarget.style.setProperty("--x", 0); e.currentTarget.style.setProperty("--y", 0) }
    return (
        <div className="gwd" data-run={st.run} style={{ ...style, width: "100%", "--n": n }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="tabs" role="tablist" aria-label="Services" ref={tabs} onKeyDown={key}>{list.map((r, i) => <button key={i} type="button" role="tab" id={id + "t" + i} aria-controls={id + "p" + i} aria-selected={i === st.on} tabIndex={i === st.on ? 0 : -1} className="tab" style={{ "--t": r.tint, "--i": r.ink }} onClick={() => pick(i)}>{r.tab || r.title}</button>)}</div>
            <div className="well">{list.map((r, i) => { const pic = src(r.image), Pa = r.link ? "a" : "div"
                return <section key={i} className="fo" id={id + "p" + i} role="tabpanel" aria-labelledby={id + "t" + i} data-on={i === st.on} data-was={i === st.was} style={{ "--t": r.tint, "--i": r.ink }}>
                    <button type="button" className="strip" aria-expanded={i === st.on} onClick={(e) => tap(i, e)}><span>{r.title}</span><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M10 1v18M1 10h18" /></svg></button>
                    <div className="fold"><div><div className="in">
                        <div className="wo"><h3 className="t">{r.title}</h3><div><p className="x" style={{ "--k": 1 }}>{r.text}</p><ul className="ls">{String(r.list || "").split(",").map((s) => s.trim()).filter(Boolean).map((s, k) => <li key={k} className="li" style={{ "--k": k + 2 }}>{s}</li>)}</ul></div></div>
                        <div className="pr">{pic ? <Pa className="pa" {...(r.link ? { href: r.link, ...(/^https?:/.test(r.link) ? { target: "_blank", rel: "noopener" } : {}) } : {})} onPointerMove={lean} onPointerLeave={flat} style={{ "--r": shape[i] || 1.6, "--a": i % 2 ? "2deg" : "-2deg" }}><img src={at(pic, 1024)} srcSet={/framerusercontent/.test(pic) ? [1024, 2048].map((w) => at(pic, w) + " " + w + "w").join(", ") : undefined} sizes="(max-width:809px) 92vw, 50vw" alt={(r.image && r.image.alt) || ""} loading="lazy" draggable={false} ref={(e) => see(i, e)} onLoad={(e) => see(i, e.currentTarget)} />{r.caption ? <span className="cap"><span>{r.caption}</span>{r.link ? <svg width="15" height="15" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 13 13 1M4 1h9v9" /></svg> : null}</span> : null}</Pa> : null}</div>
                    </div></div></div>
                </section> })}</div>
        </div>
    )
}
addPropertyControls(GW_Folders, { rows: { type: ControlType.Array, title: "Services", maxCount: 6, defaultValue: ROWS, control: { type: ControlType.Object, controls: { tab: { type: ControlType.String, title: "Tab", description: "One or two words" }, title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true }, list: { type: ControlType.String, title: "Includes", displayTextArea: true, description: "Put commas between them" }, image: { type: ControlType.ResponsiveImage }, caption: { type: ControlType.String, title: "Caption" }, link: { type: ControlType.String, title: "Page" }, tint: { type: ControlType.Color, title: "Colour" }, ink: { type: ControlType.Color, title: "Text colour" } } } } })
