// @ts-nocheck
/* GenWright Studio · Hire extension demo
   The working Westmere rule check. Put it on a black section, width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// The font picked in the panel, or the site's own two. Sizes stay with the component.
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const face = (f, d = HEAD) => ({ fontFamily: (f && f.fontFamily) || d })

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_HireExtension({ font, style }) {
    const box = React.useRef(null)
    React.useEffect(() => mountExtend(box.current), [])
    return <div ref={box} style={{ ...style, width: "100%", ...face(font) }} />
}

addPropertyControls(GW_HireExtension, { font: { type: ControlType.Font, title: "Font" } })

function mountExtend(el) {
  const FD = 15, N = 14, dow = ['Tu', 'We', 'Th', 'Fr', 'Sa', 'Su', 'Mo'];
  const units = [
    { id: 'EX-1307', name: 'CAT 313 GC', depot: 'Stourton' },
    { id: 'EX-1309', name: 'CAT 313 GC', depot: 'Stourton', b: [17, 24, 'RA-1096', 'res'] },
    { id: 'EX-1308', name: 'Komatsu PC138US', depot: 'Stourton', b: [15, 23, 'RA-1088', 'hire'] },
    { id: 'EX-1312', name: 'Hitachi ZX130-7', depot: 'Calder', b: [15, 28, 'RA-1094', 'hire'] },
    { id: 'EX-1311', name: 'Komatsu PC138US', depot: 'Calder' },
  ];
  const st = { ext: 2, wo: 19, pick: false, done: false };
  el.innerHTML = `<style>
.gwx{--y:#FFCF27;--o:#EF3810;--g:#8AEBA8;container-type:inline-size;color:#F4F4F4;font-size:15px;line-height:1.4;letter-spacing:-.02em}
.gwx *{box-sizing:border-box;min-width:0}.gwx button{font:inherit;letter-spacing:inherit;color:inherit;cursor:pointer}
.gwx .g{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:16px}
.gwx .c{background:#131213;border:1px solid #232223;border-radius:26px;padding:26px}
.gwx .top{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-bottom:22px}
.gwx h4{margin:0;font-weight:400;font-size:21px;letter-spacing:-.03em}.gwx p{margin:4px 0 0;color:#A8A8A8}
.gwx .seg{display:flex;gap:2px;background:#0b0b0c;border:1px solid #242324;border-radius:99px;padding:4px}
.gwx .seg button{border:0;background:none;border-radius:99px;height:36px;padding:0 14px;color:#C9C9C9;white-space:nowrap}.gwx .seg button.on{background:var(--y);color:#0a0a0a}
.gwx .days,.gwx .r{display:grid;grid-template-columns:128px 1fr}
.gwx .days div,.gwx .t{display:grid;grid-template-columns:repeat(${N},1fr)}
.gwx .days span{text-align:center;color:#8f8f8f;font-size:13px;line-height:1.25}.gwx .days b{display:block;font-weight:500;color:#eee}.gwx .days .sel b{color:var(--y)}
.gwx .r{border-top:1px solid #1f1e1f;height:58px;align-items:center}.gwx .r:first-of-type{margin-top:12px}
.gwx .u b{display:block;font-weight:500}.gwx .u span{color:#8f8f8f;font-size:13px;white-space:nowrap}
.gwx .t{position:relative;height:100%;background:repeating-linear-gradient(90deg,#1c1b1c 0 1px,transparent 1px calc(100%/${N}))}
.gwx .b{position:absolute;top:11px;bottom:11px;border-radius:11px;padding:0 11px;display:flex;align-items:center;font-size:13px;white-space:nowrap;overflow:hidden;transition:left .35s cubic-bezier(.2,.9,.2,1.1),width .35s cubic-bezier(.2,.9,.2,1.1),background-color .2s,opacity .3s}
.gwx .drag .b{transition:background-color .2s}
.gwx .hire{background:#3a393b}.gwx .res{background:#4a3d0d;color:var(--y)}.gwx .main{background:#fff;color:#0a0a0a}
.gwx .want{top:4px;bottom:4px;background:repeating-linear-gradient(-45deg,#fff 0 2px,#8a8a8a 2px 7px);opacity:.9}.gwx .want.bad{background:repeating-linear-gradient(-45deg,var(--o) 0 3px,#7d1c07 3px 7px)}
.gwx .want.good{background:var(--g)}
.gwx .wo{background:var(--o);color:#fff;cursor:grab;touch-action:none;border:0;width:100%;text-align:left}
.gwx .swap{background:var(--y);color:#0a0a0a}
.gwx .h{position:absolute;top:5px;bottom:5px;width:30px;margin-left:-15px;border:0;background:none;padding:0;cursor:ew-resize;touch-action:none;z-index:3;transition:left .35s cubic-bezier(.2,.9,.2,1.1)}
.gwx .drag .h{transition:none}.gwx .h::after{content:"";position:absolute;left:11px;top:3px;bottom:3px;width:8px;border-radius:6px;background:var(--y);box-shadow:0 0 0 4px #131213}
.gwx .v{border-radius:18px;padding:16px 18px;margin-bottom:14px;background:#1c1b1c}.gwx .v b{display:block;font-weight:500;font-size:17px;margin-bottom:3px}
.gwx .v.bad{background:#3a1107}.gwx .v.good{background:#143021}
.gwx .alt{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:11px 0;border-top:1px solid #232223}.gwx .alt span{display:block;color:#9a9a9a;font-size:13.5px}.gwx .alt em{font-style:normal;color:#8a8a8a;font-size:13.5px;text-align:right}
.gwx .bt{height:44px;border-radius:99px;border:0;padding:0 18px;background:#fff;color:#0a0a0a;white-space:nowrap}.gwx .bt.y{background:var(--y);width:100%;margin-top:14px;height:50px}.gwx .bt.d{background:#262526;color:#ddd}
.gwx ol{margin:0;padding:0;list-style:none}.gwx li{padding:9px 0 9px 28px;border-top:1px solid #232223;position:relative;animation:gwxin .45s both}
.gwx li::before{content:"";position:absolute;left:2px;top:13px;width:14px;height:14px;border-radius:50%;background:var(--g)}
@keyframes gwxin{from{opacity:0;transform:translateY(8px)}}
.gwx pre{margin:16px 0 0;background:#0b0b0c;border:1px solid #232223;border-radius:20px;padding:20px 22px;overflow-x:auto;font:14px/1.75 "Fragment Mono",ui-monospace,Menlo,Consolas,monospace;letter-spacing:0;color:#9b9ba6}
.gwx pre i{font-style:normal;color:#fff}.gwx pre u{text-decoration:none;color:var(--y)}.gwx pre s{text-decoration:none;color:#FF7A57}.gwx pre q{quotes:none;color:var(--g)}
.gwx .hint{color:#A8A8A8;font-size:14px;margin:16px 0 0}
.gwx :focus-visible{outline:2px solid var(--y);outline-offset:3px}
@container(max-width:820px){.gwx .g{grid-template-columns:minmax(0,1fr)}.gwx .c{padding:20px 16px;border-radius:20px}.gwx .days,.gwx .r{grid-template-columns:78px 1fr}.gwx .u span{display:none}.gwx .days span{font-size:11px}.gwx .b{padding:0 6px;font-size:11.5px}.gwx .days span:nth-child(even) b{opacity:.45}}
@media(prefers-reduced-motion:reduce){.gwx *{animation:none!important;transition:none!important}}
</style><div class="gwx"><div class="g"><div class="c"><div class="top"><div><h4>Harrowgate Civils want EX-1307 for longer</h4><p></p></div><div class="seg" role="group" aria-label="Extra days"></div></div><div class="days"><i></i><div></div></div><div class="rows"></div><p class="hint">Drag the yellow handle to change the end date, or slide the orange service job along.</p></div><div class="c side" aria-live="polite"></div></div><pre></pre></div>`;
  const $ = (s) => el.querySelector(s), pc = (d) => ((d - FD) / N) * 100, end = () => 18 + st.ext, dd = (a, b) => (a === b ? a : a + '–' + b) + ' Dec';
  const hits = (u, a, b) => (u.id === 'EX-1307' ? [[st.wo, st.wo + 1, 'WO-3318']] : u.b ? [u.b] : []).filter((x) => x[0] <= b && a <= x[1]);
  const wd = (d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][(d + 1) % 7];
  $('.seg').innerHTML = [1, 2, 3, 7].map((n) => `<button data-n="${n}">+${n} day${n > 1 ? 's' : ''}</button>`).join('');
  $('.rows').innerHTML = units.map((u, i) => `<div class="r"><div class="u"><b>${u.id}</b><span>${u.depot} · ${u.name.split(' ')[0]}</span></div><div class="t" data-i="${i}">${i ? (u.b ? `<div class="b ${u.b[3]}" style="left:${pc(u.b[0])}%;width:calc(${pc(u.b[1] + 1) - pc(u.b[0])}% - 3px)">${u.b[2]}</div>` : '<div class="b swap" style="opacity:0">Swap in</div>') : '<div class="b main">RA-1092</div><div class="b want"></div><button class="b wo" aria-label="Service job WO-3318. Use left and right arrow keys to move it.">WO-3318</button><button class="h" aria-label="End of hire. Use left and right arrow keys to change it."></button>'}</div></div>`).join('');
  const T = $('.t[data-i="0"]'), main = T.children[0], want = T.children[1], wo = T.children[2], han = T.children[3], swap = $('.swap');
  function draw() {
    const c = st.ext ? hits(units[0], 19, end()) : [], bad = c.length > 0, day = 18, free = units.slice(1).map((u) => ({ u, c: hits(u, day, end()) })).sort((a, b) => a.c.length - b.c.length);
    const sw = bad && st.pick, solidTo = sw || (!st.done && st.ext) ? 18 : end();
    $('.days div').innerHTML = Array.from({ length: N }, (_, i) => `<span class="${FD + i > 18 && FD + i <= end() ? 'sel' : ''}">${dow[i % 7]}<b>${FD + i}</b></span>`).join('');
    main.style.left = '0'; main.style.width = `calc(${pc(solidTo + 1)}% - 3px)`;
    want.style.left = pc(solidTo + 1) + '%'; want.style.width = `calc(${Math.max(0, pc(end() + 1) - pc(solidTo + 1))}% - 3px)`; want.className = 'b want ' + (bad ? 'bad' : 'good'); want.style.opacity = end() > solidTo && !sw ? 1 : 0;
    wo.style.left = pc(st.wo) + '%'; wo.style.width = `calc(${(2 / N) * 100}% - 3px)`;
    han.style.left = pc(end() + 1) + '%'; swap.style.left = pc(day) + '%'; swap.style.width = `calc(${pc(end() + 1) - pc(day)}% - 3px)`; swap.style.opacity = sw ? 1 : 0;
    $('.top p').textContent = st.ext ? `${st.ext} more day${st.ext > 1 ? 's' : ''}, to ${wd(end())} ${end()} Dec` : 'Currently off hire Fri 18 Dec';
    el.querySelectorAll('.seg button').forEach((b) => { b.className = +b.dataset.n === st.ext ? 'on' : ''; b.setAttribute('aria-pressed', +b.dataset.n === st.ext); });
    const log = sw ? [`EX-1307 comes off the agreement on ${day} Dec`, `EX-1311 joins RA-1092, billed from ${day + 1} Dec`, `Delivery booked for EX-1311, ${day} Dec, 07:30–09:00`, `EX-1307 collected ${day} Dec, 09:30–11:00, and sent to the workshop`, `Collection booked for EX-1311, ${end()} Dec, 15:00–17:00`, 'Agreement history updated, request closed'] : [`EX-1307 stays on RA-1092 to ${end()} Dec`, `Collection moved from 18 Dec to ${end()} Dec`, 'Agreement history updated, request closed'];
    $('.side').innerHTML = st.done ? `<div class="v good"><b>Extension confirmed</b>One decision, ${log.length} updates.</div><ol>${log.map((x, i) => `<li style="animation-delay:${i * 0.13}s">${x}</li>`).join('')}</ol><button class="bt d" data-a="reset" style="margin-top:16px">Start again</button>`
      : !st.ext ? '<div class="v"><b>No extension yet</b>Pick a number of days to see what gets in the way.</div>'
      : !bad ? `<div class="v good"><b>Free to extend</b>Nothing else needs EX-1307 before ${dd(end(), end())}.</div><button class="bt y" data-a="ok">Confirm to ${end()} Dec</button>`
      : `<div class="v bad"><b>Can’t extend as it stands</b>EX-1307 is booked for its 500-hour service, ${dd(st.wo, st.wo + 1)}.</div>${free.map(({ u, c }) => `<div class="alt"><div>${u.id}<span>${c.length ? 'Taken by ' + c[0][2] : u.depot + ' depot, 25 min away'}</span></div>${c.length ? '<em>Busy</em>' : `<button class="bt ${st.pick ? '' : 'd'}" data-a="pick" aria-pressed="${st.pick}">${st.pick ? 'Chosen' : 'Use this one'}</button>`}</div>`).join('')}${st.pick ? `<button class="bt y" data-a="ok">Confirm the swap</button>` : ''}`;
    $('pre').innerHTML = !st.ext ? `clashes(<i>'EX-1307'</i>, …)   waiting for a new end date` : `clashes(<i>'EX-1307'</i>, <u>19</u>, <u>${end()}</u>)${' '.repeat(12)}→ ${bad ? `<s>[ WO-3318, 500-hour service ]</s>` : '<q>[ ]</q>'}\n${bad ? `findUnits(<i>'Excavator 13t'</i>, <u>${day}</u>, <u>${end()}</u>)  → <q>EX-1311</q> free, ${free.filter((x) => x.c.length).length} busy` : `extend(<i>'RA-1092'</i>, <u>${end()}</u>)${' '.repeat(16)}→ <q>ok</q>`}${st.done ? `\ncommit()${' '.repeat(31)}→ <q>${log.length} updates</q>` : ''}`;
  }
  const set = (p) => { Object.assign(st, { pick: false, done: false }, p); draw(); };
  const drag = (node, get, put) => {
    node.addEventListener('pointerdown', (e) => { e.preventDefault(); node.focus(); node.setPointerCapture(e.pointerId); const x0 = e.clientX, v0 = get(), cw = T.clientWidth / N; T.classList.add('drag');
      const mv = (m) => { const v = v0 + Math.round((m.clientX - x0) / cw); if (v !== get()) put(v); }, up = () => { T.classList.remove('drag'); node.removeEventListener('pointermove', mv); };
      node.addEventListener('pointermove', mv); node.addEventListener('pointerup', up, { once: true }); node.addEventListener('pointercancel', up, { once: true }); });
    node.addEventListener('keydown', (e) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); put(get() + k); } });
  };
  drag(han, () => st.ext, (v) => set({ ext: Math.max(0, Math.min(10, v)) }));
  drag(wo, () => st.wo, (v) => set({ wo: Math.max(19, Math.min(27, v)) }));
  el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) set({ ext: +b.dataset.n }); if (b.dataset.a === 'pick') { st.pick = true; draw(); } if (b.dataset.a === 'ok') { st.done = true; draw(); } if (b.dataset.a === 'reset') set({ ext: 2, wo: 19 }); });
  draw();
  return () => { el.innerHTML = ''; };
}
