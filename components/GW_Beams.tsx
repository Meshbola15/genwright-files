// @ts-nocheck
/* GenWright Studio - Beams (Three.js)
   The same 190 beams build a bridge, code, a website, a dashboard and a wheel as the page scrolls. Fill the section with it, then put the text over it. */
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import * as THREE from "https://esm.sh/three@0.159.0"
const N = 190
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const beam = (a, b, w = 0.14, d = w) => ({ a: V(...a), b: V(...b), w, d })
const bar = (x, y, len, w, d = 0.2, z = 0) => beam([x - len / 2, y, z], [x + len / 2, y, z], w, d)
const ring = (cx, cy, z, r, n, w, d) => Array.from({ length: n }, (_, i) => { const p = (k) => { const t = (k / n) * Math.PI * 2; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r, z] }; return beam(p(i + 0.02), p(i + 0.98), w, d) })
/* The first beam of every shape is the orange one */
const SHAPES = [
    () => {
        const o = [], X = (i) => -5 + i * 1.25, y = -0.9, h = 1.75
        for (const z of [1.05, -1.05]) {
            for (let i = 0; i < 8; i++) o.push(beam([X(i), y, z], [X(i + 1), y, z], 0.2))
            for (let i = 1; i < 7; i++) o.push(beam([X(i), y + h, z], [X(i + 1), y + h, z], 0.18))
            for (let i = 1; i < 8; i++) o.push(beam([X(i), y, z], [X(i), y + h, z], 0.1))
            for (let i = 0; i < 4; i++) { o.push(beam([X(i), y, z], [X(i + 1), y + h, z], 0.13)); o.push(beam([X(8 - i), y, z], [X(7 - i), y + h, z], 0.13)) }
        }
        for (let i = 1; i < 8; i++) o.push(beam([X(i), y + h, 1.05], [X(i), y + h, -1.05], 0.1))
        for (let i = 0; i < 36; i++) o.push(beam([-4.86 + i * 0.278, y + 0.13, 0.95], [-4.86 + i * 0.278, y + 0.13, -0.95], 0.06, 0.22))
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) o.push(beam([s * 4.8, y - 0.3 - i * 0.3, 1.15], [s * 4.8, y - 0.3 - i * 0.3, -1.15], 0.27, 0.8 - i * 0.03))
        return [beam([X(3) + 0.02, y + h, 1.05], [X(5) - 0.02, y + h, 1.05], 0.3, 0.3), ...o]
    },
    () => {
        const o = [], line = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; for (const s of [-1, 0, 1]) for (const z of [-0.42, 0, 0.42]) for (let k = 0; k < 4; k++) { const f = (t) => [a[0] + dx * t + nx * s * 0.27, a[1] + dy * t + ny * s * 0.27, z]; o.push(beam(f(k / 4), f((k + 1) / 4), 0.24, 0.38)) } }
        for (const s of [-1, 1]) { line([s * 1.95, 1.75], [s * 4.1, 0]); line([s * 4.1, 0], [s * 1.95, -1.75]) }
        return [beam([-0.72, -2.2, 0], [0.72, 2.2, 0], 0.5, 0.9), ...o]
    },
    () => {
        const o = [bar(0, 2.65, 8.9, 0.16, 0.3), bar(0, -2.65, 8.9, 0.16, 0.3), beam([-4.4, -2.6, 0], [-4.4, 2.6, 0], 0.16, 0.3), beam([4.4, -2.6, 0], [4.4, 2.6, 0], 0.16, 0.3), bar(0, 2.02, 8.7, 0.08, 0.2)]
        for (let i = 0; i < 3; i++) o.push(bar(-4.05 + i * 0.32, 2.33, 0.2, 0.2, 0.25))
        o.push(bar(0.4, 2.33, 3, 0.2, 0.18), bar(-2.35, 1.35, 3.3, 0.42, 0.3), bar(-2.75, 0.78, 2.5, 0.42, 0.3))
        for (let i = 0; i < 3; i++) o.push(bar(-2.6 - i * 0.1, 0.22 - i * 0.24, 2.8 - i * 0.2, 0.1, 0.12))
        for (let i = 0; i < 9; i++) o.push(bar(2.15, 1.55 - i * 0.31, 3.8, 0.28, 0.24 + 0.18 * Math.sin(i * 0.9) ** 2))
        for (let c = 0; c < 3; c++) for (let i = 0; i < 3; i++) o.push(bar(-2.85 + c * 2.86, -1.62 - i * 0.29, 2.6, 0.26, 0.24))
        return [bar(-3.35, -0.86, 1.35, 0.44, 0.55), ...o]
    },
    () => {
        const o = [], H = [3, 5, 4, 7, 6, 0, 8]
        for (let i = 0; i < 7; i++) o.push(bar(0, -2.35, 9, 0.05, 0.05, -1.5 + i * 0.5))
        for (let i = 0; i < 9; i++) o.push(beam([-4.5 + i * 1.125, -2.35, -1.5], [-4.5 + i * 1.125, -2.35, 1.5], 0.05))
        H.forEach((n, c) => { for (let i = 0; i < n; i++) o.push(bar(-3.9 + c * 0.86, -2.1 + i * 0.38, 0.66, 0.33, 0.8)) })
        o.push(...ring(3.45, 0.85, 0, 1.15, 26, 0.42, 0.5))
        const P = [-0.7, 0.15, -0.15, 0.95, 0.65, 2, 1.45]; for (let i = 0; i < 6; i++) o.push(beam([-3.9 + i * 0.86, P[i] + 0.55, 0.1], [-3.9 + (i + 1) * 0.86, P[i + 1] + 0.55, 0.1], 0.09, 0.2))
        return [beam([-3.9 + 5 * 0.86, -2.27, 0], [-3.9 + 5 * 0.86, 1.5, 0], 0.66, 0.8), ...o]
    },
    () => {
        const o = [...ring(0, 0, 0.6, 2.45, 34, 0.36, 0.62), ...ring(0, 0, 0.6, 2.1, 26, 0.1, 0.74), ...ring(0, 0, 0.6, 0.46, 10, 0.22, 0.8), ...ring(0, 0, -3.2, 2.45, 34, 0.36, 0.62), ...ring(0, 0, -3.2, 0.46, 8, 0.22, 0.8)]
        for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); for (const z of [0.78, 0.42]) o.push(beam([c * 0.5, s * 0.5, z], [c * 2.08, s * 2.08, z], 0.13, 0.1)); o.push(beam([c * 0.5, s * 0.5, -3.2], [c * 2.3, s * 2.3, -3.2], 0.13, 0.12)) }
        return [beam([0, 0, 1.35], [0, 0, -4], 0.44, 0.44), ...o]
    },
]
const place = (list) => {
    const [key, ...rest] = list
    while (rest.length < N - 1) { let k = 0, m = 0; rest.forEach((b, i) => { const l = b.a.distanceTo(b.b); if (l > m) { m = l; k = i } }); const b = rest[k], mid = b.a.clone().lerp(b.b, 0.5); rest.splice(k, 1, { ...b, b: mid }, { ...b, a: mid.clone() }) }
    rest.length = N - 1
    rest.sort((p, q) => p.a.x + p.b.x + (p.a.y + p.b.y) * 0.35 - (q.a.x + q.b.x + (q.a.y + q.b.y) * 0.35))
    const X = V(), Y = V(), Z = V(), M = new THREE.Matrix4()
    return [key, ...rest].map((b) => {
        X.copy(b.b).sub(b.a); const len = X.length(); X.normalize(); Z.set(0, 0, 1); if (Math.abs(X.z) > 0.9) Z.set(1, 0, 0)
        Y.copy(Z).cross(X).normalize(); if (Y.y < -0.01) Y.negate(); Z.copy(X).cross(Y).normalize()
        return { p: b.a.clone().lerp(b.b, 0.5), q: new THREE.Quaternion().setFromRotationMatrix(M.makeBasis(X, Y, Z)), s: V(Math.max(0.05, len - 0.035), b.w, b.d) }
    })
}
const soft = () => {
    const n = 5, h = 0.5 / n, g = new THREE.BoxGeometry(1, 1, 1, n, n, n).toNonIndexed(), P = g.attributes.position, M = g.attributes.normal, S = new Float32Array(P.count * 3), v = V()
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const z = [Math.sign(v.x), Math.sign(v.y), Math.sign(v.z)]; S.set(z, i * 3); v.set(v.x - z[0] * h, v.y - z[1] * h, v.z - z[2] * h).normalize(); M.setXYZ(i, v.x, v.y, v.z) }
    g.setAttribute("sgn", new THREE.BufferAttribute(S, 3)); return g
}
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), cut = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
function mount(el, root, o) {
    const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" })
    gl.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 810 ? 1.75 : 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.toneMapping = THREE.NoToneMapping
    Object.assign(gl.domElement.style, { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }); el.appendChild(gl.domElement)
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 0.1, 80), room = new THREE.Scene(), lamp = (x, y, z, w, h, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m) }
    room.background = new THREE.Color(0.62, 0.62, 0.68); lamp(0, 9, 2, 12, 6, 5); lamp(-9, 2, 5, 3, 9, 3); lamp(9, 3, 3, 2, 8, 3.4); lamp(0, -8, 0, 14, 14, 0.25)
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(room, 0.03); scene.environment = env.texture
    const sun = new THREE.DirectionalLight(0xffffff, 1.9); sun.position.set(-4, 9, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 30 }); scene.add(sun, new THREE.AmbientLight(0xffffff, 0.2))
    const geo = soft(), mat = new THREE.MeshPhysicalMaterial({ roughness: 0.42, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.18, envMapIntensity: 0.42 })
    // Rounds every edge by the same amount, however long the beam is, and keeps the colours full
    mat.onBeforeCompile = (x) => {
        x.vertexShader = x.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 sgn;").replace("#include <beginnormal_vertex>", "vec3 bs = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vec3 objectNormal = normal * bs;").replace("#include <begin_vertex>", "vec3 bz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); float br = min(0.05, 0.3 * min(bz.x, min(bz.y, bz.z))); vec3 transformed = sgn * 0.5 + (normal - sgn) * br / bz;")
        x.fragmentShader = x.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.26;")
    }
    const mesh = new THREE.InstancedMesh(geo, mat, N)
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false
    const group = new THREE.Group(); group.add(mesh); scene.add(group)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.13 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.75; floor.receiveShadow = true; scene.add(floor)
    const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }, C = [o.main, o.main, o.main, o.main, o.dark, o.main, o.main, o.light].map((c) => new THREE.Color(c)), key = new THREE.Color(o.accent)
    for (let i = 0; i < N; i++) mesh.setColorAt(i, i ? C[Math.floor(rnd(i, 1) * C.length)] : key)
    const S = SHAPES.map((f) => place(f())), push = Array.from({ length: N }, () => V(0, 0, 0)), p = V(), q = new THREE.Quaternion(), e = new THREE.Euler(), t2 = new THREE.Quaternion(), s = V(), m = new THREE.Matrix4(), ray = new THREE.Raycaster(), wall = new THREE.Plane(), hit = V(), loc = V(), dir = V()
    const YAW = [-0.5, -0.42, -0.36, -0.52, -0.72], PITCH = [0.13, 0.1, 0.08, 0.2, 0.1]
    let W = 1, H = 1, raf = 0, on = true, born = 0, seen = null, mx = 0, my = 0, lx = 0, ly = 0, live = false, roll = 0, last = 0
    const size = () => { W = el.clientWidth || 1; H = el.clientHeight || 1; gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix() }
    const want = () => { const r = root.getBoundingClientRect(); return cut(-r.top / (H || 1) - 1, 0, S.length - 1) }
    const draw = (now) => {
        raf = 0
        if (!born) born = now
        const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now
        const goal = want(); seen = seen == null || o.calm ? goal : seen + (goal - seen) * Math.min(1, dt * 7)
        const k = Math.min(S.length - 2, Math.floor(seen)), f = seen - k, from = S[k], to = S[k + 1], age = o.calm ? 9 : (now - born) / 1000, tall = W / H < 1.05
        lx += (mx - lx) * Math.min(1, dt * 4); ly += (my - ly) * Math.min(1, dt * 4)
        const mix = ease(cut((f - 0.2) / 0.6)), y = YAW[k] + (YAW[k + 1] - YAW[k]) * mix, x = PITCH[k] + (PITCH[k + 1] - PITCH[k]) * mix
        group.rotation.set(x + ly * 0.1, y + lx * 0.28 + (o.calm ? 0 : Math.sin(now / 4200) * 0.045), 0)
        const need = tall ? 9.6 / (W / H) : Math.max(8.1, 13.4 / (W / H)), dist = need / 2 / Math.tan((cam.fov * Math.PI) / 360), hero = 1 - cut(-root.getBoundingClientRect().top / H)
        cam.position.set(0, 0.9, dist); cam.lookAt(0, 0, 0); group.position.set(tall ? 0 : 1.9 - hero * 0.4, tall ? need * 0.13 : -hero * 0.55, 0); floor.position.y = group.position.y - 2.95
        cam.updateMatrixWorld(); group.updateMatrixWorld()
        if (live) { ray.setFromCamera({ x: mx, y: -my }, cam); dir.copy(cam.position).normalize(); wall.setFromNormalAndCoplanarPoint(dir, group.position); live = !!ray.ray.intersectPlane(wall, hit); group.worldToLocal(loc.copy(hit)) }
        roll += dt * 0.35 * cut(seen - 3.2)
        for (let i = 0; i < N; i++) {
            const A = from[i], B = to[i], lag = (i / N) * 0.38 + rnd(i, 2) * 0.12, t = ease(cut((f - 0.14 - lag * 0.62) / 0.4)), arc = Math.sin(Math.PI * t)
            p.copy(A.p).lerp(B.p, t); q.copy(A.q).slerp(B.q, t); s.copy(A.s).lerp(B.s, t)
            if (arc > 0.001) { p.z += arc * (1.2 + rnd(i, 3) * 3.4) * (i % 2 ? 1 : -1); p.y += arc * (rnd(i, 4) - 0.3) * 2.6; t2.setFromEuler(e.set(arc * (rnd(i, 5) - 0.5) * 3, arc * (rnd(i, 6) - 0.5) * 3, 0)); q.multiply(t2) }
            if (roll && k === S.length - 2 && i) { const a = roll * t, c = Math.cos(a), d = Math.sin(a), X = p.x; p.x = X * c - p.y * d; p.y = X * d + p.y * c; t2.setFromAxisAngle(dir.set(0, 0, 1), a); q.premultiply(t2) }
            const g = 1 - ease(cut((age - 0.15 - rnd(i, 7) * 0.7) / 1.15)); if (g > 0.001) { p.y += g * (4 + rnd(i, 8) * 7); p.x += g * (rnd(i, 9) - 0.5) * 9; p.z += g * (rnd(i, 10) - 0.5) * 9; t2.setFromEuler(e.set(g * 4 * rnd(i, 5), g * 3 * rnd(i, 6), g * 2)); q.multiply(t2) }
            const v = push[i]; let tx = 0, ty = 0, tz = 0; if (live) { const dx = p.x - loc.x, dy = p.y - loc.y, r2 = dx * dx + dy * dy; if (r2 < 2.4) { const z = Math.pow(1 - r2 / 2.4, 2), l = Math.sqrt(r2) || 1; tx = (dx / l) * z * 0.55; ty = (dy / l) * z * 0.55; tz = z * (0.5 + rnd(i, 11) * 1.1) } }
            const n = Math.min(1, dt * 7); v.x += (tx - v.x) * n; v.y += (ty - v.y) * n; v.z += (tz - v.z) * n; p.add(v)
            mesh.setMatrixAt(i, m.compose(p, q, s))
        }
        mesh.instanceMatrix.needsUpdate = true; gl.render(scene, cam); if (on && !o.calm) raf = requestAnimationFrame(draw)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }, move = (ev) => { const r = el.getBoundingClientRect(); mx = cut(((ev.clientX - r.left) / W) * 2 - 1, -1, 1); my = cut(((ev.clientY - r.top) / H) * 2 - 1, -1, 1); live = ev.pointerType === "mouse" }, out = () => { live = false; mx = my = 0 }
    const eye = new IntersectionObserver((a) => { on = a[a.length - 1].isIntersecting; last = 0; if (on) kick() }), ro = new ResizeObserver(() => { size(); kick() })
    size(); ro.observe(el); eye.observe(root); if (!o.calm) { addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("mouseleave", out) } else addEventListener("scroll", kick, { passive: true }); kick()
    return () => { on = false; cancelAnimationFrame(raf); eye.disconnect(); ro.disconnect(); removeEventListener("pointermove", move); removeEventListener("scroll", kick); document.documentElement.removeEventListener("mouseleave", out); geo.dispose(); mat.dispose(); env.dispose(); pm.dispose(); gl.dispose(); gl.domElement.remove() }
}
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 * @framerIntrinsicWidth 1440
 * @framerIntrinsicHeight 900
 */
