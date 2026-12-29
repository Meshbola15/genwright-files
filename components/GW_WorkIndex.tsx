// @ts-nocheck
/* GenWright Studio - Work index
   Every project, filtered by kind, as large pictures or as a list. Cards move to their new place when the filter changes. A new Group makes its own filter button. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const quiet = () => RenderTarget.current() === RenderTarget.canvas || matchMedia("(prefers-reduced-motion: reduce)").matches
const src = (f) => (!f ? "" : typeof f === "string" ? f : f.src || f.url || ""), at = (u, w) => (/framerusercontent\.com\/images\//.test(u) && !/\.(gif|svg)/.test(u) ? u.split("?")[0] + "?scale-down-to=" + w : u)
const E = "cubic-bezier(.22,1,.36,1)"
const CSS = `.gwx{container-type:inline-size;color:#000}.gwx *{box-sizing:border-box}.gwx p,.gwx h3{margin:0}${presets({ h5: ".gwx .bar button,.gwx .go", h4: ".gwx .g h3", h3: ".gwx .l h3", b4: ".gwx p,.gwx small" })}
.gwx .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:34px}.gwx .seg{position:relative;display:flex;gap:4px;padding:5px;border-radius:99px;background:#ECEBF3;max-width:100%;overflow-x:auto;scrollbar-width:none}.gwx .seg::-webkit-scrollbar{display:none}.gwx .seg button{position:relative;flex:none;height:44px;padding:0 20px;border:0;border-radius:99px;background:none;color:#000;font-size:18px!important;letter-spacing:-.04em;cursor:pointer;transition:color .3s}.gwx .seg button[aria-pressed=true]{color:#fff}.gwx .seg sup{font-size:12px;margin-left:3px;opacity:.6;letter-spacing:0;line-height:0}.gwx .seg i{position:absolute;left:0;top:5px;bottom:5px;border-radius:99px;background:#000;transition:transform .55s ${E},width .55s ${E}}
.gwx a{color:inherit;text-decoration:none;display:block}.gwx a:focus-visible,.gwx button:focus-visible{outline:2px solid #0000F8;outline-offset:4px}
.gwx .g,.gwx .l{overflow-anchor:none}.gwx .g{--gap:20px;display:flex;flex-wrap:wrap;gap:var(--gap)}.gwx .g a{position:relative;--n:var(--n3);--s:var(--s3);flex:none;width:calc((100% - (var(--n) - 1)*var(--gap))*var(--r)/var(--s) - .02px);border-radius:16px;overflow:hidden;isolation:isolate}.gwx .g a::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:16px;background:var(--t);transform:translateY(101%);transition:transform .6s ${E}}.gwx .g a:hover::before,.gwx .g a:focus-visible::before{transform:none}
.gwx .pic{position:relative;display:block;aspect-ratio:var(--r);overflow:hidden;border-radius:16px;background:var(--t);transition:border-radius .5s ${E}}.gwx .pic>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block;transition:transform 1.1s ${E},opacity .4s}.gwx .pic video{opacity:0;object-fit:contain;background:var(--t)}.gwx .g a:hover .pic{border-radius:16px 16px 0 0}
.gwx .cp{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 18px;align-items:start;padding:18px 0 22px;transition:padding .5s ${E},color .3s}.gwx .g a:hover .cp,.gwx .g a:focus-visible .cp{padding-left:20px;padding-right:20px;color:var(--i)}.gwx .cp p{grid-column:1/-1;max-width:34em;opacity:.6;transition:opacity .3s}.gwx .g a:hover p{opacity:.95}.gwx small{padding:7px 12px;border:1px solid currentColor;border-radius:99px;font-size:14px!important;line-height:1;white-space:nowrap}
.gwx .mr{display:block;margin:26px auto 0;height:56px;padding:0 30px;border:1px solid #000;border-radius:99px;background:none;color:#000;font:400 17px/1 ${HEAD};letter-spacing:-.02em;cursor:pointer;--f:#000;--h:#fff}.gwx .mr{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwx .mr::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwx .mr:hover::before,.gwx .mr:focus-visible::before{transform:none}.gwx .mr:hover,.gwx .mr:focus-visible{color:var(--h)}
.gwx .l{border-top:1px solid rgba(0,0,0,.16)}.gwx .l a{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.8fr) auto;align-items:center;gap:24px;padding:20px 0;border-bottom:1px solid rgba(0,0,0,.16);transition:padding .5s ${E},color .3s;isolation:isolate}.gwx .l a::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--t);transform:scaleY(0);transition:transform .45s ${E}}.gwx .l a:hover::before,.gwx .l a:focus-visible::before{transform:none}.gwx .l a:hover,.gwx .l a:focus-visible{color:var(--i);padding-left:24px;padding-right:24px}.gwx .l p{opacity:.65}.gwx .l a:hover p{opacity:.95}
.gwx .fl{position:fixed;left:0;top:0;z-index:5;width:380px;aspect-ratio:16/10;border-radius:12px;overflow:hidden;pointer-events:none;opacity:0;scale:.86;transition:opacity .25s,scale .45s ${E};box-shadow:0 24px 60px rgba(0,0,30,.28)}.gwx .fl[data-on=true]{opacity:1;scale:1}.gwx .fl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;opacity:0;transition:opacity .2s}.gwx .fl img[data-on=true]{opacity:1}
@container(max-width:900px){.gwx .g a{--n:var(--n2);--s:var(--s2)}.gwx .l a{grid-template-columns:minmax(0,1fr) auto}.gwx .l p{display:none}}
@container(max-width:600px){.gwx .g{--gap:12px}.gwx .g a{--n:1;--s:var(--r)}.gwx .bar{margin-bottom:22px;gap:12px}.gwx .fl{display:none}.gwx .seg button{padding:0 16px;font-size:16px!important}}
@media(prefers-reduced-motion:reduce){.gwx *,.gwx *::before{transition:none!important}}`
// Rows of two and three by turns, never one picture alone at the end. Every picture in a row gets the same height and keeps its own shape.
const rows = (n) => { const o = []; let left = n, two = true; while (left > 0) { let k = Math.min(left, two ? 2 : 3); if (left - k === 1 && left > 2) k = k === 2 ? 3 : 2; o.push(k); left -= k; two = k === 3 } return o }
const pairs = (n) => { const o = []; for (let i = 0; i < n; i += 2) o.push(Math.min(2, n - i)); return o }
const spread = (sizes, R, alone) => { const o = []; let i = 0; sizes.forEach((k) => { const part = R.slice(i, i + k), sum = part.reduce((a, b) => a + b, 0); part.forEach(() => o.push([k, k === 1 ? Math.max(sum, alone) : sum])); i += k }); return o }
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_WorkIndex({ projects = [], all = "All", limit = 0, more = "Show all", style }) {
    const [tab, setTab] = React.useState(all), [view, setView] = React.useState("Pictures"), [bars, setBars] = React.useState([[5, 0], [5, 0]]), [hot, setHot] = React.useState(-1), [full, setFull] = React.useState(false)
    const root = React.useRef(null), was = React.useRef(null), fl = React.useRef(null), got = React.useRef(new Map()), list = projects || [], groups = [all, ...new Set(list.map((p) => p.group).filter(Boolean))], now = groups.includes(tab) ? tab : all, pool = now === all ? [...list.filter((p) => !p.above), ...list.filter((p) => p.above)] : list.filter((p) => p.group === now), short = now === all && limit > 0 && !full && view === "Pictures" && pool.length > limit, show = short ? pool.slice(0, limit) : pool, [shape, setShape] = React.useState({}), R = show.map((p) => shape[p.name] || 1.6), wide = spread(rows(show.length), R, 2.2), mid = spread(pairs(show.length), R, 0)
    // Measured once per picture. Measuring on every redraw could loop until React shut the section down
    const known = React.useRef({})
    const measure = (k, e) => { const z = e && e.naturalWidth ? e.naturalWidth / e.naturalHeight : 0; if (z && !known.current[k]) { known.current[k] = z; setShape((o) => ({ ...o, [k]: z })) } }
    const mark = () => { if (quiet()) return; was.current = new Map([...root.current.querySelectorAll("[data-id]")].map((e) => [e.dataset.id, e.getBoundingClientRect()])); was.current.bar = root.current.querySelector(".bar").getBoundingClientRect().top }
    React.useLayoutEffect(() => {
        const old = was.current; was.current = null
        if (!old) return
        // The filter bar stays where it was clicked, even when the new list is much shorter
        const slip = root.current.querySelector(".bar").getBoundingClientRect().top - old.bar
        if (Math.abs(slip) > 1) scrollBy({ top: slip, behavior: "instant" })
        // Clicking again before the last move has finished: stop that one first, or places are measured wrong
        root.current.querySelectorAll("[data-id]").forEach((e) => e.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel()))
        root.current.querySelectorAll("[data-id]").forEach((e, i) => {
            const b = e.getBoundingClientRect(), a = old.get(e.dataset.id), o = { duration: 750, easing: E, delay: Math.min(i, 10) * 22, fill: "backwards" }
            if (b.top > innerHeight + 200) return
            if (a && Math.abs(a.top - b.top) < innerHeight * 1.5) e.animate([{ transformOrigin: "0 0", transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transformOrigin: "0 0", transform: "none" }], o)
            else e.animate([{ transform: "translateY(44px)" }, { transform: "none" }], o) // solid from the first frame, so the list is never empty
        })
    }, [now, view, full])
    React.useEffect(() => {
        const segs = [...root.current.querySelectorAll(".seg")], fit = () => setBars(segs.map((s) => { const b = s.querySelector("[aria-pressed=true]"); return b ? [b.offsetLeft, b.offsetWidth] : [5, 0] }))
        fit(); const ro = new ResizeObserver(fit); segs.forEach((s) => [...s.querySelectorAll("button")].forEach((b) => ro.observe(b)))
        return () => ro.disconnect()
    }, [now, view, groups.length])
    React.useEffect(() => {
        if (quiet()) return
        const eye = new IntersectionObserver((a) => a.forEach((x) => { if (!x.isIntersecting) return; eye.unobserve(x.target); x.target.animate([{ clipPath: "inset(0 0 100% 0 round 16px)" }, { clipPath: "inset(0 0 0 0 round 16px)" }], { duration: 1000, easing: E }) }), { threshold: 0.12 })
        root.current.querySelectorAll(".g .pic").forEach((e) => e.getBoundingClientRect().top > innerHeight && eye.observe(e))
        return () => eye.disconnect()
    }, [now, view])
    // Pictures of a kind of work start loading when the pointer reaches its button
    const warm = (g) => { const k = g === all ? [] : list.filter((p) => p.group === g), w = spread(rows(k.length), k.map((p) => shape[p.name] || 1.6), 2.2); k.slice(0, 5).forEach((p, i) => { const u = src(p.image); if (!u || got.current.has(g + p.name)) return; const m = new Image(); m.sizes = w[i][0] < 3 ? "50vw" : "34vw"; if (/framerusercontent/.test(u)) m.srcset = [1024, 2048].map((x) => at(u, x) + " " + x + "w").join(", "); m.src = at(u, 1024); got.current.set(g + p.name, m) }) }
    const film = (e, on) => { const v = e.currentTarget.querySelector("video"); if (!v || quiet()) return; if (on) { v.muted = true; if (!v.src) v.src = v.dataset.film; const q = v.play(); q && q.catch(() => {}) } else { v.pause(); v.style.opacity = 0 } }
    const follow = (e) => { if (e.pointerType !== "mouse" || !fl.current) return; fl.current.style.transform = `translate(${Math.min(innerWidth - 400, e.clientX + 28)}px,${Math.max(12, Math.min(innerHeight - 250, e.clientY - 120))}px)` }
    const seg = (name, items, val, set, k, count) => <div className="seg" role="group" aria-label={name}><i style={{ transform: `translateX(${bars[k][0]}px)`, width: bars[k][1] }} />{items.map((g) => <button key={g} type="button" aria-pressed={g === val} onPointerEnter={() => count && warm(g)} onFocus={() => count && warm(g)} onClick={() => { if (g === val) return; mark(); setHot(-1); set(g) }}>{g}{count && <sup>{g === all ? list.length : list.filter((p) => p.group === g).length}</sup>}</button>)}</div>
    return (
        <div className="gwx" ref={root} style={{ ...style, width: "100%" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="bar">{seg("Kind of work", groups, now, setTab, 0, true)}{seg("Layout", ["Pictures", "List"], view, setView, 1)}</div>
            {view === "Pictures" ? (
                <div className="g">{show.map((p, i) => <a key={p.name} data-id={p.name} href={p.link || undefined} {...(/^https?:/.test(p.link || "") ? { target: "_blank", rel: "noopener" } : {})} style={{ "--r": R[i], "--n3": wide[i][0], "--s3": wide[i][1], "--n2": mid[i][0], "--s2": mid[i][1], "--t": p.tint || "#111", "--i": p.ink || "#fff" }} onPointerEnter={(e) => film(e, true)} onPointerLeave={(e) => film(e, false)}>
                    <span className="pic">{src(p.image) && <img src={at(src(p.image), 1024)} srcSet={/framerusercontent/.test(src(p.image)) ? [1024, 2048].map((w) => at(src(p.image), w) + " " + w + "w").join(", ") : undefined} sizes={wide[i][0] < 3 ? "50vw" : "34vw"} alt={p.name} ref={(e) => measure(p.name, e)} onLoad={(e) => measure(p.name, e.currentTarget)} loading={i < 2 || now !== all ? "eager" : "lazy"} decoding={now !== all ? "sync" : "auto"} />}{p.film && <video data-film={p.film} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" onPlaying={(e) => { e.currentTarget.style.opacity = 1 }} />}</span>
                    <span className="cp"><h3>{p.name}</h3>{p.kind && <small>{p.kind}</small>}<p>{p.line}</p></span></a>)}</div>
            ) : (
                <div className="l" onPointerMove={follow} onPointerLeave={() => setHot(-1)}>{show.map((p, i) => <a key={p.name} data-id={p.name} href={p.link || undefined} {...(/^https?:/.test(p.link || "") ? { target: "_blank", rel: "noopener" } : {})} style={{ "--t": p.tint || "#111", "--i": p.ink || "#fff" }} onPointerEnter={() => setHot(i)}><h3>{p.name}</h3><p>{p.line}</p>{p.kind && <small>{p.kind}</small>}</a>)}<div className="fl" ref={fl} data-on={hot >= 0} aria-hidden="true">{show.map((p, i) => src(p.image) && <img key={p.name} src={at(src(p.image), 1024)} alt="" loading="lazy" data-on={i === hot} />)}</div></div>
            )}
            {short ? <button type="button" className="mr" onClick={() => { mark(); setFull(true) }}>{more} {pool.length}</button> : null}
        </div>
    )
}
addPropertyControls(GW_WorkIndex, {
    projects: { type: ControlType.Array, title: "Projects", maxCount: 80, control: { type: ControlType.Object, controls: { name: { type: ControlType.String, title: "Name" }, group: { type: ControlType.String, title: "Group", description: "A new group makes a new filter button" }, kind: { type: ControlType.String, title: "Label" }, line: { type: ControlType.String, title: "Text", displayTextArea: true }, link: { type: ControlType.String, title: "Page", placeholder: "/projects/name" }, image: { type: ControlType.ResponsiveImage, title: "Picture" }, film: { type: ControlType.String, title: "Film address" }, above: { type: ControlType.Boolean, title: "On the wheel", description: "Shown after the others when everything is listed", defaultValue: false }, tint: { type: ControlType.Color, title: "Colour", defaultValue: "#111111" }, ink: { type: ControlType.Color, title: "Text colour", defaultValue: "#FFFFFF" } } } },
    all: { type: ControlType.String, title: "First filter", defaultValue: "All" }, limit: { type: ControlType.Number, title: "Show first", min: 0, max: 40, step: 1, defaultValue: 0 }, more: { type: ControlType.String, title: "Button", defaultValue: "Show all" },
})
