// @ts-nocheck
/* GenWright Studio · Layer stack
   The four layers of a system in 3D, linked to a list. Put it on a black section, width Fill, height Auto.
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

const LAYERS = [
    { title: "Interface", text: "What your team sees. One screen for each job, built in React and TypeScript, for the depot laptop and the phone in the cab.", code: '<AvailabilityBoard depot="Stourton" from={fri} to={sun} />' },
    { title: "Rules", text: "How your business decides, written once. The quote form, the calendar and the workshop ask the same question and get the same answer.", code: "isFree(unit, from, to)\n// checks hires, holds, workshop jobs, inspections" },
    { title: "Data", text: "One record for each customer, job and machine, in Postgres. People see what their role allows, and changes keep their history.", code: "create policy own_depot on hires\n  using (depot_id = my_depot());" },
    { title: "Connections", text: "Accounts, email, maps and any tools you want to keep. When something happens in one, the others hear about it.", code: 'on("invoice.paid", (invoice) => accounts.sync(invoice))' },
]
const COLORS = ["#FAFAFF", "#F95523", "#E9E6DC", "#0000F8"]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function GW_LayerStack(props) {
    const { image, layers = LAYERS, colors = COLORS, headingFont, bodyFont, style } = props
    const box = React.useRef(null), stage = React.useRef(null), live = React.useRef(0)
    const [on, setOn] = React.useState(0), [narrow, setNarrow] = React.useState(false), id = React.useId()
    const pick = (i) => { live.current = i; setOn(i) }
    React.useEffect(() => {
        const ro = new ResizeObserver(() => setNarrow(box.current && box.current.clientWidth < 800)); ro.observe(box.current)
        let stop = () => {}
        try {
            stop = mountStack(THREE, stage.current, { image: src(image), colors, active: () => live.current, onPick: pick, spread: () => {
                if (onCanvas()) return 1
                const r = stage.current ? stage.current.getBoundingClientRect() : { top: 0 }
                return Math.min(1, Math.max(0, (window.innerHeight * 0.95 - r.top) / (window.innerHeight * 0.75)))
            } })
        } catch (e) { console.warn("3D skipped", e) }
        return () => { ro.disconnect(); stop() }
    }, [src(image), JSON.stringify(colors)])
    const line = "1px solid rgba(255,255,255,.24)"
    return (
        <div ref={box} style={{ ...style, display: "grid", gridTemplateColumns: narrow ? "minmax(0,1fr)" : "minmax(0,1.25fr) minmax(0,1fr)", gap: narrow ? 20 : 70, alignItems: "center", width: "100%", color: "#fff" }}>
            <div ref={stage} style={{ position: "relative", height: narrow ? 440 : 700 }} />
            <div style={{ borderBottom: line }}>
                {layers.map((l, i) => (
                    <div key={i} style={{ borderTop: line }}>
                        <button id={id + i} aria-expanded={on === i} onClick={() => pick(i)} style={{ all: "unset", boxSizing: "border-box", width: "100%", cursor: "pointer", padding: "20px 0", fontSize: 34, lineHeight: 1, letterSpacing: "-0.06em", ...face(headingFont), color: on === i ? "#fff" : "#8D8D98", transition: "color .25s" }}>{l.title}</button>
                        <div role="region" aria-labelledby={id + i} style={{ display: "grid", gridTemplateRows: on === i ? "1fr" : "0fr", transition: "grid-template-rows .5s cubic-bezier(.2,.8,.2,1)" }}>
                            <div style={{ overflow: "hidden", minWidth: 0 }}>
                                <p style={{ margin: 0, maxWidth: "30em", fontSize: 18, lineHeight: 1.35, letterSpacing: "-0.02em", ...face(bodyFont, BOOK), color: "rgba(255,255,255,.8)" }}>{l.text}</p>
                                <pre style={{ margin: "16px 0 26px", padding: "16px 18px", borderRadius: 10, background: "#141418", color: "#D6D6DE", font: '14px/1.65 "Fragment Mono", ui-monospace, Menlo, monospace', whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{l.code}</pre>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

addPropertyControls(GW_LayerStack, {
    image: { type: ControlType.ResponsiveImage, title: "Top screen" },
    layers: { type: ControlType.Array, title: "Layers", maxCount: 4, defaultValue: LAYERS, control: { type: ControlType.Object, controls: { title: { type: ControlType.String }, text: { type: ControlType.String, displayTextArea: true }, code: { type: ControlType.String, displayTextArea: true } } } },
    colors: { type: ControlType.Array, title: "Colours", control: { type: ControlType.Color }, defaultValue: COLORS, maxCount: 4 },
    headingFont: { type: ControlType.Font, title: "Heading" },
    bodyFont: { type: ControlType.Font, title: "Body" },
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

function mountStack(THREE, el, o) {
  const K = gwKit(THREE), { clamp, lerp } = K, rnd = K.rng(5);
  const colors = o.colors || ['#FAFAFF', '#F95523', '#E9E6DC', '#0000F8'];
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100), root = new THREE.Group(), layers = [];
  const S = K.stage(el, { shadows: true, level: 0.4, resize, frame });
  const W = 4.5, H = 3, sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(-3, 10, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.001; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
  S.scene.add(root, sun);
  const plateG = K.block(K.shape(W, H, [0, 1, 0, -1], 0.2, { neck: 0.42, head: 0.62, depth: 0.36, r: 0.07 }), 0.16, { bevel: 0.05 });
  const P = plateG.attributes.position, uv = plateG.attributes.uv;
  for (let i = 0; i < P.count; i++) uv.setXY(i, clamp((P.getX(i) + W / 2) / (W + 0.36)), (P.getY(i) + H / 2) / H);
  const tex = o.image ? K.picture(o.image, S.renderer) : null;
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group(); g.rotation.x = -Math.PI / 2; root.add(g);
    let mat = K.plastic(new THREE.Color(colors[i])); if (i === 0 && tex) { mat = K.withPicture(mat, tex); mat.userData.u.uMix.value = 1; }
    const plate = new THREE.Mesh(plateG, mat); plate.castShadow = plate.receiveShadow = true; plate.userData.layer = i; g.add(plate);
    layers.push({ g, mats: [mat], base: [mat.color.clone()], y: 0, on: 0, bits: [] });
  }
  const part = (i, geo, color, x, y, z) => { const L = layers[i], m = new THREE.Mesh(geo, K.plastic(new THREE.Color(color))); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.layer = i; L.g.add(m); L.mats.push(m.material); L.base.push(m.material.color.clone()); L.bits.push(m); return m; };
  // Rules: interlocking gates
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) part(1, K.block(K.shape(0.72, 0.72, [0, c < 4 ? 1 : 0, 0, c ? -1 : 0], 0.06, { neck: 0.1, head: 0.16, depth: 0.1, r: 0.025 }), 0.12, { bevel: 0.022 }), (r * 5 + c) % 4 === 1 ? '#1D1D20' : '#FFD9CB', (c - 2) * 0.72 - 0.1, (r - 1) * 0.86, 0.14);
  // Data: rows of records
  const cell = new THREE.BoxGeometry(1, 0.26, 0.09);
  for (let r = 0; r < 6; r++) { let x = -W / 2 + 0.52; [0.4, 0.95, 0.65, 0.95 * (0.5 + rnd() * 0.5)].forEach((w, c) => { const m = part(2, cell, c === 3 && r % 3 === 1 ? '#F95523' : c ? '#8D92A6' : '#1D1D20', x + w / 2, (2.5 - r) * 0.42, 0.05); m.scale.x = w; x += w + 0.1; }); }
  // Connections: ports
  const peg = new THREE.CylinderGeometry(0.17, 0.17, 0.4, 28); peg.rotateX(Math.PI / 2);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) part(3, peg, (r + c) % 3 ? '#FAFAFF' : '#F95523', (c - 2) * 0.76 - 0.1, (r - 1) * 0.84, 0.1);
  // Records travelling between the layers
  const rail = new THREE.CylinderGeometry(0.012, 0.012, 1, 6), dot = new THREE.SphereGeometry(0.075, 18, 14), rails = [];
  [[-1.75, 1.1], [1.7, 1.1], [-1.75, -1.1], [1.7, -1.1]].forEach(([x, z], i) => {
    const a = new THREE.Mesh(rail, new THREE.MeshBasicMaterial({ color: 0x8d92a6, transparent: true, opacity: 0.55 })), b = new THREE.Mesh(dot, new THREE.MeshBasicMaterial({ color: i % 2 ? 0xf95523 : 0xfafaff }));
    a.position.set(x, 0, z); b.position.set(x, 0, z); root.add(a, b); rails.push({ a, b, ph: i * 0.27, up: i % 2 });
  });
  function resize(s) {
    const a = s.w / s.h, h = Math.max(7.6, 6.4 / a); cam.top = h / 2; cam.bottom = -h / 2; cam.left = (-h * a) / 2; cam.right = (h * a) / 2;
    cam.position.set(6.4, 8.4, 12.4); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
  }
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  const hit = () => { ray.setFromCamera(pt.set(S.px, S.py), cam); const h = ray.intersectObjects(layers.map((l) => l.g), true)[0]; return h ? h.object.userData.layer : -1; };
  const click = () => { const i = hit(); if (i >= 0 && o.onPick) o.onPick(i); };
  S.cv.addEventListener('click', click);
  const dark = new THREE.Color('#0b0b0d'); let sp = 0, turn = 0;
  function frame(s, time) {
    sp = s.calm() ? 1 : lerp(sp, clamp(o.spread ? o.spread() : 1), 0.09);
    const act = o.active ? o.active() : 0, gap = lerp(0.42, 1.5, sp); turn = lerp(turn, s.inside && !s.calm() ? s.px * 0.22 : 0, 0.05); root.rotation.y = turn - (1 - sp) * 0.7;
    layers.forEach((L, i) => {
      L.on = lerp(L.on, act === i ? 1 : 0, 0.1); L.g.position.y = (1.5 - i) * gap + L.on * 0.12; L.g.position.x = L.on * 0.28; L.g.position.z = L.on * 0.28;
      L.mats.forEach((m, j) => { m.color.copy(L.base[j]).lerp(dark, 0.5 * (1 - L.on)); m.emissive.copy(m.color); if (m.userData.u) m.userData.u.uMix.value = 0.3 + 0.7 * L.on; m.envMapIntensity = 0.25 + 0.4 * L.on; });
      L.bits.forEach((b, j) => { if (i === 1) b.position.z = 0.14 + L.on * Math.max(0, Math.sin(time * 2.2 - j * 0.55)) * 0.26; if (i === 3) b.position.z = 0.1 + L.on * (Math.sin(time * 1.8 + j * 1.3) * 0.5 + 0.5) * 0.26; if (i === 2) b.position.x += 0; if (i === 2) b.position.z = 0.05 + L.on * Math.max(0, Math.sin(time * 1.7 - Math.floor(j / 4) * 0.7)) * 0.16; });
    });
    rails.forEach((r) => { const h = gap * 3; r.a.scale.y = h; const u = (time * 0.22 + r.ph) % 1; r.b.position.y = lerp(-h / 2, h / 2, r.up ? u : 1 - u); r.b.scale.setScalar(sp); });
    s.cv.style.cursor = s.inside && hit() >= 0 ? 'pointer' : '';
    s.renderer.render(s.scene, cam);
  }
  S.size();
  return () => { S.cv.removeEventListener('click', click); tex && tex.dispose(); S.end(); };
}
