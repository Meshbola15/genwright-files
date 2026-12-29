// @ts-nocheck
/* GenWright Studio · Axle hero
   The hero: headline, text, two buttons and one axle with a wheel for each project. Width Fill, height 100vh.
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
const SANS = '"Helvetica Neue Regular","Helvetica Neue","Inter Tight",Inter,Helvetica,Arial,sans-serif'
const BTN = `.gwb{display:inline-flex;align-items:center;gap:13px;height:50px;padding:0 24px;border:1px solid currentColor;border-radius:99px;font:400 16px/1 ${HEAD};letter-spacing:-.03em;text-transform:uppercase;white-space:nowrap;background:none;color:inherit;cursor:pointer;position:relative;overflow:hidden;isolation:isolate;transition:color .3s;text-decoration:none;box-sizing:border-box}
.gwb::before{content:"";position:absolute;inset:-1px;background:#000;border-radius:99px;transform:translateY(102%);transition:transform .45s cubic-bezier(.2,.8,.2,1);z-index:-1}.gwb:hover{color:#fff}.gwb:hover::before{transform:none}.gwb svg{width:13px;height:13px}.gwb.i{width:50px;padding:0;justify-content:center}.gwb:focus-visible{outline:2px solid #F95523;outline-offset:4px}
/* The phone layout, set before the script runs so nothing jumps while the page loads */
@media(max-width:979.98px){.gwh-s{min-height:760px!important}.gwh-a{grid-template-columns:minmax(0,1fr)!important;gap:16px!important;padding:92px 18px 0!important}.gwh-h{margin-top:12px!important}.gwh-b{padding:0 18px 32px!important}.gwh-w{display:none!important}}
@media(prefers-reduced-motion:reduce){.gwb,.gwb::before{transition:none}}`
const Ico = ({ d }) => <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>
const UP = "M1.5 12.5 12.5 1.5M3.5 1.5h9v9"
const PROJECTS = [
    {
        "slug": "westmere",
        "name": "Westmere",
        "line": "Runs a construction hire company with two depots, from the first call to the final invoice."
    },
    {
        "slug": "stratum",
        "name": "Stratum",
        "line": "Follows a sample of concrete from the building site to a signed test report."
    },
    {
        "slug": "longhand",
        "name": "Longhand",
        "line": "A calendar and a focus timer where the sun is the clock."
    },
    {
        "slug": "heliora",
        "name": "Heliora",
        "line": "Tells a building owner what the roof is earning and which panels need a clean."
    },
    {
        "slug": "loomline",
        "name": "Loomline",
        "line": "Follows nine tonnes of linen a day through a laundry, ten kilos at a time."
    },
    {
        "slug": "runout",
        "name": "Runout",
        "line": "Your music, played like a record you can touch."
    },
    {
        "slug": "runline",
        "name": "Runline",
        "line": "Watches a bottling line and lets the shift lead write rules for when things go wrong."
    },
    {
        "slug": "kerbline",
        "name": "Kerbline",
        "line": "Shows a town where its bin lorries are, which bins are full and how much gets recycled."
    },
    {
        "slug": "undertow",
        "name": "Undertow",
        "line": "Shapes the sound of the whole computer by pushing sand."
    },
    {
        "slug": "tillery",
        "name": "Tillery",
        "line": "Helps a small online shop get through December without missing a parcel."
    },
    {
        "slug": "classroll",
        "name": "Classroll",
        "line": "Collects school fees kindly and takes the register in under a minute."
    },
    {
        "slug": "werkfluss",
        "name": "Werkfluss",
        "line": "Tells a factory manager what stopped, why it stopped and what it will cost."
    },
    {
        "slug": "aurel",
        "name": "Likeness",
        "line": "Runs three skin clinics as if they were one, from the booking to the follow-up."
    },
    {
        "slug": "steelyard",
        "name": "Steelyard",
        "line": "Plans two weeks of diggers, dumpers and generators across four depots."
    },
    {
        "slug": "clearwell",
        "name": "Clearwell",
        "line": "Lets one technician watch and run a whole water works from a tablet."
    }
]
const Hint = () => <p style={{ padding: 30, font: "16px sans-serif" }}>Choose genwright-wheels.glb in the panel on the right.</p>
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 700
 */
export default function GW_AxleHero(props) {
    const { model, projects = PROJECTS, tag, title, lead, button1, link1, button2, link2, base = "/systems/", auto = true, side = 60, top = 130, background, titleFont, bodyFont, style } = props
    const box = React.useRef(null), stage = React.useRef(null), a = React.useRef(null), b = React.useRef(null), api = React.useRef(null)
    const [at, setAt] = React.useState(0), [narrow, setNarrow] = React.useState(false)
    const url = src(model), p = projects[at % projects.length] || PROJECTS[0], link = (s) => base.replace(/\/?$/, "/") + s
    React.useEffect(() => {
        const ro = new ResizeObserver(() => box.current && setNarrow(box.current.clientWidth < 980)); ro.observe(box.current)
        if (!url) return () => ro.disconnect()
        const band = () => { const y = (e) => e.getBoundingClientRect(), t = y(box.current).top; return [y(a.current).bottom - t - 6, y(b.current).top - t + 24] }
        try {
            api.current = mountShaft(THREE, stage.current, { url, band, ids: projects.map((x) => x.slug), names: projects.map((x) => x.name), start: 0, auto: auto && !onCanvas(), onFocus: setAt, onOpen: (i) => { window.location.href = link(projects[i].slug) } })
        } catch (e) { console.warn("3D skipped", e) }
        return () => { ro.disconnect(); api.current && api.current.end(); api.current = null }
    }, [url, auto, base, narrow, JSON.stringify(projects)])
    const step = (k) => (api.current ? api.current.go(k) : setAt((at + k + projects.length) % projects.length)), head = { margin: 0, fontWeight: 400, fontFamily: SANS, ...face(titleFont) }
    return (
        <section ref={box} className="gwh-s" style={{ ...style, position: "relative", width: "100%", height: "100%", minHeight: narrow ? 760 : 700, overflow: "hidden", isolation: "isolate", background, color: "#000", fontFamily: SANS, letterSpacing: "-0.02em", ...face(bodyFont, BOOK) }}>
            <style dangerouslySetInnerHTML={{ __html: BTN }} />
            <div ref={stage} style={{ position: "absolute", inset: 0 }}>{!url && <Hint />}</div>
            <div ref={a} className="gwh-a" style={{ position: "relative", zIndex: 2, pointerEvents: "none", display: "grid", gridTemplateColumns: narrow ? "minmax(0,1fr)" : "minmax(0,2.35fr) minmax(0,1fr)", gap: narrow ? 16 : "20px 50px", alignItems: "end", maxWidth: "max(1560px, 86vw)", margin: "0 auto", boxSizing: "border-box", padding: `${narrow ? 92 : top}px ${narrow ? 18 : side}px 0` }}>
                <div>
                    <p style={{ ...head, fontSize: 16, lineHeight: 1.2, letterSpacing: "-0.04em", color: "rgba(0,0,0,.56)" }}>{tag}</p>
                    <h1 className="gwh-h" style={{ ...head, marginTop: narrow ? 12 : 22, maxWidth: "10.4em", fontSize: "clamp(42px,5.9vw,max(92px,5.1vw))", lineHeight: 0.92, letterSpacing: "-0.075em", textWrap: "balance" }}>{title}</h1>
                </div>
                <div>
                    <p style={{ margin: "0 0 26px", maxWidth: "24.5em", fontSize: "clamp(17px,1.7vw,max(24px,1.28vw))", lineHeight: 1.3, color: "#272727" }}>{lead}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, pointerEvents: "auto" }}>
                        {button1 && <a className="gwb" href={link1}>{button1} <Ico d={UP} /></a>}
                        {button2 && <a className="gwb" href={link2}>{button2} <Ico d={UP} /></a>}
                    </div>
                </div>
            </div>
            <div style={{ position: "absolute", zIndex: 2, left: 0, right: 0, bottom: 0, pointerEvents: "none" }}>
                <div ref={b} className="gwh-b" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, maxWidth: "max(1560px, 86vw)", margin: "0 auto", boxSizing: "border-box", padding: `0 ${narrow ? 18 : side}px 32px` }}>
                    <div aria-live="polite">
                        <p style={{ ...head, fontSize: "clamp(30px,3.4vw,max(52px,2.8vw))", lineHeight: 1, letterSpacing: "-0.072em" }}>{p.name}</p>
                        {!narrow && <p className="gwh-w" style={{ margin: "8px 0 0", fontSize: 18, lineHeight: 1.35, color: "rgba(0,0,0,.56)" }}>{p.line}</p>}
                    </div>
                    <div style={{ display: "flex", gap: 12, pointerEvents: "auto" }}>
                        {!narrow && <a className="gwb gwh-w" href={link(p.slug)}>View case study <Ico d={UP} /></a>}
                        <button className="gwb i" aria-label="Previous project" onClick={() => step(-1)}><Ico d="M13 7H1.5M6.5 2l-5 5 5 5" /></button>
                        <button className="gwb i" aria-label="Next project" onClick={() => step(1)}><Ico d="M1 7h11.5M7.5 2l5 5-5 5" /></button>
                    </div>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(GW_AxleHero, {
    model: { type: ControlType.File, title: "Wheels model", allowedFileTypes: ["glb", "json"] },
    tag: { type: ControlType.String, title: "Label", defaultValue: "[ Custom systems ]" },
    title: { type: ControlType.String, title: "Headline", defaultValue: "Run the whole business from one place." },
    lead: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "Quotes in a spreadsheet, drivers in a group chat, stock on a whiteboard. We design and build one system around the way your team already works." },
    button1: { type: ControlType.String, title: "Button 1", defaultValue: "Book a 15-min intro" },
    link1: { type: ControlType.Link, title: "Link 1", defaultValue: "https://cal.com/genwright/15min-intro-call" },
    button2: { type: ControlType.String, title: "Button 2", defaultValue: "What is it costing you?" },
    link2: { type: ControlType.String, title: "Link 2", defaultValue: "#cost" },
    base: { type: ControlType.String, title: "Case study base", defaultValue: "/systems/" },
    auto: { type: ControlType.Boolean, title: "Auto advance", defaultValue: true },
    side: { type: ControlType.Number, title: "Side padding", min: 0, max: 200, defaultValue: 60 },
    top: { type: ControlType.Number, title: "Top padding", min: 60, max: 260, defaultValue: 130 },
    background: { type: ControlType.Color, title: "Background", defaultValue: "#FAFAFF" },
    titleFont: { type: ControlType.Font, title: "Headline font" },
    bodyFont: { type: ControlType.Font, title: "Body font" },
    projects: { type: ControlType.Array, title: "Projects", defaultValue: PROJECTS, maxCount: 28, control: { type: ControlType.Object, controls: { slug: { type: ControlType.String }, name: { type: ControlType.String }, line: { type: ControlType.String, displayTextArea: true } } } },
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

function gwWheels(THREE, url) {
  const store = (gwWheels.store = gwWheels.store || {});
  return (store[url] = store[url] || fetch(url).then((r) => { if (!r.ok) throw new Error('Model ' + r.status); return /\.json($|\?)/.test(url) ? r.json().then((j) => Uint8Array.from(atob(j.glb), (c) => c.charCodeAt(0)).buffer) : r.arrayBuffer(); }).then((buf) => {
    const dv = new DataView(buf), jl = dv.getUint32(12, true), g = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), at = 28 + jl;
    const type = { 5120: Int8Array, 5122: Int16Array, 5123: Uint16Array };
    const attr = (i, size) => {
      const a = g.accessors[i], v = g.bufferViews[a.bufferView], T = type[a.componentType], off = at + v.byteOffset;
      if (size === 1) return new THREE.BufferAttribute(new T(buf, off, a.count), 1);
      const st = v.byteStride / T.BYTES_PER_ELEMENT;
      return new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new T(buf, off, a.count * st), st), 3, 0, true);
    };
    const out = {};
    g.nodes.forEach((n) => {
      out[n.name] = g.meshes[n.mesh].primitives.map((p) => {
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', attr(p.attributes.POSITION, 3)); geo.setAttribute('normal', attr(p.attributes.NORMAL, 3)); geo.setIndex(attr(p.indices, 1));
        const lo = g.accessors[p.attributes.POSITION].min, hi = g.accessors[p.attributes.POSITION].max;
        geo.boundingBox = new THREE.Box3(new THREE.Vector3(...lo), new THREE.Vector3(...hi)); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.1);
        return { geo, mat: g.materials[p.material] };
      });
    });
    return out;
  }).catch((e) => { delete store[url]; throw e; }));
}

function gwWheel(THREE, parts, shared) {
  const w = new THREE.Group();
  parts.forEach(({ geo, mat }) => {
    let m = shared && shared[mat.name];
    if (!m) {
      const p = mat.pbrMetallicRoughness, c = p.baseColorFactor, glow = !!mat.emissiveFactor;
      m = new THREE.MeshPhysicalMaterial({ roughness: p.roughnessFactor, metalness: p.metallicFactor, envMapIntensity: p.metallicFactor ? 1.2 : 0.5, clearcoat: mat.extensions && !glow ? 0.55 : 0, clearcoatRoughness: 0.14 });
      m.color.setRGB(c[0], c[1], c[2]); if (glow) { m.emissive.copy(m.color); m.emissiveIntensity = 0.75; }
      if (shared) shared[mat.name] = m;
    }
    const k = new THREE.Mesh(geo, m); k.castShadow = k.receiveShadow = true; w.add(k);
  });
  w.scale.setScalar(1.6);
  const box = new THREE.Group(); box.add(w); return box;
}

function gwLight(THREE, scene, size) {
  const sun = new THREE.DirectionalLight(0xffffff, 2.05); sun.position.set(-4, 7, 7); sun.castShadow = !!size;
  if (size) { sun.shadow.mapSize.set(size, size); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.025; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 24 }); }
  const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(6, -2, 5); scene.add(sun, sun.target, fill); return sun;
}

function mountShaft(THREE, el, o) {
  const K = gwKit(THREE), { clamp, lerp, smooth } = K, N = o.ids.length, phone = Math.min(innerWidth, innerHeight) < 600;
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 80), lean = new THREE.Group(), axle = new THREE.Group(), wheels = [], ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  lean.rotation.z = o.band ? -0.1 : 0.1; axle.rotation.y = 0.74; lean.add(axle);
  let pos = o.start || 0, want = pos, focus = -1, push = 0, idle = 0, held = null, over = -1, lastY = scrollY, up = 0;
  const S = K.stage(el, { shadows: !phone, level: 0.7, dpr: phone ? 1.5 : 1.75, resize, frame });
  S.scene.add(lean); gwLight(THREE, S.scene, phone ? 0 : 2048);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 70, 28), new THREE.MeshStandardMaterial({ color: 0xd4d8e0, metalness: 1, roughness: 0.24 })); rod.rotation.z = Math.PI / 2; rod.castShadow = rod.receiveShadow = true; axle.add(rod);
  const tip = document.createElement('div'); tip.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .15s;background:#0b0b0d;color:#fff;border-radius:9px;padding:7px 11px;font-size:15px;line-height:1.2;white-space:nowrap;z-index:2'; el.appendChild(tip);
  let dead = false;
  gwWheels(THREE, o.url).then((lib) => {
    if (dead) return; const shared = {};
    o.ids.forEach((id, i) => {
      const g = gwWheel(THREE, lib[id], shared), hold = new THREE.Group(), hit = new THREE.Mesh(gwWheel.hit = gwWheel.hit || new THREE.CylinderGeometry(1, 1, 0.5, 20), new THREE.MeshBasicMaterial({ visible: false }));
      hold.rotation.y = -Math.PI / 2; hit.rotation.x = Math.PI / 2; hit.userData.i = i; hold.add(g, hit); axle.add(hold);
      wheels.push({ hold, g, hit, a: i * 1.7, dir: i % 2 ? 1 : -1, sp: 0.16 + ((i * 7) % 5) * 0.05, s: 0.8, lift: 0 });
    });
    el.dataset.ready = '1';
  }).catch((e) => { console.warn(e); o.onFail && o.onFail(); });
  const mod = (x) => ((x % N) + N) % N, near = (d) => { d = mod(d + N / 2) - N / 2; return d; };
  function resize(s) {
    const a = s.w / s.h; cam.aspect = a; const narrow = clamp((1.15 - a) / 0.6);
    cam.position.set(0, 0.55, lerp(clamp(13.6 / Math.pow(a / 1.6, 0.35), 11.5, 15), 14.5, narrow)); cam.lookAt(0, 0, 0);
    lean.position.set(lerp(-0.15, 0.15, narrow), lerp(0.17, 0.35, narrow), 0);
    if (o.band) { const [t, b] = o.band(), u = (2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.length()) / s.h; lean.scale.setScalar(clamp(((b - t) * u) / 3.55, 0.45, 1.3)); lean.position.set(o.x || 0, (s.h / 2 - (t + b) / 2) * u, 0); }
    cam.updateProjectionMatrix();
  }
  const pick = (e) => { const r = el.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(wheels.filter((w) => w.hold.visible).map((w) => w.hit), false)[0]; return h ? h.object.userData.i : -1; };
  const down = (e) => { if (e.button) return; held = { x: e.clientX, y: e.clientY, p: want, moved: false }; idle = -6; };
  const move = (e) => {
    if (held) { const dx = e.clientX - held.x; if (Math.abs(dx) > 6) held.moved = true; if (held.moved) { want = held.p - dx / Math.max(90, S.w * 0.085); push = clamp(push + e.movementX * 0.02, -5, 5); el.style.cursor = 'grabbing'; } return; }
    if (e.pointerType !== 'mouse') return; over = e.target === S.cv ? pick(e) : -1; el.style.cursor = over >= 0 ? 'pointer' : 'grab';
    const show = over >= 0 && over !== focus; tip.style.opacity = show ? 1 : 0; if (show) { const r = el.getBoundingClientRect(); tip.textContent = o.names[over]; tip.style.transform = `translate(${e.clientX - r.left + 14}px,${e.clientY - r.top - 34}px)`; idle = Math.min(idle, -1); }
  };
  const upd = (e) => { if (!held) return; const h = held; held = null; el.style.cursor = 'grab'; if (h.moved) { want = Math.round(want); return; } if (e.type === 'pointercancel') return; const i = pick(e); if (i < 0) return; if (i === focus) o.onOpen && o.onOpen(i); else api.to(i); };
  const out = () => { over = -1; tip.style.opacity = 0; };
  S.cv.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', upd); addEventListener('pointercancel', upd); el.addEventListener('pointerleave', out);
  function frame(s, time, dt) {
    const calm = s.calm(); up = Math.min(1, up + dt / 1.5);
    if (o.auto && !held && !calm && el.dataset.ready) { idle += dt; if (idle > 3.4) { idle = 0; want = Math.round(want) + 1; } }
    const dy = scrollY - lastY; lastY = scrollY; push = lerp(push + clamp(dy * 0.012, -1.4, 1.4), 0, 1 - Math.exp(-dt * 2.2));
    pos = calm ? want : lerp(pos, want, 1 - Math.exp(-dt * 5.5));
    const f = mod(Math.round(want)); if (f !== focus) { focus = f; o.onFocus && o.onFocus(f); }
    wheels.forEach((w, i) => {
      const d = near(i - pos), c = clamp(d, -1, 1), n = smooth(1 - Math.min(1, Math.abs(d)));
      w.hold.visible = d > -7 && d < 13; if (!w.hold.visible) return;
      const intro = calm ? 1 : smooth(clamp(up * 2.4 - Math.abs(d) * 0.13));
      w.lift = lerp(w.lift, over === i && i !== focus ? 1 : 0, 1 - Math.exp(-dt * 10));
      w.hold.position.x = d * 0.8 + c * 1.02 + (1 - intro) * (d < 0 ? -5 : 9); w.hold.position.y = w.lift * 0.14;
      w.s = lerp(0.84, 1.3, n) + w.lift * 0.05; w.hold.scale.setScalar(w.s);
      if (!calm) w.a += dt * (w.dir * lerp(w.sp, 0.34, n) + push * 0.9); w.g.rotation.z = w.a;
    });
    axle.rotation.y = 0.74 + (calm ? 0 : s.px * 0.05); lean.rotation.x = calm ? 0 : -s.py * 0.035;
    s.renderer.render(s.scene, cam);
  }
  const api = { go(k) { idle = -5; want = Math.round(want) + k; }, to(i) { idle = -5; want = Math.round(want) + near(i - Math.round(want)); }, end() { dead = true; S.cv.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', upd); removeEventListener('pointercancel', upd); el.removeEventListener('pointerleave', out); tip.remove(); S.end(); } };
  resize(S); return api;
}
