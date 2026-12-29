// @ts-nocheck
/* GenWright Studio - Price ranges
   Pick a kind of project and the price rolls into place. Every word and price is in the panel. Width Fill, height Auto. */
import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
// The site's own text presets: size, spacing and line height at each breakpoint
const T = { h1: [HEAD, -0.08, 0.9, 76, 76, 49, 39], h2: [HEAD, -0.08, 1, 64, 64, 41, 33], h3: [HEAD, -0.07, 1, 56, 56, 36, 29], h4: [HEAD, -0.06, 1, 34, 34, 26, 22], h5: [HEAD, -0.06, 0.9, 24, 20, 18, 18], h6: [HEAD, -0.03, 1.3, 18, 18, 14, 16], b3: [BOOK, -0.02, 1.3, 24, 24, 16, 18], b4: [BOOK, 0, 1.3, 18, 14, 14, 14] }
const presets = (map) => [["", 3], ["@media(max-width:1439.98px)", 4], ["@media(max-width:1199.98px)", 5], ["@media(max-width:809.98px)", 6]].map(([q, n]) => { const r = Object.entries(map).map(([k, s]) => s + "{" + (q ? "" : `font-family:${T[k][0]};font-weight:400;letter-spacing:${T[k][1]}em;line-height:${T[k][2]};`) + `font-size:${T[k][n]}px}`).join(""); return q ? q + "{" + r + "}" : r }).join("")
const KINDS = [
    { name: "Landing page", price: "Up to $2,000", text: "One page built around one offer.", points: "Designed for desktop, tablet and phone\nBuilt and launched in Framer\nAnalytics, basic SEO and testing\nQuicker than a full website" },
    { name: "Full website", price: "$5,000–$7,000", text: "All the pages your business needs, planned and written as one site.", points: "Strategy, messaging and sitemap\nDesign and development\nA CMS, so your team can edit it\nUsually four to six weeks" },
    { name: "Custom system", price: "After a call", text: "Software built around how your team works.", points: "Customers, jobs, stock or invoices in one place\nRepeat work done for you\nA proposal with the price and the timing\nUsually longer than a website" },
]
const lines = (p) => (Array.isArray(p) ? p : String(p || "").split("\n")).map((x) => x.trim()).filter(Boolean)
const CSS = `${presets({ h1: ".gwr .num", h4: ".gwr .pick button", h5: ".gwr .go", b3: ".gwr h3", b4: ".gwr li,.gwr .ft p" })}.gwr{container-type:inline-size}.gwr *{box-sizing:border-box}.gwr .in{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr);background:#070707;color:#fff;border-radius:16px;overflow:hidden}
.gwr .pick{display:flex;flex-direction:column;padding:14px;gap:6px;border-right:1px solid rgba(255,255,255,.14)}.gwr .pick button{position:relative;flex:1;min-height:104px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding:20px;border:0;border-radius:9px;background:none;color:#fff;text-align:left;cursor:pointer;transition:background .35s,color .35s}.gwr .pick button:hover{background:rgba(255,255,255,.08)}.gwr .pick button[aria-pressed=true]{background:#0000F8}.gwr .pick svg{flex:none;opacity:0;transform:translate(-10px,10px);transition:.45s cubic-bezier(.22,1,.36,1)}.gwr .pick button[aria-pressed=true] svg{opacity:1;transform:none}
.gwr button:focus-visible,.gwr a:focus-visible{outline:2px solid #fff;outline-offset:3px}
.gwr .out{display:flex;flex-direction:column;justify-content:space-between;gap:44px;padding:clamp(24px,3cqw,44px);min-height:clamp(420px,42cqw,560px)}
.gwr .num{display:flex;height:1.04em;overflow:hidden;line-height:1.04!important;white-space:pre;font-variant-numeric:tabular-nums}.gwr .num span{display:block;animation:gwrIn .7s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--k)*28ms)}.gwr .num .dg{animation:gwrRoll 1.15s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(var(--k)*28ms)}.gwr .dg i{display:block;font-style:normal;height:1.04em}
@keyframes gwrIn{from{transform:translateY(105%)}}@keyframes gwrRoll{from{transform:translateY(0)}to{transform:translateY(calc(var(--d)*-1.04em))}}
.gwr h3{margin:0 0 20px;max-width:22em;font-weight:400}.gwr ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.gwr li{padding:13px 0;border-top:1px solid rgba(255,255,255,.18);animation:gwrUp .6s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(.15s + var(--k)*55ms)}@keyframes gwrUp{from{opacity:0;transform:translateY(14px)}}
.gwr .go{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;height:48px;padding:0 24px;border-radius:99px;background:#fff;color:#000;text-decoration:none;--f:#0000F8;--h:#fff}.gwr .go{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwr .go::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwr .go:hover::before,.gwr .go:focus-visible::before{transform:none}.gwr .go:hover,.gwr .go:focus-visible{color:var(--h)}.gwr .ft{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}.gwr .ft p{margin:0;color:rgba(255,255,255,.66)}
@container(max-width:820px){.gwr .in{grid-template-columns:1fr}.gwr .pick{border-right:0;border-bottom:1px solid rgba(255,255,255,.14)}.gwr .pick button{min-height:62px;align-items:center;padding:14px 18px}.gwr .out{min-height:0;gap:34px}}@container(max-width:520px){.gwr ul{grid-template-columns:1fr}.gwr .out{padding:28px 20px 24px}}
@media(prefers-reduced-motion:reduce){.gwr *{transition:none!important;animation-duration:.01s!important;animation-delay:0s!important}}`
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1320
 */
