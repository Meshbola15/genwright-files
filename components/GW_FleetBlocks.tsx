// @ts-nocheck
/* GenWright Studio · Fleet blocks
   One set of records that regroups itself. Put it on a #FFCF27 section, width Fill, height Auto.
   In Framer: Assets > Code > New component, paste this whole file, save, then drag it onto the page. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import * as THREE from "https://esm.sh/three@0.159.0"
// The font picked in the panel, or the site's own two. Sizes stay with the component.
const HEAD = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BOOK = '"PP Neue Montreal Book","PP Neue Montreal Regular","PP Neue Montreal","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const face = (f, d = HEAD) => ({ fontFamily: (f && f.fontFamily) || d })

const onCanvas = () => RenderTarget.current() === RenderTarget.canvas
const src = (img) => (img && img.src) || img || ""

const VIEWS = [["place", "Where are they?"], ["status", "What are they doing?"], ["type", "What do we own?"], ["service", "What needs a service?"]]
const DATA = {
"units": [
{
"id": "EX-1307",
"name": "CAT 313 GC",
"status": "On hire",
"color": "#0B0B0D",
"where": "Kirkstall Forge Culvert",
"height": 0.972,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "Within 50 hours"
}
},
{
"id": "EX-1308",
"name": "Komatsu PC138US-11",
"status": "On hire",
"color": "#0B0B0D",
"where": "Sovereign Quarter Block C",
"height": 0.224,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "EX-1309",
"name": "CAT 313 GC",
"status": "Reserved",
"color": "#0000F8",
"where": "Stourton yard",
"height": 0.288,
"groups": {
"status": "Reserved",
"place": "Stourton yard",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "EX-1311",
"name": "Komatsu PC138US-11",
"status": "Available",
"color": "#FFFFFF",
"where": "Calder yard",
"height": 0.64,
"groups": {
"status": "Available",
"place": "Calder yard",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "EX-1312",
"name": "Hitachi ZX130-7",
"status": "On hire",
"color": "#0B0B0D",
"where": "Holbeck Yard Phase 2",
"height": 0.302,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "EX-2003",
"name": "Volvo EC220E",
"status": "On hire",
"color": "#0B0B0D",
"where": "Sovereign Quarter Block C",
"height": 0.24,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "EX-2004",
"name": "CAT 320 GC",
"status": "On hire",
"color": "#0B0B0D",
"where": "Calder Bridge Strengthening",
"height": 0.58,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "More than 150 hours"
}
},
{
"id": "MX-0507",
"name": "Kubota KX057-5",
"status": "Available",
"color": "#FFFFFF",
"where": "Stourton yard",
"height": 0.488,
"groups": {
"status": "Available",
"place": "Stourton yard",
"type": "Excavators",
"service": "50 to 150 hours"
}
},
{
"id": "MX-0508",
"name": "JCB 55Z-1",
"status": "On hire",
"color": "#0B0B0D",
"where": "Thorpe Park Drainage",
"height": 0.856,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Excavators",
"service": "Within 50 hours"
}
},
{
"id": "MX-0511",
"name": "Kubota KX057-5",
"status": "Available",
"color": "#FFFFFF",
"where": "Calder yard",
"height": 0.952,
"groups": {
"status": "Available",
"place": "Calder yard",
"type": "Excavators",
"service": "Within 50 hours"
}
},
{
"id": "MX-0512",
"name": "Takeuchi TB257FR",
"status": "In the workshop",
"color": "#A7ABBD",
"where": "Calder yard",
"height": 0.524,
"groups": {
"status": "In the workshop",
"place": "Calder yard",
"type": "Excavators",
"service": "50 to 150 hours"
}
},
{
"id": "SK-0204",
"name": "Bobcat S650",
"status": "Available",
"color": "#FFFFFF",
"where": "Stourton yard",
"height": 0.072,
"groups": {
"status": "Available",
"place": "Stourton yard",
"type": "Loaders",
"service": "More than 150 hours"
}
},
{
"id": "SK-0206",
"name": "Bobcat S650",
"status": "Waiting for inspection",
"color": "#8AEBA8",
"where": "Stourton yard",
"height": 0.408,
"groups": {
"status": "Waiting for inspection",
"place": "Stourton yard",
"type": "Loaders",
"service": "50 to 150 hours"
}
},
{
"id": "SK-0209",
"name": "CAT 262D3",
"status": "On hire",
"color": "#0B0B0D",
"where": "Calder Bridge Strengthening",
"height": 0.616,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Loaders",
"service": "50 to 150 hours"
}
},
{
"id": "TH-0918",
"name": "JCB 540-140 Hi Viz",
"status": "On hire",
"color": "#0B0B0D",
"where": "Sovereign Quarter Block C",
"height": 0.61,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Telehandlers",
"service": "More than 150 hours"
}
},
{
"id": "TH-0921",
"name": "Manitou MT 1440",
"status": "Overdue",
"color": "#EF3810",
"where": "Ossett Water Main Renewal",
"height": 0.48,
"groups": {
"status": "Overdue",
"place": "Out on site",
"type": "Telehandlers",
"service": "More than 150 hours"
}
},
{
"id": "TH-0924",
"name": "JCB 540-140 Hi Viz",
"status": "On the road",
"color": "#6FA8FF",
"where": "Calder yard",
"height": 0.42,
"groups": {
"status": "On the road",
"place": "Calder yard",
"type": "Telehandlers",
"service": "More than 150 hours"
}
},
{
"id": "TH-0925",
"name": "Manitou MT 1440",
"status": "In the workshop",
"color": "#A7ABBD",
"where": "Calder yard",
"height": 0.924,
"groups": {
"status": "In the workshop",
"place": "Calder yard",
"type": "Telehandlers",
"service": "Within 50 hours"
}
},
{
"id": "SL-1102",
"name": "Genie GS-3246",
"status": "Available",
"color": "#FFFFFF",
"where": "Stourton yard",
"height": 0.448,
"groups": {
"status": "Available",
"place": "Stourton yard",
"type": "Access",
"service": "50 to 150 hours"
}
},
{
"id": "SL-1103",
"name": "Genie GS-3246",
"status": "On hire",
"color": "#0B0B0D",
"where": "Eastmoor Homes",
"height": 0.16,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Access",
"service": "More than 150 hours"
}
},
{
"id": "SL-1107",
"name": "Skyjack SJ4632",
"status": "On hire",
"color": "#0B0B0D",
"where": "Eastmoor Homes",
"height": 0.912,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Access",
"service": "Within 50 hours"
}
},
{
"id": "SL-1108",
"name": "Skyjack SJ4632",
"status": "On hire",
"color": "#0B0B0D",
"where": "Calder Bridge Strengthening",
"height": 0.564,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Access",
"service": "50 to 150 hours"
}
},
{
"id": "BL-1601",
"name": "JLG 450AJ",
"status": "On hire",
"color": "#0B0B0D",
"where": "Eastmoor Homes",
"height": 0.28,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Access",
"service": "More than 150 hours"
}
},
{
"id": "BL-1604",
"name": "Genie Z-45 XC",
"status": "Available",
"color": "#FFFFFF",
"where": "Calder yard",
"height": 0.776,
"groups": {
"status": "Available",
"place": "Calder yard",
"type": "Access",
"service": "50 to 150 hours"
}
},
{
"id": "RL-0412",
"name": "Bomag BW 120 AD-5",
"status": "Available",
"color": "#FFFFFF",
"where": "Stourton yard",
"height": 0.42,
"groups": {
"status": "Available",
"place": "Stourton yard",
"type": "Rollers and dumpers",
"service": "50 to 150 hours"
}
},
{
"id": "RL-0415",
"name": "Hamm HD 12 VV",
"status": "On hire",
"color": "#0B0B0D",
"where": "Garforth Link Road · Plot 4",
"height": 0.952,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Rollers and dumpers",
"service": "Within 50 hours"
}
},
{
"id": "DP-0603",
"name": "Thwaites MACH 2090",
"status": "On hire",
"color": "#0B0B0D",
"where": "Thorpe Park Drainage",
"height": 0.732,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Rollers and dumpers",
"service": "50 to 150 hours"
}
},
{
"id": "DP-0607",
"name": "JCB 6T-2 Hi Viz",
"status": "Available",
"color": "#FFFFFF",
"where": "Calder yard",
"height": 0.08,
"groups": {
"status": "Available",
"place": "Calder yard",
"type": "Rollers and dumpers",
"service": "More than 150 hours"
}
},
{
"id": "DP-0608",
"name": "Thwaites MACH 2090",
"status": "On hire",
"color": "#0B0B0D",
"where": "Ossett Water Main Renewal",
"height": 0.408,
"groups": {
"status": "On hire",
"place": "Out on site",
"type": "Rollers and dumpers",
"service": "50 to 150 hours"
}
}
],
"order": {
"place": [
"Stourton yard",
"Calder yard",
"Out on site"
],
"status": [
"On hire",
"Available",
"Reserved",
"On the road",
"Waiting for inspection",
"In the workshop",
"Overdue"
],
"type": [
"Excavators",
"Access",
"Rollers and dumpers",
"Telehandlers",
"Loaders"
],
"service": [
"Within 50 hours",
"50 to 150 hours",
"More than 150 hours"
]
}
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_FleetBlocks(props) {
    const { scene = 700, ink = "#000000", side = 60, font, style } = props
    const stage = React.useRef(null), live = React.useRef("place")
    const [view, setView] = React.useState("place")
    React.useEffect(() => {
        try { return mountFleet(THREE, stage.current, { ...DATA, ink, view: () => live.current, tall: () => live.current === "service" }) } catch (e) { console.warn("3D skipped", e) }
    }, [ink])
    const keys = [...new Map(DATA.units.map((u) => [u.status, u.color]))]
    const words = { fontSize: 17, lineHeight: 1.2, letterSpacing: "-0.04em", ...face(font) }
    return (
        <div style={{ ...style, position: "relative", width: "100%", color: ink, ...words }}>
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", gap: "20px 60px", justifyContent: "space-between", padding: `0 ${side}px`, pointerEvents: "none" }}>
                <div role="group" aria-label="Sort the fleet" style={{ display: "flex", flexWrap: "wrap", gap: 8, pointerEvents: "auto" }}>
                    {VIEWS.map(([v, t]) => <button key={v} aria-pressed={view === v} onClick={() => { live.current = v; setView(v) }} style={{ height: 46, padding: "0 20px", borderRadius: 99, border: `1px solid ${ink}`, cursor: "pointer", ...words, background: view === v ? ink : "transparent", color: view === v ? "#fff" : ink, transition: "background-color .2s, color .2s" }}>{t}</button>)}
                </div>
                <div style={{ maxWidth: 520, fontSize: 15 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px" }}>{keys.map(([n, c]) => <span key={n}><i style={{ display: "inline-block", width: 13, height: 13, borderRadius: 4, marginRight: 8, verticalAlign: -2, background: c }} />{n}</span>)}</div>
                    <p style={{ margin: "14px 0 0" }}>{view === "service" ? "Taller blocks are closer to their next service." : "Point at a block to see which machine it is."}</p>
                </div>
            </div>
            <div ref={stage} style={{ position: "relative", height: scene + 150, marginTop: -150 }} />
        </div>
    )
}

addPropertyControls(GW_FleetBlocks, {
    scene: { type: ControlType.Number, title: "Scene height", min: 420, max: 1000, step: 10, defaultValue: 700 },
    side: { type: ControlType.Number, title: "Side padding", min: 0, max: 200, defaultValue: 60 },
    ink: { type: ControlType.Color, title: "Text", defaultValue: "#000000" },
    font: { type: ControlType.Font, title: "Font" },
})

function gwKit(THREE) {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const ease = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // A block outline with dovetail joints. e = [bottom, right, top, left]: 1 tail, -1 socket, 0 flat.
  function shape(w, h, e, corner, j) {
    const J = Object.assign({ neck: 0.15, head: 0.235, depth: 0.15, r: 0.036 }, j || {});
    const x = w / 2, y = h / 2;
    const C = [[-x, -y], [x, -y], [x, y], [-x, y]], N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const pts = [];
    for (let i = 0; i < 4; i++) {
      const a = C[i], b = C[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      pts.push([a[0], a[1], Array.isArray(corner) ? corner[i] : corner]);
      if (e[i]) {
        const at = (s, o) => [m[0] + d[0] * s + N[i][0] * o * e[i], m[1] + d[1] * s + N[i][1] * o * e[i], J.r];
        pts.push(at(-J.neck, 0), at(-J.head, J.depth), at(J.head, J.depth), at(J.neck, 0));
      }
    }
    const S = new THREE.Shape(), n = pts.length;
    pts.forEach((p, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const r = Math.min(p[2], la * 0.45, lb * 0.45);
      const p1 = [p[0] + ((a[0] - p[0]) / la) * r, p[1] + ((a[1] - p[1]) / la) * r];
      const p2 = [p[0] + ((b[0] - p[0]) / lb) * r, p[1] + ((b[1] - p[1]) / lb) * r];
      if (i === 0) S.moveTo(p1[0], p1[1]); else S.lineTo(p1[0], p1[1]);
      S.quadraticCurveTo(p[0], p[1], p2[0], p2[1]);
    });
    S.closePath();
    return S;
  }
  // Extruded block with its front face at z = 0
  function block(s, depth, o) {
    o = Object.assign({ bevel: 0.03, gap: 0.006, seg: 4 }, o || {});
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: o.bevel, bevelSize: o.bevel, bevelOffset: -o.bevel - o.gap, bevelSegments: o.seg, curveSegments: 6 });
    g.translate(0, 0, -depth - o.bevel);
    return g;
  }
  // Soft studio reflections without loading an HDR file
  function studio(renderer, level) {
    const s = new THREE.Scene();
    s.background = new THREE.Color().setScalar(level == null ? 0.62 : level);
    const box = (x, y, z, w, h, v) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(v), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    box(-6, 7, 6, 8, 3, 5); box(8, 2, 4, 2, 9, 3.2); box(0, -8, 3, 12, 4, 0.25); box(-9, -1, 2, 2, 7, 1.6);
    const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, 0.035).texture;
    p.dispose();
    return t;
  }
  function plastic(color, o) {
    return new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.52, metalness: 0, clearcoat: 0.22, clearcoatRoughness: 0.3, envMapIntensity: 0.5, emissive: color, emissiveIntensity: 0.12 }, o || {}));
  }
  // Adds a picture to the front face of a material. uMix 0 = plain colour, 1 = picture.
  function withPicture(mat, tex) {
    const u = { uMix: { value: 0 }, uPic: { value: tex } };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPic; varying float vFace;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPic = uv; vFace = normal.z;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vPic; varying float vFace; uniform float uMix; uniform sampler2D uPic;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, texture2D(uPic, vPic).rgb, uMix * smoothstep(0.6, 0.9, vFace));');
    };
    mat.customProgramCacheKey = () => 'gw-picture';
    mat.userData.u = u;
    return mat;
  }
  function picture(url, renderer, done) {
    const t = new THREE.TextureLoader().setCrossOrigin('anonymous').load(url, done);
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return t;
  }
  // Renderer, resize, pause when off screen, reduced motion, clean-up
  function stage(el, o) {
    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y';
    cv.setAttribute('aria-hidden', 'true');
    el.appendChild(cv);
    const renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.dpr || 1.75));
    renderer.shadowMap.enabled = !!o.shadows;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene();
    scene.environment = studio(renderer, o.level);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const st = { cv, renderer, scene, w: 1, h: 1, px: 0, py: 0, inside: false, calm: () => calm.matches };
    let raf = 0, seen = false, last = 0, time = 0, dead = false;
    const size = () => { st.w = el.clientWidth || 1; st.h = el.clientHeight || 1; renderer.setSize(st.w, st.h, false); o.resize && o.resize(st); };
    const loop = (now) => {
      raf = 0; if (dead || !seen) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; if (!calm.matches) time += dt;
      o.frame(st, time, dt);
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver((en) => { seen = en[en.length - 1].isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, { rootMargin: '120px' });
    io.observe(el);
    const move = (e) => { const r = el.getBoundingClientRect(); st.px = ((e.clientX - r.left) / r.width) * 2 - 1; st.py = -(((e.clientY - r.top) / r.height) * 2 - 1); st.inside = Math.abs(st.px) <= 1 && Math.abs(st.py) <= 1; st.px = clamp(st.px, -1, 1); st.py = clamp(st.py, -1, 1); };
    window.addEventListener('pointermove', move, { passive: true });
    st.size = size;
    st.end = () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); scene.traverse((m) => { m.geometry && m.geometry.dispose(); [].concat(m.material || []).forEach((x) => x.dispose()); }); renderer.dispose(); cv.remove(); };
    return st;
  }
  return { clamp, lerp, smooth, ease, rng, shape, block, studio, plastic, withPicture, picture, stage };
}

function mountFleet(THREE, el, o) {
  const K = gwKit(THREE), { clamp, lerp, ease } = K;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200), root = new THREE.Group(), labels = [];
  const S = K.stage(el, { shadows: true, level: 0.75, resize: () => { cur = ''; }, frame });
  let cur = '', since = 0, drop = 0, zoom = 8, zoomTo = 8, cx = 0, cz = 0, first = true;
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(-9, 18, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -0.001; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  S.scene.add(root, sun, floor);
  const geo = K.block(K.shape(0.96, 0.96, [0, 1, 0, -1], 0.09), 0.94, { bevel: 0.03, gap: 0.004 }); geo.translate(0, 0, 0.97); geo.rotateX(-Math.PI / 2);
  const U = o.units.map((d, i) => {
    const m = new THREE.Mesh(geo, K.plastic(new THREE.Color(d.color), { roughness: 0.4 })); m.castShadow = m.receiveShadow = true; m.userData.i = i; root.add(m);
    return { d, m, a: new THREE.Vector3((i % 7) - 3, 7 + i * 0.3, Math.floor(i / 7) - 2), b: new THREE.Vector3(), h0: 0.4, h1: 0.4, up: 0 };
  });
  const tip = document.createElement('div');
  tip.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .15s;background:#0b0b0d;color:#fff;border-radius:14px;padding:12px 15px 13px;font-size:14px;line-height:1.35;letter-spacing:-.02em;white-space:nowrap;z-index:2';
  el.appendChild(tip);

  function plan(view) {
    const names = o.order[view], narrow = S.w < 700, groups = names.map((n) => ({ n, list: U.filter((u) => u.d.groups[view] === n) })).filter((g) => g.list.length);
    if (o.tall && o.tall()) groups.forEach((g) => g.list.sort((a, b) => b.d.height - a.d.height));
    const perRow = narrow ? 2 : groups.length > 5 ? Math.ceil(groups.length / 2) : groups.length; let z = 0, maxX = 0; const rows = [];
    for (let i = 0; i < groups.length; i += perRow) rows.push(groups.slice(i, i + perRow));
    labels.splice(0).forEach((l) => l.d.remove());
    rows.forEach((row) => {
      let x = 0, deep = 0; row.forEach((g) => { g.c = narrow ? 3 : clamp(Math.ceil(Math.sqrt(g.list.length * 1.5)), 2, 6); g.w = Math.min(g.c, g.list.length); g.x = x; x += Math.max(g.w, 1.6) + 1.15; deep = Math.max(deep, Math.ceil(g.list.length / g.c)); });
      const wide = x - 1.15; maxX = Math.max(maxX, wide);
      row.forEach((g) => {
        g.list.forEach((u, i) => { u.a.copy(u.m.position); if (first) u.a.y = 6 + Math.random() * 5; u.h0 = u.m.scale.y; u.b.set(g.x - wide / 2 + (i % g.c) + 0.5, 0, z + (deep - 1 - Math.floor(i / g.c)) * 1.0); u.h1 = o.tall && o.tall() ? lerp(0.12, 2.6, u.d.height) : 0.34; });
        const d = document.createElement('div'); d.innerHTML = '<b style="font-weight:400;font-size:2.7em;letter-spacing:-.07em;line-height:.95"></b><span style="display:block;margin-top:2px"></span>';
        d.firstChild.textContent = g.list.length; d.lastChild.textContent = g.n;
        d.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;font-size:17px;letter-spacing:-.035em;line-height:1.15;opacity:0;transition:opacity .4s .35s;color:' + (o.ink || '#0b0b0d') + ';max-width:' + (narrow ? 120 : 190) + 'px';
        el.appendChild(d); requestAnimationFrame(() => (d.style.opacity = 1)); labels.push({ d, at: new THREE.Vector3(g.x - wide / 2, 0, z + deep - 0.2) });
      });
      z += deep + 2.3;
    });
    cz = (z - 2.3) / 2; root.position.set(narrow ? -0.75 : 0, 0, -cz);
    const a = S.w / S.h; zoomTo = Math.max((maxX + (narrow ? 3 : 2.2)) / a * 0.98, (z - 1) * 0.9 + (o.tall && o.tall() ? 5 : 3.2)); if (first) zoom = zoomTo;
    first = false; since = 0;
  }
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(), v = new THREE.Vector3();
  function frame(s, time, dt) {
    const view = o.view(); if (view !== cur) { cur = view; plan(view); }
    since += s.calm() ? 9 : dt; drop = Math.min(1, drop + (s.calm() ? 1 : dt * 0.9)); floor.material.opacity = 0.2 * drop * drop; zoom = lerp(zoom, zoomTo, s.calm() ? 1 : 0.07);
    const a = s.w / s.h; cam.top = zoom / 2; cam.bottom = -zoom / 2; cam.left = (-zoom * a) / 2; cam.right = (zoom * a) / 2;
    cam.position.set((s.calm() ? 0 : s.px * 1.6) + 4, 17, 17); cam.lookAt(0, o.lift == null ? 1.3 : o.lift, 0.2); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    let over = -1; if (s.inside) { ray.setFromCamera(pt.set(s.px, s.py), cam); const h = ray.intersectObjects(root.children)[0]; if (h) over = h.object.userData.i; }
    U.forEach((u, i) => {
      const t = clamp((since - i * 0.022) / 0.85), e = ease(t); u.up = lerp(u.up, over === i ? 0.42 : 0, 0.16);
      u.m.position.lerpVectors(u.a, u.b, e); u.m.position.y += Math.sin(e * Math.PI) * (1.1 + (i % 5) * 0.35) + u.up; u.m.rotation.y = Math.sin(e * Math.PI) * (i % 2 ? 0.5 : -0.5); u.m.scale.y = lerp(u.h0, u.h1, e);
    });
    labels.forEach((l) => { v.copy(l.at).add(root.position).project(cam); l.d.style.transform = `translate(${((v.x + 1) / 2) * s.w}px,${((1 - v.y) / 2) * s.h}px)`; });
    if (over >= 0) { const d = U[over].d; tip.innerHTML = ''; [d.id + ' · ' + d.status, d.name, d.where].forEach((x, i) => { const p = document.createElement('div'); p.textContent = x; if (i) p.style.opacity = 0.62; tip.appendChild(p); }); const x = ((s.px + 1) / 2) * s.w, y = ((1 - s.py) / 2) * s.h; tip.style.transform = `translate(${Math.min(x + 18, s.w - tip.offsetWidth - 8)}px,${Math.max(8, y - tip.offsetHeight - 14)}px)`; }
    tip.style.opacity = over >= 0 ? 1 : 0;
    s.renderer.render(s.scene, cam);
  }
  S.size();
  return () => { labels.forEach((l) => l.d.remove()); tip.remove(); S.end(); };
}
