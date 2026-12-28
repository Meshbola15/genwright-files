// @ts-nocheck
/* GenWright Studio · System modules
   Five things you build, each with a small working piece. Width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// The font picked in the panel, or the site's own two. Sizes stay with the component.
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const face = (f, d = HEAD) => ({ fontFamily: (f && f.fontFamily) || d })

const ITEMS = [
    { title: "Scheduling & dispatch", text: "Jobs, people and vehicles on one board. Move something and everyone affected sees the new plan." },
    { title: "Stock & assets", text: "What you have, where it is and when it runs short. Reorders raise themselves." },
    { title: "Field & mobile apps", text: "Drivers, engineers and yard teams finish the job on their phone. The office stops ringing to ask." },
    { title: "Automations", text: "The reminders, copies and follow-ups that depend on somebody remembering." },
    { title: "Reporting", text: "Numbers that come straight from the work, so nobody builds the Monday spreadsheet." },
]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_SystemModules({ items = ITEMS, font, style }) {
    const box = React.useRef(null)
    React.useEffect(() => mountStage(box.current, { items: ITEMS.map((d, i) => [(items[i] || d).title, (items[i] || d).text]) }), [JSON.stringify(items)])
    return <div ref={box} style={{ ...style, width: "100%", ...face(font) }} />
}

addPropertyControls(GW_SystemModules, {
    items: { type: ControlType.Array, title: "Items (keep the order)", maxCount: 5, defaultValue: ITEMS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true } } } },
    font: { type: ControlType.Font, title: "Font" },
})

function mountStage(el, o) {
  const items = (o && o.items) || [
    ['Scheduling & dispatch', 'Jobs, people and vehicles on one board. Move something and everyone affected sees the new plan.'],
    ['Stock & assets', 'What you have, where it is and when it runs short. Reorders raise themselves.'],
    ['Field & mobile apps', 'Drivers, engineers and yard teams finish the job on their phone. The office stops ringing to ask.'],
    ['Automations', 'The reminders, copies and follow-ups that depend on somebody remembering.'],
    ['Reporting', 'Numbers that come straight from the work, so nobody builds the Monday spreadsheet.'],
  ];
  el.innerHTML = `<style>
.gws{container-type:inline-size;letter-spacing:-.03em;color:#111}.gws *{box-sizing:border-box;min-width:0}.gws button{font:inherit;letter-spacing:inherit;color:inherit;cursor:pointer}
.gws .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:clamp(24px,6cqw,90px);align-items:stretch}
.gws .l{display:flex;flex-direction:column;justify-content:center}
.gws .i{border:0;background:none;padding:13px 0;text-align:left;width:100%;font-size:clamp(25px,2.9cqw,34px);line-height:1;letter-spacing:-.06em;color:#8b8b93;transition:color .25s}.gws .i:hover{color:#444}.gws .i[aria-expanded=true]{color:#111}
.gws .d{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.8,.2,1)}.gws .d.on{grid-template-rows:1fr}.gws .d p{overflow:hidden;margin:0;font-size:18px;line-height:1.35;letter-spacing:-.02em;color:#62626a;max-width:27em}.gws .d.on p{padding-bottom:14px}
.gws .s{position:relative;border-radius:12px;min-height:620px;overflow:hidden;transition:background-color .5s;display:grid}
.gws .p{grid-area:1/1;padding:clamp(18px,4cqw,44px);display:grid;align-content:center;opacity:0;visibility:hidden;transform:translateY(26px) scale(.98);transition:opacity .4s,transform .55s cubic-bezier(.2,.8,.2,1),visibility 0s .4s}.gws .p.on{opacity:1;visibility:visible;transform:none;transition-delay:.08s,.08s,0s}
.gws .hint{margin:18px 0 0;font-size:15px;opacity:.8}.gws :focus-visible{outline:2px solid currentColor;outline-offset:3px}
.gws .p.bd{padding:0;align-content:stretch;grid-template-rows:auto auto minmax(max-content,1fr) auto;color:#fff;--lb:clamp(96px,17cqw,138px);--pd:clamp(16px,2.6cqw,28px)}
.gws .b0{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:var(--pd) var(--pd) 16px}.gws .b0 h5{margin:0;font-weight:400;font-size:clamp(26px,3cqw,36px);line-height:1;letter-spacing:-.06em}.gws .b0 span{display:block;margin-top:7px;font-size:15px;opacity:.85}
.gws .fix{flex:none;height:46px;padding:0 20px;border-radius:99px;border:0;background:#FFCF27;color:#111!important;font-size:16px!important;white-space:nowrap;transition:background-color .25s,transform .25s}.gws .fix:hover{background:#fff}.gws .fix:active{transform:scale(.95)}
.gws .ax{position:relative;height:26px;margin:0 var(--pd) 0 calc(var(--pd) + var(--lb));font-size:13px;font-variant-numeric:tabular-nums}.gws .ax i{position:absolute;font-style:normal;opacity:.75;transform:translateX(-50%)}.gws .ax i:first-child{transform:none}.gws .ax i:last-child{transform:translateX(-100%)}
.gws .rows{position:relative;margin:0 var(--pd);display:grid;grid-template-rows:repeat(6,minmax(62px,1fr))}.gws .rw{display:flex;flex-direction:column;justify-content:center;border-top:1px solid #ffffff4d;padding-right:10px;font-size:17px;line-height:1.15;transition:background-color .2s}.gws .rw small{font-size:13.5px;opacity:.75;letter-spacing:-.02em}.gws .rw.hot{background:#ffffff26}.gws .rw.no{border-bottom:1px solid #ffffff4d;background:#0000b8}.gws .rw.no.hot{background:#2020d8}.gws .rw.no{padding-left:0;margin:0 calc(var(--pd)*-1);padding:0 var(--pd)}
.gws .yd{position:absolute;inset:0 0 0 var(--lb);background:repeating-linear-gradient(90deg,#ffffff30 0 1px,transparent 1px 10%)}.gws .yd::after{content:"";position:absolute;right:0;top:0;bottom:0;width:1px;background:#ffffff30}.gws .now{position:absolute;top:0;bottom:16.667%;left:33.5%;width:2px;background:#FFCF27;z-index:1;pointer-events:none}.gws .now::before{content:"";position:absolute;left:-5px;top:-6px;width:12px;height:12px;border-radius:50%;background:#FFCF27}
.gws .job{position:absolute;left:calc(var(--a)*10%);width:calc(var(--w)*10% - 3px);top:calc(var(--r)*100%/6 + 7px);height:calc(100%/6 - 14px);border-radius:9px;border:0;padding:0 clamp(6px,.95cqw,11px);background:#fff;color:#111;display:flex;flex-direction:column;justify-content:center;text-align:left;font-size:clamp(13.5px,1.4cqw,15.5px);line-height:1.12;touch-action:none;cursor:grab;z-index:2;overflow:hidden;user-select:none;-webkit-user-select:none;transition:left .5s cubic-bezier(.2,1.1,.3,1),top .5s cubic-bezier(.2,1.1,.3,1),background-color .25s,transform .25s,box-shadow .25s}.gws .job b,.gws .job small{display:block;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gws .job small{font-size:13px;opacity:.7}
.gws .job:hover{transform:translateY(-2px)}.gws .job.bad{background:#F95523;box-shadow:0 0 0 2px #0000F8}.gws .job.new{background:#FFCF27}.gws .job.mv{transition:background-color .2s;cursor:grabbing;transform:rotate(-2deg) scale(1.04);box-shadow:0 20px 30px -8px #0009;z-index:5}
.gws .tell{display:flex;align-items:center;justify-content:space-between;gap:10px 18px;padding:16px var(--pd) var(--pd);font-size:16px;line-height:1.25;min-height:80px}.gws .sent{flex:none;background:#fff;color:#111;border-radius:12px 12px 3px 12px;padding:9px 13px 10px;font-size:14.5px;opacity:0;transform:translateY(12px);max-width:60%}.gws .sent.on{animation:gwsent .5s cubic-bezier(.2,1.3,.3,1) both}@keyframes gwsent{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
.gws .p.sk{align-content:stretch;grid-template-rows:auto repeat(4,1fr);gap:10px}.gws .p.sk .st{margin:0;align-content:center}.gws .p.sk .b0{padding:0 0 12px;color:#111}.gws .p.rp{align-content:stretch;grid-template-rows:auto auto minmax(200px,1fr) auto}.gws .p.rp .cols{height:auto}.gws .st{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 16px;align-items:center;background:#fff;border-radius:12px;padding:16px 18px;margin-bottom:10px;font-size:17px}.gws .bar{grid-column:1/-1;height:8px;border-radius:9px;background:#e6e8f0;overflow:hidden}.gws .bar i{display:block;height:100%;background:#0000F8;border-radius:9px;transition:width .4s cubic-bezier(.2,1.2,.3,1),background-color .3s}.gws .low .bar i{background:#F95523}
.gws .q{display:flex;align-items:center;gap:10px;font-variant-numeric:tabular-nums}.gws .q button{width:44px;height:44px;border-radius:50%;border:1px solid #c9ccd8;background:none;font-size:20px;line-height:1}.gws .q b{font-weight:500;width:2.1em;text-align:center}.gws .re{display:block;font-size:14px;color:#6a6a72}.gws .low .re{color:#c63406}
.gws .p.ap{align-content:stretch;container:ap/inline-size;padding:clamp(14px,3cqw,34px)}
.gws .fa{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:clamp(12px,2.4cqw,26px);align-items:stretch}
.gws .ph{display:grid;background:#0b0b0d;border-radius:36px;padding:9px;color:#111;box-shadow:0 40px 60px -30px #5a1500}
.gws .scrn{display:flex;flex-direction:column;gap:12px;background:#FAFAFF;border-radius:28px;padding:18px 14px 14px}
.gws .hd{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:0 4px;font-size:14px;line-height:1.25;color:#62626a}.gws .hd h5{margin:0 0 2px;font-weight:500;font-size:19px;line-height:1.05;letter-spacing:-.05em;color:#111}.gws .hd em{flex:none;font-style:normal;color:#111;background:#e4e6ef;border-radius:99px;padding:5px 9px 6px;font-size:13px;line-height:1}
.gws .vw{position:relative;flex:1 1 170px;min-height:170px;border-radius:18px;overflow:hidden;background:#e4e6ef;animation:gwvw .45s cubic-bezier(.2,1,.3,1) both}@keyframes gwvw{from{opacity:0;transform:scale(.96)}}
.gws .vw>svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}.gws .cap{position:absolute;left:10px;bottom:10px;background:#0b0b0de0;color:#fff;border-radius:99px;padding:6px 11px 7px;font-size:13px;line-height:1;pointer-events:none;white-space:nowrap}
.gws .vw u{position:absolute;inset:14px;pointer-events:none;background:linear-gradient(#fff 0 0) 0 0/24px 3px,linear-gradient(#fff 0 0) 0 0/3px 24px,linear-gradient(#fff 0 0) 100% 0/24px 3px,linear-gradient(#fff 0 0) 100% 0/3px 24px,linear-gradient(#fff 0 0) 0 100%/24px 3px,linear-gradient(#fff 0 0) 0 100%/3px 24px,linear-gradient(#fff 0 0) 100% 100%/24px 3px,linear-gradient(#fff 0 0) 100% 100%/3px 24px;background-repeat:no-repeat}.gws .v1 .cap{left:50%;bottom:12px;transform:translateX(-50%)}
.gws .vw::after{content:"";position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}.gws .flash::after{animation:gwfl .42s ease-out}@keyframes gwfl{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
.gws .v0{display:flex;flex-direction:column;justify-content:center;padding:14px 16px}.gws .v0 p{margin:0;font-size:14px;color:#62626a}.gws .v0 strong{font-weight:400;font-size:clamp(44px,13cqw,64px);line-height:1;letter-spacing:-.07em;margin:2px 0 16px}.gws .v0 small{font-size:.45em;margin-left:.12em}
.gws .fuel{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;height:48px;margin-top:8px;cursor:ew-resize;touch-action:none}.gws .fuel i,.gws .mf i{background:#fff;border-radius:5px;transition:background-color .15s}.gws .fuel i.f,.gws .mf i.f{background:#0000F8}
.gws .v2{background:#E9E6DC}.gws .sw{transform-origin:110px 0;animation:gwsw 2.4s ease-in-out infinite alternate}@keyframes gwsw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}.gws .give>svg{transition:transform .5s cubic-bezier(.6,-.2,.8,.4);transform:translateX(120%) rotate(16deg)}
.gws .v3{background:#fff;box-shadow:inset 0 0 0 1.5px #cfd2de}.gws .v3::before{content:"";position:absolute;left:16px;right:16px;bottom:30%;border-top:1.5px dashed #b9bccb}.gws .pad{touch-action:none;cursor:crosshair}.gws .pad path,.gws .sg path{fill:none;stroke:#0000F8;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.gws .auto .pad,.gws .sg.auto svg{animation:gwink 1.1s cubic-bezier(.4,.1,.5,1) both}@keyframes gwink{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
.gws .stp{list-style:none;margin:0;padding:0 4px;font-size:15px;line-height:1.1}.gws .stp li{display:flex;align-items:center;gap:9px;min-height:36px;border-top:1px solid #dcdee8;color:#85858d}.gws .stp li:first-child{border:0}.gws .stp i{flex:none;width:19px;height:19px;border-radius:50%;border:1.5px solid #b4b6c2;transition:.25s}.gws .stp b{margin-left:auto;font-weight:400;font-size:13.5px;color:#62626a;white-space:nowrap}.gws .stp .cur{color:#111}.gws .stp .cur i{border:6px solid #0000F8}.gws .stp .ok{color:#111}.gws .stp .ok i{border-color:#0000F8;background:#0000F8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m4 8.3 2.7 2.7L12 5.5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100%}
.gws .go{height:48px;border:0;border-radius:99px;background:#0000F8;color:#fff!important;font-size:16px!important;white-space:nowrap;padding:0 12px;transition:background-color .2s,transform .2s}.gws .go:hover{background:#111}.gws .go:active{transform:scale(.97)}
.gws .off{background:#fff;color:#111;border-radius:14px;padding:18px 18px 14px;font-size:16px;display:flex;flex-direction:column}.gws .off header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-bottom:12px}
.gws .note dl{margin:0;flex:1;display:flex;flex-direction:column}.gws .note dl>div{display:grid;grid-template-columns:4.4em minmax(0,1fr);align-items:center;gap:8px;min-height:42px;flex:1 1 auto;border-top:1px solid #dcdee8;font-size:15px;line-height:1.15}.gws .note dt{color:#62626a}.gws .note dd{margin:0;text-align:right;font-variant-numeric:tabular-nums;position:relative;min-height:18px;display:grid;align-items:center;justify-items:end}
.gws .note dl>div:not(.in):not(.pics) dd::before{content:"";width:62%;height:9px;border-radius:9px;background:#eceef5}.gws .note .in dd{animation:gwsent .5s cubic-bezier(.2,1.3,.3,1) both}.gws .note .pics dd{animation:none}
.gws .mf{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;width:min(120px,100%);height:14px}.gws .mf i{background:#e4e6ef;border-radius:3px}
.gws .note .pics{flex:2 1 auto;padding:10px 0}.gws .note .pics dd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;width:100%;justify-items:stretch}.gws .pics span{position:relative;aspect-ratio:1;border-radius:9px;background:#eceef5;overflow:hidden}.gws .pics svg{position:absolute;inset:0;width:100%;height:100%}.gws .pics .last{animation:gwsent .5s cubic-bezier(.2,1.4,.3,1) both}
.gws .note .sg{flex:2 1 auto;min-height:62px}.gws .note .sg svg{width:100%;height:46px;display:none}.gws .note .sg.in svg{display:block}.gws .note .sg.in dd{animation:none}
.gws .inv{margin:8px 0 0;border-radius:10px;padding:12px 14px 13px;background:#eceef5;font-size:14.5px;line-height:1.25;transition:background-color .4s,color .4s}.gws .inv b{display:block;font-weight:500;font-size:16px}.gws .inv span{color:#62626a}.gws .inv.ok{background:#0000F8;color:#fff}.gws .inv.ok span{color:#fff}
@container ap (max-width:580px){.gws .note dl>div{grid-template-columns:3.6em minmax(0,1fr);gap:6px;font-size:14.5px}.gws .note .pics{grid-template-columns:minmax(0,1fr)}.gws .note .pics dd{grid-template-columns:repeat(2,minmax(0,1fr))}.gws .pics span{aspect-ratio:1.5}.gws .off{padding:16px 14px 12px}.gws .hd h5{font-size:17.5px}.gws .hd em{display:none}.gws .hd,.gws .stp{font-size:14px}.gws .stp b{font-size:13px}.gws .ph{border-radius:32px}.gws .scrn{border-radius:24px;padding:16px 11px 11px}}
@container ap (max-width:420px){.gws .fa{grid-template-columns:minmax(0,1fr)}.gws .stp{display:none}.gws .hd em{display:block}.gws .vw{flex-basis:190px;min-height:190px}.gws .note dl>div{min-height:36px;grid-template-columns:4.4em minmax(0,1fr)}.gws .note .pics{grid-template-columns:4.4em minmax(0,1fr);padding:6px 0}.gws .note .pics dd{grid-template-columns:repeat(4,minmax(0,1fr))}.gws .pics span{aspect-ratio:1.15}.gws .note .sg{min-height:46px}.gws .note .sg svg{height:36px}.gws .off header{padding-bottom:10px}}
.gws .log{display:grid}.gws .log li{align-content:start}
.gws .log{list-style:none;margin:0;padding:0;font-size:15px;line-height:1.2}.gws .log li{display:grid;grid-template-columns:3.3em minmax(0,1fr);gap:8px;padding:10px 0;border-top:1px solid #dcdee8;font-variant-numeric:tabular-nums;transition:opacity .35s}.gws .log li.no{opacity:.32}.gws .log span{color:#6a6a72}.gws .run2{margin-top:26px;color:#fff}.gws .run2 li{border-color:#333339}.gws .run2 span{color:#9a9aa6}.gws .run2 li.new{animation:gwsent .5s cubic-bezier(.2,1.3,.3,1) both}
.gws .tag{border-radius:99px;padding:6px 12px 7px;font-size:14px;line-height:1;background:#e4e6ef;white-space:nowrap;transition:.3s}.gws .tag.ok{background:#111;color:#fff}
.gws .fl{display:grid;gap:34px;color:#fff;position:relative}.gws .nd{position:relative;display:grid;grid-template-columns:4.6em minmax(0,1fr);align-items:center;background:#1c1c20;border:1px solid #333339;border-radius:14px;padding:8px 8px 8px 20px;font-size:17px;transition:.3s}.gws .nd span{color:#9a9aa6}.gws .nd button{min-height:48px;border:0;border-radius:9px;background:#2a2a30;text-align:left;padding:6px 14px}.gws .nd button:hover{background:#383840}.gws .nd.lit{background:#0000F8;border-color:#0000F8}.gws .nd.lit span{color:#fff}.gws .nd.lit button{background:#ffffff26}.gws .nd:not(:last-of-type)::after{content:"";position:absolute;left:36px;top:100%;height:34px;width:2px;background:#4a4a52}
.gws .run{height:50px;border-radius:99px;border:1px solid #fff;background:none;color:#fff;padding:0 24px;font-size:16px;justify-self:start}.gws .run:hover{background:#fff;color:#111}
.gws .big{font-size:clamp(56px,10cqw,104px);line-height:.9;letter-spacing:-.08em;margin:0}.gws .cols{display:flex;gap:6px;height:clamp(200px,24cqw,330px);align-items:flex-end;margin-top:34px}.gws .cols button{flex:1;border:0;padding:0;background:#111;border-radius:7px;transition:background-color .2s,height .6s cubic-bezier(.2,1,.2,1)}.gws .cols button:hover,.gws .cols button.on{background:#F95523}.gws .mo{display:flex;justify-content:space-between;font-size:14px;margin-top:10px;color:#55555c}
@container(max-width:900px){.gws .g{grid-template-columns:minmax(0,1fr)}.gws .s{min-height:560px}}
@container(max-width:560px){.gws .p.bd{--lb:0px;--pd:14px}.gws .rows{grid-template-rows:repeat(6,minmax(68px,1fr))}.gws .ax i:nth-child(even){display:none}.gws .rw{justify-content:flex-start;flex-direction:row;padding-top:6px;font-size:14px;gap:7px}.gws .rw small{font-size:13px;line-height:16px}.gws .job{top:calc(var(--r)*100%/6 + 26px);height:36px;padding:0 8px;font-size:14px;border-radius:8px}.gws .job small{display:none}.gws .fix{height:44px;padding:0 16px;font-size:15px!important}.gws .tell{flex-direction:column;align-items:flex-start;min-height:112px;justify-content:flex-start}.gws .sent{max-width:100%}
.gws .cols{gap:4px;height:190px}.gws .st{padding:12px 14px}.gws .q{gap:4px}.gws .nd{grid-template-columns:3.4em minmax(0,1fr);padding-left:14px;font-size:16px}}
@container(min-width:1500px){.gws .s{min-height:760px}.gws .i{font-size:44px}.gws .d p{font-size:22px}.gws .job{font-size:19px}.gws .job small,.gws .rw small,.gws .ax{font-size:16px}.gws .rw{font-size:20px}.gws .tell,.gws .st{font-size:19px}.gws .off,.gws .go,.gws .note dl>div,.gws .stp{font-size:18px!important}.gws .hd h5{font-size:23px}.gws .inv,.gws .stp b,.gws .hd{font-size:16px}.gws .inv b{font-size:18px}}
@media(prefers-reduced-motion:reduce){.gws *{transition:none!important}}
</style><div class="gws"><div class="g"><div class="l">${items.map((x, i) => `<button class="i" data-i="${i}" id="gws-${i}">${x[0].replace(/&/g, "&amp;").replace(/</g, "&lt;")}</button><div class="d"><p></p></div>`).join('')}</div><div class="s"><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div></div></div></div>`;
  el.querySelectorAll('.d p').forEach((p, i) => (p.textContent = items[i][1]));
  const $ = (s, r) => (r || el).querySelector(s), $$ = (s, r) => [...(r || el).querySelectorAll(s)], P = $$('.p'), S = $('.s'), bg = ['#0000F8', '#DEE1EC', '#F95523', '#0B0B0D', '#E9E6DC'];
  let on = -1, timers = [];
  const show = (i) => { on = i; S.style.backgroundColor = bg[i]; P.forEach((p, j) => p.classList.toggle('on', i === j)); $$('.i').forEach((b, j) => b.setAttribute('aria-expanded', i === j)); $$('.d').forEach((d, j) => d.classList.toggle('on', i === j)); if (i === 4) bars(); if (i === 2) play(); };
  $$('.i').forEach((b, i) => { b.onclick = () => show(i); });

  // 1 dispatch: a day of jobs, from 7:00 to 17:00. Row 5 is the job nobody has yet
  const who = [['Steve', 'Low-loader'], ['Martin', '7.5-tonne'], ['Kerry', 'Crane lorry'], ['Priya', 'Van'], ['Dan', '7.5-tonne'], ['No driver', 'Just booked']], first = [[0, 7.5, 3, 'Leeds', '2 drops'], [0, 9.5, 2.5, 'Morley', 'Collection'], [0, 13.5, 2.5, 'Pudsey', 'Delivery'], [1, 8, 3.5, 'Ossett', 'Delivery'], [1, 12.5, 3, 'Batley', 'Swap'], [2, 12.5, 3, 'Garforth', '1 drop'], [3, 7.5, 2, 'Wetherby', 'Parts run'], [3, 10, 3, 'Selby', 'Service'], [3, 14, 2.5, 'Otley', 'Parts run'], [4, 9, 3.5, 'Ilkley', 'Collection'], [5, 13.5, 2.5, 'Wakefield', 'Delivery']];
  const clockT = (h) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`; P[0].classList.add('bd');
  P[0].innerHTML = `<div class="b0"><div><h5>Tuesday</h5><span class="cnt"></span></div><button class="fix"></button></div><div class="ax" aria-hidden="true">${[7, 9, 11, 13, 15, 17].map((h) => `<i style="left:${(h - 7) * 10}%">${h}:00</i>`).join('')}</div><div class="rows">${who.map((w, i) => `<div class="rw${i > 4 ? ' no' : ''}">${w[0]}<small>${w[1]}</small></div>`).join('')}<div class="yd"><div class="now"></div></div></div><div class="tell"><span class="msg" aria-live="polite"></span><span class="sent"></span></div>`;
  const yd = $('.yd', P[0]), rw = $$('.rw', P[0]), fix = $('.fix', P[0]), sent = $('.sent', P[0]);
  const hit = (a, r, h) => jobs.some((b) => b !== a && b.r === r && h < b.h + b.l && b.h < h + a.l), jobs = first.map((f) => ({ r: f[0], h: f[1], l: f[2], t: f[3], k: f[4] }));
  const put = (j) => { j.el.style.setProperty('--r', j.r); j.el.style.setProperty('--a', j.h - 7); };
  const tell = (j) => { sent.classList.remove('on'); if (j.r > 4) return; sent.textContent = `To ${who[j.r][0]}: ${j.t}, ${clockT(j.h)}`; void sent.offsetWidth; sent.classList.add('on'); };
  function check() {
    const bad = jobs.filter((j) => j.r < 5 && hit(j, j.r, j.h)), loose = jobs.filter((j) => j.r > 4);
    jobs.forEach((j) => { j.el.classList.toggle('bad', bad.includes(j)); j.el.classList.toggle('new', j.r > 4); j.el.setAttribute('aria-label', `${j.t}, ${j.k}, ${clockT(j.h)}, ${who[j.r][0]}. Arrow keys move it.`); });
    $('.cnt', P[0]).textContent = `${jobs.length} jobs, ${bad.length ? 'one clash' : 'no clashes'}${loose.length ? `, ${loose.length} without a driver` : ''}`;
    $('.msg', P[0]).textContent = bad.length ? `${who[bad[0].r][0]} is in two places at ${clockT(Math.max(...bad.slice(0, 2).map((j) => j.h)))}. Drag a job to somebody free.` : loose.length ? `${loose[0].t} still needs a driver. Drag it onto the board.` : 'Every job has a driver, and nobody is in two places.';
    fix.textContent = bad.length || loose.length ? 'Sort it out' : 'Start again'; return bad.length || loose.length;
  }
  jobs.forEach((j, n) => {
    const b = document.createElement('button'); b.className = 'job'; b.style.setProperty('--w', j.l); b.innerHTML = `<b>${j.t}</b><small>${j.k}</small>`; j.el = b; yd.appendChild(b); put(j);
    b.addEventListener('pointerdown', (e) => {
      if (e.button) return; e.preventDefault(); b.setPointerCapture(e.pointerId); const box = yd.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, h0 = j.h, r0 = j.r; b.classList.add('mv');
      const mv = (m) => { const h = Math.max(7, Math.min(17 - j.l, h0 + ((m.clientX - x0) / box.width) * 10)), y = Math.max(0, Math.min(5, r0 + ((m.clientY - y0) / box.height) * 6)); b.style.setProperty('--a', h - 7); b.style.setProperty('--r', y); j.h = h; j.r = Math.round(y); rw.forEach((r, i) => r.classList.toggle('hot', i === j.r)); };
      const up = () => { b.removeEventListener('pointermove', mv); b.classList.remove('mv'); rw.forEach((r) => r.classList.remove('hot')); j.h = Math.round(j.h * 2) / 2; put(j); check(); if (j.h !== h0 || j.r !== r0) tell(j); };
      b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up, { once: true }); b.addEventListener('pointercancel', up, { once: true });
    });
    b.addEventListener('keydown', (e) => { const k = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -0.5], ArrowRight: [0, 0.5] }[e.key]; if (!k) return; e.preventDefault(); j.r = Math.max(0, Math.min(5, j.r + k[0])); j.h = Math.max(7, Math.min(17 - j.l, j.h + k[1])); put(j); check(); tell(j); });
  });
  /* give each problem job to the first driver who is free at that time, then try later times */
  const solve = () => { const j = [...jobs].reverse().find((x) => x.r > 4 || hit(x, x.r, x.h)); if (!j) return false; const times = [j.h, ...Array.from({ length: 21 }, (_, i) => 7 + i / 2).filter((h) => h + j.l <= 17)]; for (const h of times) for (let r = 0; r < 5; r++) if (!hit(j, r, h)) { j.r = r; j.h = h; put(j); check(); tell(j); return true; } return false; };
  fix.onclick = () => { if (!check()) { jobs.forEach((j, i) => { j.r = first[i][0]; j.h = first[i][1]; put(j); }); sent.classList.remove('on'); check(); return; } const go = () => { if (solve() && jobs.some((x) => x.r > 4 || hit(x, x.r, x.h))) timers.push(setTimeout(go, 750)); }; go(); };
  check();

  // 2 stock
  const stock = [['Hydraulic filters', 14, 8, 24], ['Bucket teeth', 8, 8, 30], ['Track pads', 22, 10, 32], ['Engine oil, 20 L', 6, 6, 18]];
  P[1].classList.add('sk'); P[4].classList.add('rp'); P[2].classList.add('ap');
  P[1].innerHTML = '<div class="b0"><div><h5>Workshop stores</h5><span class="cn2" aria-live="polite"></span></div></div>' + stock.map((s, i) => `<div class="st"><div>${s[0]}<span class="re"></span></div><div class="q"><button data-s="${i}" data-v="-1" aria-label="Use one ${s[0]}">−</button><b></b><button data-s="${i}" data-v="1" aria-label="Add one ${s[0]}">+</button></div><div class="bar"><i></i></div></div>`).join('');
  const ds = () => $$('.st', P[1]).forEach((r, i) => { const s = stock[i], low = s[1] < s[2]; r.classList.toggle('low', low); $('b', r).textContent = s[1]; $('i', r).style.width = (s[1] / s[3]) * 100 + '%'; $('.re', r).textContent = low ? `Reorder raised for ${s[3] - s[1]}` : `Reorders below ${s[2]}`; }), n2 = () => { const n = stock.filter((s) => s[1] < s[2]).length; $('.cn2', P[1]).textContent = n ? `${n} reorder${n > 1 ? 's' : ''} raised by itself` .replace('s raised by itself', 's raised by themselves') : 'Nothing to order. Use a few and see.'; };
  P[1].onclick = (e) => { const b = e.target.closest('button'); if (b) { const s = stock[b.dataset.s]; s[1] = Math.max(0, Math.min(s[3], s[1] + +b.dataset.v)); ds(); n2(); } }; ds(); n2();

  // 3 field app: the driver's phone on the left, the office's delivery note filling itself in on the right
  const scene = (x, box) => `<svg viewBox="${box || '6 8 214 122'}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path fill="#CFE3F7" d="M-600-900h1420v1100H-600z"/><path fill="#B4CDE6" d="M-600 74h200V52h60v22h90V40h50v30h80V52h60v10h70V44h34v18h30V34h12v28h70V50h40v12h84V44h60v22h90V54h50v20h300v40H-600z"/><path fill="#D8C9A8" d="M-600 106h1420v900H-600z"/><path fill="#C2B28D" d="M-600 116h1420v3H-600z"/>${x}</svg>`;
  const wheel = (x) => `<circle cx="${x}" cy="96" r="20" fill="#17171B"/><circle cx="${x}" cy="96" r="10" fill="#FFCF27"/><circle cx="${x}" cy="96" r="4" fill="#17171B"/>`;
  const side = `<path d="M24 58 166 42" stroke="#E5B200" stroke-width="13" stroke-linecap="round"/><path d="m160 43 32 10" stroke="#4A4A52" stroke-width="9" stroke-linecap="round"/><path fill="#17171B" d="M190 46h6v50h22v5h-28z"/><path fill="#17171B" d="M62 24h32q5 0 6 5l8 45H56V30q0-6 6-6z"/><path fill="#9CCBF0" d="M63 31h29l6 28H63z"/><path fill="#fff" opacity=".45" d="m70 31 10 0-9 28h-8z"/><path fill="#FFCF27" d="M100 60h56l16 14v18H20V74h80z"/><path fill="#E5B200" d="M20 84h152v8H20z"/><path fill="#17171B" d="M118 66h26v3h-26zm0 6h26v3h-26z"/>${wheel(46)}${wheel(150)}`;
  const face = (back) => `<path fill="#17171B" d="M56 72h24v44H56zm84 0h24v44h-24z" /><path fill="#17171B" d="M70 20h48q4 0 4 4v44H66V24q0-4 4-4z"/><path fill="#9CCBF0" d="M72 27h43v30H72z"/><path fill="#fff" opacity=".45" d="M80 27h9l-9 30h-8z"/><path fill="#FFCF27" d="M74 60h72v44H74z"/><path fill="#E5B200" d="${back ? 'M74 92h72v12H74z' : 'M124 32h16v44h-16z'}"/>${back ? '<path fill="#17171B" d="M88 68h44v3H88zm0 6h44v3H88zm0 6h44v3H88z"/><path fill="#F95523" d="M78 66h6v12h-6zm58 0h6v12h-6z"/>' : '<circle cx="84" cy="72" r="5" fill="#fff"/><circle cx="114" cy="72" r="5" fill="#fff"/><path fill="#4A4A52" d="M92 80h44v6H92z"/><path fill="#17171B" d="M96 84h6v32h-6zm28 0h6v32h-6z"/>'}`;
  const views = [['Left side', scene(side)], ['Front', scene(face(0), '38 8 144 122')], ['Right side', scene(`<g transform="matrix(-1 0 0 1 220 0)">${side}</g>`)], ['Back', scene(face(1), '38 8 144 122')]];
  const SIG = 'M12 54C24 18 38 8 38 26S20 66 30 58 46 24 56 30 48 54 58 52 68 34 78 36 74 54 84 52 98 26 108 28 102 52 112 50 124 36 134 38 146 50 160 44 178 40 188 34';
  const steps = ['Hours', 'Photos', 'Keys', 'Signature'], tf = [];
  let fs = 1, shots = 1, fuel = 6, sig = '', busy = false, played = false;
  P[2].innerHTML = `<div class="fa"><div class="ph"><div class="scrn"><div class="hd"><div><h5>Deliver TH-0924</h5><span>Holbeck Yard Phase 2</span></div><em></em></div><div class="vw"></div><ol class="stp">${steps.map((t) => `<li><i></i>${t}<b></b></li>`).join('')}</ol><button class="go"></button></div></div>
<div class="off note"><header><span>In the office</span><span class="tag" aria-live="polite"></span></header><dl><div class="in"><dt>Arrived</dt><dd>10:05</dd></div><div><dt>Hours</dt><dd class="hr"></dd></div><div><dt>Fuel</dt><dd class="fu"></dd></div><div class="pics"><dt>Photos</dt><dd></dd></div><div><dt>Keys</dt><dd class="ky"></dd></div><div class="sg"><dt>Signed</dt><dd><svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path/></svg></dd></div></dl><p class="inv"><b></b><span></span></p></div></div>`;
  const F = (s) => $(s, P[2]), vw = F('.vw'), pad = () => F('.pad path');
  const key = '<svg viewBox="0 0 220 150" aria-hidden="true"><g class="sw"><path d="M110 0v34" stroke="#8b8b93" stroke-width="3"/><circle cx="110" cy="46" r="13" fill="none" stroke="#17171B" stroke-width="5"/><g transform="rotate(24 110 54)"><path fill="#17171B" d="M101 56h18v14h-4v52l-5 6-5-6v-8h-6v-6h6v-6h-6v-6h6V70h-4z"/></g><g transform="rotate(-20 110 54)"><path fill="#8b8b93" d="M101 56h18v14h-4v46l-5 6-5-6v-8h-5v-6h5v-6h-5v-6h5V70h-4z"/></g><g transform="rotate(62 110 54)"><path fill="#FFCF27" d="M103 58h14l6 8v46q0 5-5 5h-16q-5 0-5-5V66z"/><circle cx="110" cy="68" r="3" fill="#17171B"/><text x="110" y="96" font-size="12" text-anchor="middle" fill="#17171B" font-family="inherit" transform="rotate(-90 110 92)">0924</text></g></g></svg>';
  const setFuel = (n) => { fuel = Math.max(1, Math.min(8, n)); $$('.fuel i', P[2]).forEach((x, i) => x.classList.toggle('f', i < fuel)); const g = F('.fuel'); if (g) { g.setAttribute('aria-valuenow', fuel); g.setAttribute('aria-valuetext', `${fuel} of 8 bars`); } note(); };
  function note() {
    const d = $$('.note dl>div', P[2]), done = fs > 3;
    [[1, fs > 0], [2, fs > 0], [3, shots > 0], [4, fs > 2], [5, !!sig]].forEach(([i, v]) => d[i].classList.toggle('in', v));
    F('.hr').textContent = fs > 0 ? '1,284 h' : ''; F('.fu').innerHTML = fs > 0 ? `<span class="mf">${Array.from({ length: 8 }, (_, i) => `<i class="${i < fuel ? 'f' : ''}"></i>`).join('')}</span>` : ''; F('.ky').textContent = fs > 2 ? '2, at 10:21' : '';
    const pc = F('.pics dd'); if (pc.dataset.n !== '' + shots) { pc.dataset.n = shots; pc.innerHTML = views.map((v, i) => `<span class="${i < shots ? 'got' : ''}${i === shots - 1 ? ' last' : ''}">${i < shots ? v[1] : ''}</span>`).join(''); }
    F('.note .sg path').setAttribute('d', sig); F('.tag').textContent = done ? 'Delivered' : 'On site'; F('.tag').classList.toggle('ok', done);
    F('.inv').classList.toggle('ok', done); F('.inv b').textContent = done ? 'Hire started, 10:24' : 'Hire not started'; F('.inv span').textContent = done ? 'Invoice drafted. Nobody had to call.' : 'It starts by itself once this is signed.';
  }
  function phone() {
    F('.hd em').textContent = fs > 3 ? 'Done' : `${fs + 1} of 4`;
    $$('.stp li', P[2]).forEach((l, i) => { l.className = i < fs ? 'ok' : i === fs ? 'cur' : ''; $('b', l).textContent = i < fs ? ['1,284 h', '4 taken', 'Handed over', 'Signed'][i] : i === fs && i === 1 ? `${shots} of 4` : ''; });
    F('.go').textContent = ['Save hours and fuel', `Take photo ${Math.min(4, shots + 1)}`, 'Hand over 2 keys', 'Finish delivery', 'Start again'][fs];
    vw.className = 'vw v' + fs;
    vw.innerHTML = [`<p>Hour meter</p><strong>1,284<small>h</small></strong><p>Fuel, drag to set</p><div class="fuel" role="slider" tabindex="0" aria-label="Fuel level" aria-valuemin="1" aria-valuemax="8">${'<i></i>'.repeat(8)}</div>`,
      `${views[Math.min(3, shots)][1]}<u></u><span class="cap">${views[Math.min(3, shots)][0]}</span>`, key + '<span class="cap">Tag 0924, 2 keys</span>',
      `<svg class="pad" viewBox="0 0 200 80" preserveAspectRatio="none" aria-label="Signature pad" role="img"><path d="${sig}"/></svg><span class="cap">${sig ? 'Signed' : 'Sign here'}</span>`,
      `${views[0][1]}<span class="cap">Handed over at 10:24</span>`][Math.min(4, fs)];
    if (fs === 0) setFuel(fuel);
  }
  const later = (f, t) => tf.push(setTimeout(f, t)), df = () => { phone(); note(); };
  function go() {
    if (busy) return;
    if (fs === 1) { shots++; busy = true; vw.classList.add('flash'); note(); $('.stp li:nth-child(2) b', P[2]).textContent = shots + ' of 4'; later(() => { busy = false; if (shots > 3) fs = 2; df(); }, 420); return; }
    if (fs === 2) { busy = true; vw.classList.add('give'); later(() => { busy = false; fs = 3; df(); }, 520); return; }
    if (fs === 3 && !sig) { busy = true; sig = SIG; phone(); vw.classList.add('auto'); F('.note .sg').classList.add('auto'); note(); later(() => { busy = false; fs = 4; df(); F('.note .sg').classList.remove('auto'); }, 1300); return; }
    if (fs === 4) { fs = 0; shots = 0; sig = ''; } else fs++;
    df();
  }
  F('.go').onclick = go;
  vw.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('.fuel'), s = e.target.closest('.pad'); if (!g && !s) return; e.preventDefault(); const t = g || s; t.setPointerCapture(e.pointerId); if (g) g.focus();
    const at = (m) => { const r = t.getBoundingClientRect(); return [Math.max(0, Math.min(1, (m.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (m.clientY - r.top) / r.height))]; };
    const pt = (m) => { const [x, y] = at(m); return (x * 200).toFixed(1) + ' ' + (y * 80).toFixed(1); };
    const mv = (m) => { if (g) setFuel(Math.ceil(at(m)[0] * 8)); else { sig += 'L' + pt(m); pad().setAttribute('d', sig); note(); } };
    if (g) mv(e); else { if (busy) return; sig += 'M' + pt(e) + 'l.1 .1'; F('.vw .cap').textContent = 'Signed'; pad().setAttribute('d', sig); note(); }
    const up = () => t.removeEventListener('pointermove', mv); t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up, { once: true }); t.addEventListener('pointercancel', up, { once: true });
  });
  vw.addEventListener('keydown', (e) => { const k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (k && e.target.closest('.fuel')) { e.preventDefault(); setFuel(fuel + k); } });
  /* the first time the panel opens it runs through once by itself, until somebody touches it */
  let demo = []; const halt = () => { demo.forEach(clearTimeout); demo = []; played = true; };
  function play() { if (played || matchMedia('(prefers-reduced-motion: reduce)').matches) return; played = true; [1500, 2700, 3900, 5700, 7300].forEach((t) => demo.push(setTimeout(go, t))); }
  ['pointerdown', 'keydown'].forEach((k) => P[2].addEventListener(k, halt, true)); df();

  // 4 automation
  const ch = [['An invoice is 14 days late', 'A machine comes back', 'A quote is accepted'], ['Send the customer a reminder', 'Hold it for inspection', 'Check the dates again'], ['Show it on the overview', 'Tell the yard manager', 'Book the delivery']], sel = [0, 0, 0];
  P[3].innerHTML = `<div class="fl">${['When', 'Then', 'And'].map((w, i) => `<div class="nd"><span>${w}</span><button data-c="${i}"></button></div>`).join('')}<button class="run">Run it once</button></div><p class="hint" style="color:#c9c9d2" aria-live="polite">Press a step to change it.</p><ul class="log run2"><li><span>9:40</span>Bobcat S650 held for inspection</li><li><span>8:15</span>Delivery booked for Friday</li><li><span>7:00</span>Reminder sent for INV-5531</li></ul>`;
  const ran = ['Reminder sent for INV-5547', 'JCB 540-140 held for inspection', 'Dates checked for the new quote'];
  const da = () => $$('.nd button', P[3]).forEach((b, i) => (b.textContent = ch[i][sel[i]])); da();
  P[3].onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) { sel[b.dataset.c] = (sel[b.dataset.c] + 1) % 3; da(); } else { timers.forEach(clearTimeout); const nd = $$('.nd', P[3]), h = $('.hint', P[3]); nd.forEach((x) => x.classList.remove('lit')); h.textContent = 'Running…'; timers = nd.map((x, i) => setTimeout(() => x.classList.add('lit'), 120 + i * 480)); timers.push(setTimeout(() => { h.textContent = 'Done. Nobody had to remember.'; const ul = $('.run2', P[3]), li = document.createElement('li'); li.className = 'new'; li.innerHTML = `<span>Now</span>${ran[sel[1]]}`; $$('.new span', ul).forEach((x) => (x.textContent = '10:20')); ul.prepend(li); while (ul.children.length > 3) ul.lastChild.remove(); }, 1650)); } };

  // 5 reporting (Westmere sample revenue, 2026)
  const rev = [133, 143, 167, 185, 200, 209, 196, 183, 201, 209, 183, 107], mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  P[4].innerHTML = `<p class="big"></p><p class="hint" style="margin-top:14px;font-size:17px"></p><div class="cols">${mo.map((m) => `<button aria-label="${m}" style="height:6%"></button>`).join('')}</div><div class="mo"><span>Jan</span><span>Jun</span><span>Dec</span></div>`;
  const C = $$('.cols button', P[4]), pickM = (i) => { C.forEach((c, j) => c.classList.toggle('on', i === j)); $('.big', P[4]).textContent = '£' + rev[i] + 'k'; $('.hint', P[4]).textContent = `Hire revenue, ${mo[i]}${i === 11 ? ' to date' : ''}. Sample data.`; };
  C.forEach((c, i) => { c.onmouseenter = c.onfocus = c.onclick = () => pickM(i); });
  function bars() { C.forEach((c, i) => setTimeout(() => (c.style.height = (rev[i] / 215) * 100 + '%'), 60 + i * 35)); } pickM(9);
  show(0);
  return () => { timers.concat(tf, demo).forEach(clearTimeout); el.innerHTML = ''; };
}