export default function GW_PriceRanges({ kinds = KINDS, start = 2, button = "Start a project", link = "#form", note = "You get the exact price in a proposal before any work starts.", style }) {
    const [on, setOn] = React.useState(Math.min(kinds.length, Math.max(1, start)) - 1), k = kinds[on] || kinds[0]
    return (
        <div className="gwr" style={{ ...style, width: "100%" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="in">
                <div className="pick" role="group" aria-label="Kind of project">{kinds.map((x, i) => <button key={i} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.name}<svg width="22" height="22" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 16 16 2M5 2h11v11" /></svg></button>)}</div>
                <div className="out" aria-live="polite">
                    <div className="num" key={on} role="text" aria-label={k.price}>{[...k.price].map((c, i) => (/\d/.test(c) ? <span key={i} className="dg" aria-hidden="true" style={{ "--k": i, "--d": +c }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}</span> : <span key={i} aria-hidden="true" style={{ "--k": i }}>{c}</span>))}</div>
                    <div key={"t" + on}><h3>{k.text}</h3><ul>{lines(k.points).map((p, i) => <li key={i} style={{ "--k": i }}>{p}</li>)}</ul></div>
                    <div className="ft"><a className="go" href={link}>{button}<svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 16 16 2M5 2h11v11" /></svg></a><p>{note}</p></div>
                </div>
            </div>
        </div>
    )
}
addPropertyControls(GW_PriceRanges, {
    kinds: { type: ControlType.Array, title: "Projects", maxCount: 5, defaultValue: KINDS, control: { type: ControlType.Object, controls: { name: { type: ControlType.String }, price: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true }, points: { type: ControlType.String, title: "Included, one per line", displayTextArea: true } } } },
    start: { type: ControlType.Number, title: "Open first", min: 1, max: 5, step: 1, defaultValue: 2 },
    button: { type: ControlType.String, title: "Button", defaultValue: "Start a project" },
    link: { type: ControlType.String, title: "Button link", defaultValue: "#form" },
    note: { type: ControlType.String, title: "Note", displayTextArea: true, defaultValue: "You get the exact price in a proposal before any work starts." },
})
