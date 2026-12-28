// @ts-nocheck
/* GenWright Studio · Cost calculator
   What doing it by hand costs, from the visitor’s own numbers. Width Fill, height Auto.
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
export default function GW_CostCalculator({ email, book, currency, font, style }) {
    const box = React.useRef(null)
    React.useEffect(() => mountCost(box.current, { email, book, currency }), [email, book, currency])
    return <div ref={box} style={{ ...style, width: "100%", ...face(font) }} />
}

addPropertyControls(GW_CostCalculator, {
    currency: { type: ControlType.Enum, title: "Starts in", options: ["£", "€", "$"], defaultValue: "£" },
    email: { type: ControlType.String, title: "Email goes to", defaultValue: "hello@genwright.studio" },
    book: { type: ControlType.String, title: "Booking link", defaultValue: "https://cal.com/genwright/15min-intro-call" },
    font: { type: ControlType.Font, title: "Font" },
})

/* To change the starting figures, edit the first number in each list in F.
   The next three are the lowest value, the highest value and the step. */
function mountCost(el, o) {
  o = o || {};
  const F = {
    people: [8, 1, 100, 1], hours: [5, 0, 40, 0.5], rate: [22, 5, 150, 1], slips: [4, 0, 60, 1], fix: [120, 0, 2000, 10], lost: [1, 0, 40, 1], made: [400, 0, 10000, 50], apps: [250, 0, 5000, 10],
  }, V = {}; Object.keys(F).forEach((k) => (V[k] = F[k][0]));
  let cur = o.currency || '£', cut = 50; const WEEKS = 46;
  const field = (k, label, money) => `<div class="f"><label for="gwc-${k}">${label}</label><div class="r"><input type="range" min="0" max="1000" data-r="${k}" aria-hidden="true" tabindex="-1"><span class="n">${money ? '<i class="cu"></i>' : ''}<input id="gwc-${k}" data-n="${k}" type="number" inputmode="decimal" min="0" step="any"></span></div></div>`;
  const row = (id, t, d, f) => `<section class="g"><div class="h"><h3>${t}</h3><b data-s="${id}"></b></div><p>${d}</p><div class="fs">${f}</div></section>`;
  el.innerHTML = `<style>
.gwc{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:clamp(30px,5vw,84px);align-items:start;font-weight:400;letter-spacing:-.035em;color:#000;font-size:18px;line-height:1.3}
.gwc *{box-sizing:border-box;min-width:0}.gwc h3,.gwc p{margin:0;font-weight:400}
.gwc .cu3{display:flex;gap:8px;margin-bottom:26px}.gwc .cu3 button{width:46px;height:46px;border-radius:50%;border:1px solid #000;background:none;color:#000;font:inherit;cursor:pointer;transition:.2s}.gwc .cu3 button:hover{background:#0000001a}.gwc .cu3 button[aria-pressed=true]{background:#000;color:#fff}
.gwc .g{border-top:1px solid rgba(39,39,39,.22);padding:26px 0 34px}.gwc .g:last-of-type{border-bottom:1px solid rgba(39,39,39,.22)}
.gwc .h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 20px}.gwc h3{font-size:clamp(26px,2.4vw,34px);line-height:1;letter-spacing:-.06em}.gwc .h b{font-weight:400;font-size:clamp(20px,1.7vw,24px);font-variant-numeric:tabular-nums;white-space:nowrap}
.gwc .g>p{color:rgba(0,0,0,.6);margin-top:10px;max-width:32em}.gwc .fs{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:22px 30px;margin-top:24px}
.gwc .f{display:flex;flex-direction:column;justify-content:space-between;gap:8px}.gwc label{display:block;line-height:1.2}.gwc .r{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center}
.gwc .n{display:flex;align-items:center;height:46px;padding:0 12px;border:1px solid rgba(39,39,39,.4);border-radius:10px;background:#fff;transition:border-color .2s}.gwc .n:focus-within{border-color:#0000F8;box-shadow:0 0 0 1px #0000F8}.gwc .cu{font-style:normal;opacity:.6;margin-right:2px}
.gwc .n input{width:3.1em;border:0;outline:0;background:none;padding:0;color:#000;font:inherit;font-size:20px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;appearance:textfield;-moz-appearance:textfield}.gwc .n input::-webkit-inner-spin-button,.gwc .n input::-webkit-outer-spin-button{appearance:none;-webkit-appearance:none;margin:0}
.gwc input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;background:linear-gradient(var(--ln,#0000F8),var(--ln,#0000F8)) 0 50%/var(--p,50%) 4px no-repeat,linear-gradient(var(--bk,rgba(39,39,39,.2)),var(--bk,rgba(39,39,39,.2))) 0 50%/100% 4px no-repeat;cursor:grab;touch-action:pan-y;outline:0}.gwc input[type=range]:active{cursor:grabbing}
.gwc input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:8px;border:0;background:var(--ln,#0000F8);transition:transform .15s}.gwc input[type=range]::-moz-range-thumb{width:26px;height:26px;border-radius:8px;border:0;background:var(--ln,#0000F8)}.gwc input[type=range]:active::-webkit-slider-thumb{transform:scale(1.18) rotate(8deg)}.gwc input[type=range]:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:8px}
.gwc .bill{position:sticky;top:96px;background:#F95523;border-radius:12px;padding:clamp(20px,2.2vw,32px);--ln:#000;--bk:rgba(0,0,0,.25)}
.gwc .big{font-size:clamp(58px,7.4vw,116px);line-height:.9;letter-spacing:-.085em;margin:12px 0 14px -.04em;font-variant-numeric:tabular-nums;white-space:nowrap}
.gwc .sum{max-width:27em;min-height:2.6em}.gwc svg{display:block;width:100%;height:auto;margin:22px 0 6px;overflow:visible}.gwc svg text{font:400 15px "Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif;letter-spacing:-.03em}
.gwc .cut{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 14px;border-top:1px solid rgba(0,0,0,.35);padding-top:16px;margin-top:16px}.gwc .cut input{grid-column:1/-1}.gwc .cut b{font-weight:400;font-variant-numeric:tabular-nums;font-size:24px}
.gwc .win{font-size:clamp(20px,1.75vw,25px);line-height:1.15;letter-spacing:-.05em;min-height:3.45em}
.gwc .go{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.gwc .go a{display:inline-flex;align-items:center;height:50px;padding:0 24px;border-radius:99px;border:1px solid #000;font-size:16px;letter-spacing:-.03em;text-transform:uppercase;text-decoration:none;color:#000;white-space:nowrap;--f:#000;--h:#fff}.gwc .go a:first-child{background:#000;color:#fff;--f:#FAFAFF;--h:#000}.gwc .go a{position:relative;overflow:hidden;isolation:isolate;transition:color .3s}.gwc .go a::before{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:var(--f);transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.gwc .go a:hover::before,.gwc .go a:focus-visible::before{transform:none}.gwc .go a:hover,.gwc .go a:focus-visible{color:var(--h)}.gwc .go a:focus-visible{outline:2px solid #000;outline-offset:3px}
.gwc .small{margin-top:20px;font-size:15px;line-height:1.35;letter-spacing:-.02em;color:rgba(0,0,0,.6);max-width:40em}
@media(max-width:980px){.gwc{grid-template-columns:minmax(0,1fr)}.gwc .bill{position:static}.gwc .big{font-size:min(19vw,116px)}}
@media(min-width:1800px){.gwc{font-size:clamp(20px,1.05vw,28px)}.gwc h3{font-size:clamp(34px,1.85vw,54px)}.gwc .h b{font-size:clamp(24px,1.3vw,36px)}.gwc .n{height:clamp(46px,2.6vw,66px)}.gwc .n input{font-size:clamp(20px,1.15vw,30px)}.gwc .small{font-size:clamp(15px,.85vw,22px)}.gwc .big{font-size:clamp(116px,6.2vw,210px)}.gwc .win{font-size:clamp(25px,1.35vw,40px)}.gwc .go a{height:clamp(50px,2.7vw,72px);font-size:clamp(16px,.9vw,24px)}}
@media(max-width:560px){.gwc .fs{grid-template-columns:minmax(0,1fr)}.gwc .bill{margin-inline:-4px;padding:18px}.gwc .go a{flex:1 1 auto;justify-content:center}.gwc .go a{height:46px;padding:0 18px;font-size:15px}}
@media(prefers-reduced-motion:reduce){.gwc *{transition:none!important}}</style>
<div class="gwc"><div><div class="cu3" role="group" aria-label="Currency">${['£', '€', '$'].map((c) => `<button data-c="${c}" aria-label="${{ '£': 'Pounds', '€': 'Euros', $: 'Dollars' }[c]}">${c}</button>`).join('')}</div>
${row('a', 'Copying and chasing', 'Typing the same thing twice, asking who has what, looking for the latest version.', field('people', 'People who do it') + field('hours', 'Hours each, every week') + field('rate', 'What an hour of theirs costs you', 1))}
${row('b', 'Fixing mistakes', 'Wrong date, wrong price, double booking, invoice never sent.', field('slips', 'Mistakes a month') + field('fix', 'What one costs to put right', 1))}
${row('c', 'Work you lose', 'The quote went out too late, or nobody called back.', field('lost', 'Jobs or orders lost a month') + field('made', 'Profit you would have made on one', 1))}
${row('d', 'Apps that don’t talk', 'Subscriptions one system could replace.', field('apps', 'What you pay for them a month', 1))}
<p class="small">The starting figures are examples, so put your own in. We count ${WEEKS} working weeks a year. Nothing you type is saved or sent.</p></div>
<div class="bill"><p>Doing it by hand costs you about</p><div class="big" aria-hidden="true"></div><p class="sum" aria-live="polite"></p><svg viewBox="0 0 520 300" role="img" aria-label="Two stacks of blocks: the cost now, and the cost with a system"></svg>
<div class="cut"><label for="gwc-cut">Say a system took away this much of it</label><b></b><input id="gwc-cut" type="range" min="10" max="90" step="5" value="50"></div><p class="win"></p><div class="go"><a class="mail" href="#">Email us these numbers</a><a href="${o.book || 'https://cal.com/genwright/15min-intro-call'}">Book a 15-min intro</a></div></div></div>`;
  const $ = (s) => el.querySelector(s), all = (s) => [...el.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = (v) => cur + Math.round(v).toLocaleString('en-GB'), N = (v, d) => v.toLocaleString('en-GB', { maximumFractionDigits: d == null ? 0 : d });
  /* sliders move finely at the low end, where most answers are */
  const toR = (k, v) => { const [, a, b] = F[k]; return 1000 * Math.sqrt(Math.min(1, Math.max(0, (v - a) / (b - a)))); }, fromR = (k, r) => { const [, a, b, s] = F[k]; return Math.round((a + (b - a) * (r / 1000) ** 2) / s) * s; };
  const parts = () => [V.people * V.hours * WEEKS * V.rate, V.slips * V.fix * 12, V.lost * V.made * 12, V.apps * 12];
  const names = ['Copying and chasing', 'Fixing mistakes', 'Work you lose', 'Apps that don’t talk'], fill = ['#000000', '#FAFAFF', '#FFCF27', '#7A1F06'], ink = ['#FFFFFF', '#000000', '#000000', '#FFFFFF'];
  let now = [0, 0, 0, 0, 0.5], raf = 0;
  /* one block with a tab that locks into the block above */
  const piece = (x, y, w, h, tab, c) => { const r = Math.min(9, h / 2), m = x + w * 0.5, t = tab ? Math.min(11, h * 0.6) : 0; return `<path d="M${x + r} ${y}${t ? `H${m - 26}L${m - 20} ${y - t + 3}Q${m - 19} ${y - t} ${m - 15} ${y - t}H${m + 15}Q${m + 19} ${y - t} ${m + 20} ${y - t + 3}L${m + 26} ${y}` : ''}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z" fill="${c}" stroke="#F95523" stroke-width="2.5"/>`; };
  function stack(x, w, v, H, label) { let y = 270, s = [], t = ''; const live = v.map((q) => q * H > 1.5), top = live.lastIndexOf(true); v.forEach((q, i) => { if (!live[i]) return; const h = q * H; y -= h; s.unshift(piece(x, y, w, h, i !== top, fill[i])); if (label && h > 24) t += `<text x="${x + 14}" y="${y + Math.min(h / 2 + 5, 27)}" fill="${ink[i]}">${names[i]}</text>${h > 24 ? `<text x="${x + w - 14}" y="${y + Math.min(h / 2 + 5, 27)}" text-anchor="end" fill="${ink[i]}">${money(now[i])}</text>` : ''}`; }); return s.join('') + t; }
  function paint() {
    const sum = now[0] + now[1] + now[2] + now[3], v = now.slice(0, 4).map((q) => (sum ? q / sum : 0)), keep = 1 - now[4];
    $('.big').textContent = money(sum);
    $('svg').innerHTML = stack(0, 330, v, 262, true) + stack(350, 170, v, 262 * keep, false) + `<text x="0" y="294">Now, a year</text><text x="350" y="294">With a system: ${money(sum * keep)}</text>`;
  }
  function run() {
    const p = parts(), goal = [...p, cut / 100], sum = p[0] + p[1] + p[2] + p[3], hrs = V.people * V.hours * WEEKS, fte = (V.people * V.hours) / 40;
    ['a', 'b', 'c', 'd'].forEach((s, i) => ($(`[data-s=${s}]`).textContent = money(p[i]) + ' a year')); all('.cu').forEach((x) => (x.textContent = cur)); all('.cu3 button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cur));
    $('.sum').textContent = sum ? `a year. That’s ${money(sum / 12)} a month${fte >= 0.1 ? `, and ${N(hrs)} hours: the same as ${fte < 0.95 ? N(fte * 100) + '% of one person’s' : fte < 1.05 ? 'one person’s' : N(fte, 1) + ' people’s'} whole year` : ''}.` : 'a year. Either you’ve sorted it, or the numbers are still at zero.';
    $('.cut b').textContent = cut + '%'; $('.cut input').style.setProperty('--p', ((cut - 10) / 80) * 100 + '%');
    $('.win').textContent = sum ? `You’d keep ${money((sum * cut) / 100)} a year. A system that cost that much would pay for itself in twelve months.` : 'There’s nothing to win back yet.';
    all('[data-r]').forEach((r) => { const t = toR(r.dataset.r, V[r.dataset.r]); if (document.activeElement !== r) r.value = t; r.style.setProperty('--p', t / 10 + '%'); });
    const body = `Hello GenWright,\n\nI used the calculator on your Systems page.\n\n${names.map((n, i) => `${n}: ${money(p[i])} a year`).join('\n')}\nTotal: ${money(sum)} a year\n\nPeople doing the admin: ${V.people}, about ${V.hours} hours a week each.\n\nThe part I'd fix first is: `;
    $('.mail').href = `mailto:${o.email || 'hello@genwright.studio'}?subject=${encodeURIComponent('What doing it by hand costs us')}&body=${encodeURIComponent(body)}`;
    cancelAnimationFrame(raf); if (calm) { now = goal; paint(); return; }
    let last = performance.now(); const step = (t) => { const k = 1 - Math.exp(-(t - last) / 90); last = t; let far = 0; now = now.map((v, i) => { const n = v + (goal[i] - v) * k; far = Math.max(far, Math.abs(goal[i] - n) / (i < 4 ? Math.max(1, sum) : 1)); return n; }); if (far < 0.0004) now = goal; paint(); if (now !== goal) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
  }
  el.addEventListener('input', (e) => { const r = e.target.dataset.r, n = e.target.dataset.n; if (r) { V[r] = fromR(r, +e.target.value); $(`[data-n=${r}]`).value = V[r]; } else if (n) V[n] = Math.min(1e6, Math.max(0, parseFloat(e.target.value) || 0)); else cut = +e.target.value; run(); });
  el.addEventListener('focusout', (e) => { const n = e.target.dataset && e.target.dataset.n; if (n) e.target.value = V[n]; });
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { cur = b.dataset.c; run(); } });
  Object.keys(F).forEach((k) => ($(`[data-n=${k}]`).value = V[k])); run();
  return () => { cancelAnimationFrame(raf); el.innerHTML = ''; };
}