export default function GW_Beams({ main = "#0000F8", accent = "#F95523", dark = "#00009C", light = "#C9CEFF", style }) {
    const root = React.useRef(null), stage = React.useRef(null), canvas = RenderTarget.current() === RenderTarget.canvas
    React.useEffect(() => {
        try { return mount(stage.current, root.current, { main, accent, dark, light, calm: canvas || matchMedia("(prefers-reduced-motion: reduce)").matches }) } catch (e) { console.warn("3D is not available here", e) }
    }, [main, accent, dark, light])
    return <div ref={root} style={{ ...style, width: "100%", height: "100%" }}><div ref={stage} role="img" aria-label="Blue beams that form a bridge, then code, a website, a dashboard and a wheel" style={{ position: "sticky", top: 0, width: "100%", height: canvas ? "min(100%, 900px)" : "100svh", overflow: "hidden" }} /></div>
}
addPropertyControls(GW_Beams, { main: { type: ControlType.Color, title: "Beams", defaultValue: "#0000F8" }, accent: { type: ControlType.Color, title: "Key beam", defaultValue: "#F95523" }, dark: { type: ControlType.Color, title: "Dark ones", defaultValue: "#00009C" }, light: { type: ControlType.Color, title: "Light ones", defaultValue: "#C9CEFF" } })
