"use client";

import { useEffect, useRef } from "react";

// The growth system as liquid: five Aqua Splash (Pantone 14-4812 TCX, #85CED1) layers
// stacked like a rising curve, one per pillar, with a splash-red stream (pipeline)
// spiralling up through all of them and breaking out of the top as a splash.
// Ray-marched signed-distance shapes, glossy shading, leans toward the cursor.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

// Centre of layer i: the stack climbs to the right, like a growth curve.
vec3 layerCenter(float i) { return vec3(-0.5 + i * 0.25, -1.0 + i * 0.5, 0.0); }

// x: distance to the Aqua layers, y: distance to the red stream, z: layer index of the nearest layer
vec3 scene(vec3 p) {
  float t = uTime;
  p.xz *= rot(-0.35 + 0.12 * sin(t * 0.3) + uMouse.x * 0.35);
  p.yz *= rot(uMouse.y * 0.15);

  float dA = 1e5;
  float idx = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec3 q = p - layerCenter(fi);
    q.y -= 0.05 * sin(q.x * 3.2 + t * 1.2 + fi) * cos(q.z * 2.6 + t * 0.9 - fi);
    q.xz *= rot(0.08 * sin(t * 0.5 + fi * 1.3));
    float w = 0.82 - fi * 0.07;
    float dl = sdRoundBox(q, vec3(w, 0.03, 0.56 - fi * 0.04), 0.08);
    if (dl < dA) { dA = dl; idx = fi; }
  }

  // red stream: a liquid ribbon spiralling up through every layer
  float dC = 1e5;
  vec3 prev = vec3(0.0);
  for (int k = 0; k < 22; k++) {
    float s = float(k) / 21.0;
    float li = s * 4.6 - 0.3;
    vec3 c = layerCenter(li);
    float a = s * 13.0 - t * 0.9;
    vec3 pt = c + vec3(0.98 * cos(a), 0.0, 0.72 * sin(a));
    if (k > 0) dC = smin(dC, sdCapsule(p, prev, pt, 0.05 + 0.025 * s), 0.05);
    prev = pt;
  }
  // it breaks out of the top layer as a splash of drops
  vec3 top = layerCenter(4.0) + vec3(0.0, 0.2, 0.0);
  for (int k = 0; k < 6; k++) {
    float fk = float(k);
    float a = fk * 1.047 + t * 0.6;
    float rise = fract(t * 0.25 + fk * 0.17);
    vec3 dp = top + vec3(cos(a) * (0.15 + rise * 0.5), 0.1 + rise * 0.7 - rise * rise * 0.6, sin(a) * (0.15 + rise * 0.5));
    dC = smin(dC, length(p - dp) - (0.07 * (1.0 - rise * 0.6)), 0.06);
  }
  dC = smin(dC, length(p - top) - 0.12, 0.12);
  return vec3(dA, dC, idx);
}

float map(vec3 p) {
  vec3 s = scene(p);
  return smin(s.x, s.y, 0.08);
}

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0015;
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) +
                   k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 ro = vec3(2.6, 1.6, 4.4);
  vec3 ta = vec3(0.05, 0.15, 0.0);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.45 * ww);

  vec3 oc = ro;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - 2.6 * 2.6;
  if (b * b - c < 0.0) { gl_FragColor = vec4(0.0); return; }

  float t = max(0.0, -b - sqrt(b * b - c));
  float hit = 0.0;
  for (int i = 0; i < 110; i++) {
    float d = map(ro + rd * t);
    if (d < 0.0012) { hit = 1.0; break; }
    t += d * 0.8;
    if (t > 10.0) break;
  }
  if (hit < 0.5) { gl_FragColor = vec4(0.0); return; }

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  vec3 v = -rd;
  vec3 sc = scene(p);

  // Aqua Splash (Pantone 14-4812) in layers, deepest at the base, lightest at the top
  vec3 aqua = vec3(0.522, 0.808, 0.820);
  vec3 deep = vec3(0.055, 0.369, 0.400);
  vec3 foam = vec3(0.953, 0.984, 0.984);
  float k = sc.z / 4.0;
  vec3 layerCol = mix(mix(deep, aqua, 0.7), mix(aqua, foam, 0.45), k);
  // splash red accent
  vec3 red = vec3(1.0, 0.25, 0.22);
  vec3 redDeep = vec3(0.55, 0.05, 0.08);
  float isRed = smoothstep(0.03, -0.03, sc.y - sc.x);

  vec3 l1 = normalize(vec3(-0.5, 0.9, 0.55));
  vec3 l2 = normalize(vec3(0.9, 0.2, 0.4));
  float wrap = dot(n, l1) * 0.5 + 0.5;
  vec3 colA = mix(deep, layerCol, smoothstep(0.1, 0.8, wrap));
  vec3 colR = mix(redDeep, red, smoothstep(0.1, 0.8, wrap));
  vec3 col = mix(colA, colR, isRed);
  col += mix(aqua, red, isRed) * 0.18 * max(dot(n, l2), 0.0);

  vec3 r = reflect(rd, n);
  vec3 env = mix(deep * 0.7, foam, smoothstep(-0.35, 0.65, r.y));
  env += vec3(1.0) * smoothstep(0.9, 0.98, dot(r, normalize(vec3(-0.4, 0.8, 0.45)))) * 0.6;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  col = mix(col, env, (0.15 + 0.6 * fres) * (1.0 - 0.45 * isRed));

  col += vec3(1.0) * pow(max(dot(reflect(-l1, n), v), 0.0), 110.0) * 1.3;
  col += vec3(1.0) * pow(max(dot(reflect(-l2, n), v), 0.0), 40.0) * 0.3;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function AquaSplash3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(r.width * scale));
      canvas.height = Math.max(1, Math.floor(r.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, ((now - start) / 1000) * (reduced ? 0.2 : 1));
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);
    canvas.style.opacity = "1";

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  );
}
