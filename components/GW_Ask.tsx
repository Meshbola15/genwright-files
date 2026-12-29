// @ts-nocheck
/* GenWright Studio - Ask
   Questions and answers as a conversation. Pick a question and the answer comes back in the thread. Width Fill, height Auto. */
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
const LIST = [{ q: "How long does a project take?", a: "Most website projects take around four to six weeks." }, { q: "How much does a project cost?", a: "A landing page costs up to $2,000." }]
const CSS = `${presets({ h5: ".gwq .q,.gwq .who b", b4: ".gwq .msg,.gwq .who span,.gwq .ft a" })}
.gwq{display:grid;grid-template-columns:5fr 7fr;gap:60px;align-items:start;color:#000}.gwq *{box-sizing:border-box}.gwq p{margin:0}
.gwq .qs{display:flex;flex-direction:column;align-items:flex-start;gap:8px}.gwq .q{padding:18px 20px 14px;border:1px solid rgba(0,0,0,.2);border-radius:22px 22px 22px 4px;background:none;color:#000;text-align:left;cursor:pointer;line-height:1!important;transition:background .3s,color .3s,border-color .3s,transform .5s cubic-bezier(.22,1,.36,1),opacity .3s}.gwq .q:hover{background:#0000F8;border-color:#0000F8;color:#fff;transform:translateX(10px)}.gwq .q[data-asked=true]{color:rgba(0,0,0,.5);border-color:rgba(0,0,0,.1);background:#ECEBF3}.gwq .q[data-asked=true]:hover{color:#fff;background:#0000F8}.gwq .q:focus-visible,.gwq a:focus-visible,.gwq .th:focus-visible{outline:2px solid #0000F8;outline-offset:3px}
.gwq .box{display:flex;flex-direction:column;height:710px;border-radius:18px;background:#ECEBF3;overflow:hidden}
.gwq .who{display:flex;align-items:center;gap:14px;padding:20px 24px;border-bottom:1px solid rgba(0,0,0,.1)}.gwq .who img,.gwq .who i{width:52px;height:52px;border-radius:50%;object-fit:cover;object-position:50% 18%;background:#0000F8;flex:none}.gwq .who b{display:block;font-weight:400}.gwq .who span{display:block;margin-top:5px;color:rgba(0,0,0,.6)}
.gwq .th{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:26px 24px 10px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.2) transparent}.gwq .th::before{content:"";margin-top:auto}
.gwq .msg{max-width:min(30em,86%);padding:15px 19px 16px;border-radius:20px;text-wrap:pretty}.gwq .me{align-self:flex-end;background:#0000F8;color:#fff;border-bottom-right-radius:4px;transform-origin:100% 100%;margin-top:14px}.gwq .us{align-self:flex-start;background:#FAFAFF;border-bottom-left-radius:4px;transform-origin:0 100%}.gwq .msg[data-new=true]{animation:gwqP .55s cubic-bezier(.3,1.5,.4,1) both}@keyframes gwqP{from{opacity:0;transform:translateY(24px) scale(.7)}}
.gwq .dots{display:flex;gap:5px;padding:20px 19px}.gwq .dots i{width:8px;height:8px;border-radius:50%;background:#0000F8;animation:gwqD 1s infinite calc(var(--k)*.14s)}@keyframes gwqD{0%,60%,100%{transform:none;opacity:.35}30%{transform:translateY(-6px);opacity:1}}
.gwq .ft{display:flex;gap:8px;padding:14px 20px 20px;flex-wrap:wrap}.gwq .ft a{flex:1 1 auto;text-align:center;padding:14px 20px;border-radius:99px;text-decoration:none;color:#000;border:1px solid rgba(0,0,0,.25);--f:#000;--h:#fff}.gwq .ft a:first-child{background:#000;border-color:#000;color:#fff;--f:#FAFAFF;--h:#000}.gwq .ft a{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwq .ft a::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwq .ft a:hover::before,.gwq .ft a:focus-visible::before{transform:none}.gwq .ft a:hover,.gwq .ft a:focus-visible{color:var(--h)}
.gwq .all{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:1199.98px){.gwq{gap:30px}.gwq .box{height:600px}.gwq .q{padding:15px 17px 12px}}
@media(max-width:809.98px){.gwq{display:flex;flex-direction:column;align-items:stretch;gap:14px}.gwq .box{order:-1;height:520px}.gwq .qs{flex-direction:row;overflow-x:auto;margin:0 -20px;padding:2px 20px 10px;scrollbar-width:none;scroll-snap-type:x proximity}.gwq .qs::-webkit-scrollbar{display:none}.gwq .q{flex:none;max-width:250px;min-height:66px;scroll-snap-align:center;font-size:16px}.gwq .q:hover{transform:none}.gwq .who{padding:16px 16px}.gwq .th{padding:18px 14px 8px}.gwq .ft{padding:10px 14px 14px}.gwq .ft a{padding:13px 12px}}
@media(prefers-reduced-motion:reduce){.gwq *{animation:none!important;transition:none!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_Ask({ questions = LIST, open = "1", name = "Meshack at GenWright", note = "Pick a question to see the answer", photo, book = "Book a 15-min intro", bookLink = "https://cal.com/genwright/15min-intro-call", email = "hello@genwright.studio", style }) {
    const list = questions || [], first = [...new Set(String(open).split(",").map((n) => parseInt(n, 10) - 1).filter((n) => n >= 0 && n < list.length))]
    const [log, setLog] = React.useState(() => first.map((i) => ({ i, s: "done", old: true }))), [asked, setAsked] = React.useState(first), th = React.useRef(null), t = React.useRef([])
    React.useEffect(() => () => t.current.forEach(clearTimeout), [])
    React.useEffect(() => { const e = th.current; if (!e || log.every((m) => m.old)) { if (e) e.scrollTop = e.scrollHeight; return } e.scrollTo({ top: e.scrollHeight, behavior: still() ? "auto" : "smooth" }) }, [log])
    const ask = (i, e) => {
        setAsked((a) => (a.includes(i) ? a : [...a, i])); const k = Date.now()
        if (still()) { setLog((l) => [...l, { i, k, s: "done" }]); return }
        setLog((l) => [...l.map((m) => (m.s === "done" ? m : { ...m, s: "done" })), { i, k, s: "asked" }].slice(-8))
        const to = (s, ms) => t.current.push(setTimeout(() => setLog((l) => l.map((m) => (m.k === k && m.s !== "done" ? { ...m, s } : m))), ms))
        to("typing", 420); to("done", 420 + Math.min(1500, 700 + (list[i].a || "").length * 2))
        if (innerWidth < 810 && e) e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
    }
    return (
        <div className="gwq" style={{ ...style, width: "100%", position: "relative" }}><style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="qs" role="group" aria-label="Questions">{list.map((x, i) => <button key={i} type="button" className="q" data-asked={asked.includes(i)} onClick={(e) => ask(i, e)}>{x.q}</button>)}</div>
            <div className="box">
                <div className="who">{src(photo) ? <img src={at(src(photo), 512)} alt="" /> : <i />}<div><b>{name}</b><span>{note}</span></div></div>
                <div className="th" ref={th} role="log" aria-live="polite" tabIndex={0} aria-label="Answers">{log.map((m, n) => { const x = list[m.i]; if (!x) return null; return <React.Fragment key={m.k || "f" + m.i}><p className="msg me" data-new={!m.old}>{x.q}</p>{m.s === "typing" ? <div className="msg us dots" aria-hidden="true">{[0, 1, 2].map((d) => <i key={d} style={{ "--k": d }} />)}</div> : m.s === "done" ? <p className="msg us" data-new={!m.old}>{x.a}</p> : null}</React.Fragment> })}</div>
                <div className="ft"><a href={bookLink} target="_blank" rel="noopener">{book}</a><a href={"mailto:" + email}>{email}</a></div>
            </div>
            <dl className="all">{list.map((x, i) => <React.Fragment key={i}><dt>{x.q}</dt><dd>{x.a}</dd></React.Fragment>)}</dl>
        </div>
    )
}
addPropertyControls(GW_Ask, {
    questions: { type: ControlType.Array, title: "Questions", maxCount: 20, defaultValue: LIST, control: { type: ControlType.Object, controls: { q: { type: ControlType.String, title: "Question", displayTextArea: true }, a: { type: ControlType.String, title: "Answer", displayTextArea: true } } } },
    open: { type: ControlType.String, title: "Starts with", defaultValue: "1", description: "Question numbers already answered, like 5, 9." }, name: { type: ControlType.String, title: "Name", defaultValue: "Meshack at GenWright" }, note: { type: ControlType.String, title: "Note", defaultValue: "Pick a question to see the answer" }, photo: { type: ControlType.ResponsiveImage, title: "Photo" },
    book: { type: ControlType.String, title: "Button", defaultValue: "Book a 15-min intro" }, bookLink: { type: ControlType.String, title: "Button link", defaultValue: "https://cal.com/genwright/15min-intro-call" }, email: { type: ControlType.String, title: "Email", defaultValue: "hello@genwright.studio" },
})
