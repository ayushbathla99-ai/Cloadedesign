"use client";

import { useEffect, useRef } from "react";

// Full-bleed liquid background in Aqua Splash (Pantone 14-4812 TCX, #85CED1).
// A glossy, slowly flowing liquid surface: the colour sits in soft layers (deep → aqua → foam)
// with thin splash-red currents running through it. No objects, just liquid.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uDark;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

// Height of the liquid surface: domain-warped noise, stretched into long flowing folds.
float height(vec2 p, float t) {
  p *= vec2(0.9, 1.25);
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 2.6 * q + vec2(8.3, 2.8) - 0.4 * t));
  return fbm(p + 2.2 * r);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 1.6;
  vec2 m = (uMouse - 0.5 * uRes) / min(uRes.x, uRes.y) * 1.6;
  float t = uTime * 0.05;

  // the cursor pushes the liquid
  float dm = length(p - m);
  p += (p - m) * 0.12 * exp(-dm * 2.2) * sin(dm * 10.0 - uTime * 1.8);

  float e = 0.004;
  float h = height(p, t);
  float hx = height(p + vec2(e, 0.0), t);
  float hy = height(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3((h - hx) / e * 0.55, (h - hy) / e * 0.55, 1.0));

  // Aqua Splash in layers: deep tide, aqua, light splash, foam
  vec3 abyss = vec3(0.043, 0.247, 0.278);
  vec3 deep  = vec3(0.055, 0.369, 0.400);
  vec3 aqua  = vec3(0.522, 0.808, 0.820);
  vec3 light = vec3(0.780, 0.925, 0.930);
  vec3 foam  = vec3(0.953, 0.984, 0.984);
  vec3 red   = vec3(0.93, 0.13, 0.16);

  float k = smoothstep(0.22, 0.78, h);
  vec3 col = mix(deep, aqua, smoothstep(0.0, 0.38, k));
  col = mix(col, light, smoothstep(0.38, 0.7, k));
  col = mix(col, foam, smoothstep(0.72, 1.0, k));
  col = mix(abyss, col, smoothstep(0.0, 0.12, k));

  // B: dark gradient in the same family (near-black tide → abyss → deep → aqua crests)
  vec3 ink = vec3(0.016, 0.098, 0.114);
  vec3 dcol = mix(ink, abyss, smoothstep(0.0, 0.35, k));
  dcol = mix(dcol, deep, smoothstep(0.35, 0.7, k));
  dcol = mix(dcol, aqua, smoothstep(0.7, 1.0, k) * 0.85);
  col = mix(col, dcol, uDark);

  // layer edges: thin bright rims where one layer folds over the next
  float band = fract(h * 7.0);
  col += vec3(1.0) * smoothstep(0.92, 1.0, band) * 0.08;

  // splash-red currents along two contour lines
  float w = fwidthless(h);
  float red1 = smoothstep(0.0065, 0.0, abs(h - 0.50));
  float red2 = smoothstep(0.0035, 0.0, abs(h - 0.66)) * 0.75;
  float redAmt = max(red1, red2);

  // gloss
  vec3 l = normalize(vec3(-0.45, 0.6, 0.75));
  vec3 v = vec3(0.0, 0.0, 1.0);
  float dif = clamp(dot(n, l), 0.0, 1.0);
  col *= 0.78 + 0.32 * dif;
  col = mix(col, red * (0.75 + 0.35 * dif), redAmt);
  float spec = pow(clamp(dot(reflect(-l, n), v), 0.0, 1.0), 48.0);
  col += mix(vec3(1.0), aqua + 0.3, uDark) * spec * mix(0.55, 0.45, uDark);
  float fres = pow(1.0 - n.z, 2.0);
  col = mix(col, mix(foam, aqua, uDark), fres * mix(0.35, 0.25, uDark));

  gl_FragColor = vec4(col, 1.0);
}
`.replace("float w = fwidthless(h);\n", "");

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

export function AquaLiquid({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.2 : 1;
    const gl = canvas.getContext("webgl", { antialias: false });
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
    const uDark = gl.getUniformLocation(prog, "uDark");
    const host = canvas.closest<HTMLElement>("[data-v]");
    let dark = host?.dataset.v === "b" ? 1 : 0;

    // Soft field: render below native resolution, the browser upscales smoothly.
    const scale = 0.6;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * scale));
      canvas.height = Math.max(1, Math.floor(r.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      mouse.tx = mouse.x = canvas.width * 0.7;
      mouse.ty = mouse.y = canvas.height * 0.6;
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) * scale;
      mouse.ty = (r.height - (e.clientY - r.top)) * scale;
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
      gl.uniform1f(uTime, ((now - start) / 1000) * speed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      dark += ((host?.dataset.v === "b" ? 1 : 0) - dark) * 0.08;
      gl.uniform1f(uDark, dark);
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

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full opacity-0 transition-opacity duration-1000 ${className}`} />;
}
