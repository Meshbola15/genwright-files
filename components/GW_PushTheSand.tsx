// @ts-nocheck
/* GenWright Studio · Push the sand
   The small working version of Undertow. Width Fill, height Auto.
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
export default function GW_PushTheSand({ font, style }) {
    const box = React.useRef(null)
    React.useEffect(() => mountSand(box.current, {}), [])
    return <div ref={box} style={{ ...style, width: "100%", ...face(font) }} />
}

addPropertyControls(GW_PushTheSand, {
    font: { type: ControlType.Font, title: "Font" },
})

function mountSand(el, o) {
  el.innerHTML = `<style>.gws2{position:relative;height:min(70vh,560px);border-radius:16px;overflow:hidden;background:linear-gradient(#FF4F14,#FF9A5E);touch-action:pan-y;color:#1D0F0A;letter-spacing:-.03em}.gws2 canvas{position:absolute;inset:0;width:100%;height:100%}.gws2 p{position:absolute;left:clamp(18px,3vw,40px);top:clamp(16px,2.6vw,34px);margin:0;font-size:clamp(28px,4vw,58px);line-height:1;font-weight:700;letter-spacing:-.04em;max-width:11em;pointer-events:none}.gws2 button{position:absolute;width:54px;height:54px;margin:-27px;border-radius:50%;border:14px solid #FFF6EC;background:#1D0F0A;cursor:grab;touch-action:none;padding:0}.gws2 button:focus-visible{outline:3px solid #fff;outline-offset:3px}.gws2 button span{position:absolute;left:50%;bottom:48px;transform:translateX(-50%);background:#1D0F0A;color:#fff;font-size:14px;line-height:1;padding:7px 10px;border-radius:8px;white-space:nowrap}</style><div class="gws2"><canvas aria-hidden="true"></canvas><p aria-live="polite"></p></div>`;
  const root = el.querySelector('.gws2'), cv = root.querySelector('canvas'), c = cv.getContext('2d'), P = [['Bass', 0.16, 6.5], ['Warmth', 0.38, -2.5], ['Voices', 0.66, 3.5], ['Air', 0.88, -3]].map(([n, x, v]) => ({ n, x, v, s: 0 }));
  const words = { Bass: ['no rumble', 'light bass', 'deep rumble'], Warmth: ['thin middle', '', 'warm middle'], Voices: ['voices far away', '', 'clear voices'], Air: ['dark top', '', 'bright top'] };
  let W = 1, H = 1, raf = 0, seen = false, t = 0; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, grains = Array.from({ length: 2600 }, () => [Math.random(), Math.random() ** 2, Math.random()]);
  const Y = (x) => { let a = 0, b = 0; for (const p of P) { const w = Math.exp(-(((x - p.x) / 0.13) ** 2)); a += w * p.s; b += w; } return H * (0.66 - (a / (b + 0.25)) * 0.032 + Math.sin(x * 9 + t * 0.4) * 0.004); };
  const text = () => { const s = P.map((p) => words[p.n][p.v < -1.5 ? 0 : p.v > 1.5 ? 2 : 1]).filter(Boolean).join(', '); root.querySelector('p').textContent = s ? s[0].toUpperCase() + s.slice(1) + '.' : 'Flat. Just the music.'; };
  P.forEach((p) => { const b = document.createElement('button'); b.setAttribute('role', 'slider'); b.setAttribute('aria-label', p.n); b.setAttribute('aria-valuemin', -10); b.setAttribute('aria-valuemax', 10); b.innerHTML = '<span></span>'; root.appendChild(b); p.b = b; const set = (v) => { p.v = Math.round(Math.max(-10, Math.min(10, v)) * 2) / 2; b.setAttribute('aria-valuenow', p.v); b.firstChild.textContent = `${p.n} ${p.v > 0 ? '+' : p.v < 0 ? '−' : ''}${Math.abs(p.v)} dB`; text(); }; set(p.v); let d = null; b.addEventListener('pointerdown', (e) => { d = [e.clientY, p.v]; b.setPointerCapture(e.pointerId); b.style.cursor = 'grabbing'; }); b.addEventListener('pointermove', (e) => d && set(d[1] - (e.clientY - d[0]) / (H * 0.03))); const up = () => { d = null; b.style.cursor = 'grab'; }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('keydown', (e) => { const k = { ArrowUp: 0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowLeft: -0.5 }[e.key]; if (k) { e.preventDefault(); set(p.v + k); } }); });
  const size = () => { const r = Math.min(2, devicePixelRatio || 1); W = root.clientWidth; H = root.clientHeight; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); };
  const draw = () => { raf = 0; if (!seen) return; t += calm ? 0 : 0.016; P.forEach((p) => (p.s += (p.v - p.s) * (calm ? 1 : 0.14))); c.clearRect(0, 0, W, H); c.fillStyle = '#1D0F0A'; c.beginPath(); c.moveTo(0, H); for (let i = 0; i <= 120; i++) c.lineTo((i / 120) * W, Y(i / 120)); c.lineTo(W, H); c.fill();
    for (const g of grains) { const x = (g[0] + t * 0.004 * (0.3 + g[2])) % 1, y = Y(x), lift = g[1] * H * 0.2; c.globalAlpha = 0.85 - g[1] * 0.7; c.fillRect(x * W, y - lift - Math.abs(Math.sin(t * (0.6 + g[2]) + g[0] * 40)) * 5, 1.7, 1.7); } c.globalAlpha = 1; P.forEach((p) => { p.b.style.left = p.x * W + 'px'; p.b.style.top = Y(p.x) + 'px'; }); raf = requestAnimationFrame(draw); };
  const ro = new ResizeObserver(size); ro.observe(root); size(); const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(draw); }); io.observe(root);
  return () => { seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.innerHTML = ''; };
}
