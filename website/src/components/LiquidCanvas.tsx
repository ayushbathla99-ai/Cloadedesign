"use client";

import { useEffect, useRef } from "react";

// Interactive "Liquid Aqua" surface: a domain-warped noise field in WebGL,
// tinted with the Aqua Splash palette and pushed around by the cursor.
// Falls back to the CSS aurora behind it if WebGL is unavailable.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntensity;

vec3 hash3(vec2 p) {
  vec3 q = vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)));
  return fract(sin(q) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash3(i).x;
  float b = hash3(i + vec2(1.0, 0.0)).x;
  float c = hash3(i + vec2(0.0, 1.0)).x;
  float d = hash3(i + vec2(1.0, 1.0)).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
  vec2 m = (uMouse - 0.5 * uRes.xy) / min(uRes.x, uRes.y);

  float t = uTime * 0.06;

  // cursor ripple
  float dm = length(p - m);
  p += (p - m) * 0.18 * exp(-dm * 3.0) * sin(dm * 18.0 - uTime * 2.4);

  vec2 q = vec2(fbm(p * 1.6 + t), fbm(p * 1.6 - t + 5.2));
  vec2 r = vec2(fbm(p * 1.4 + 3.0 * q + vec2(1.7, 9.2) + 1.2 * t), fbm(p * 1.4 + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.2 + 3.5 * r);

  vec3 abyss = vec3(0.012, 0.078, 0.090);
  vec3 deep = vec3(0.039, 0.180, 0.200);
  vec3 aqua = vec3(0.078, 0.784, 0.761);
  vec3 glow = vec3(0.369, 0.949, 0.890);
  vec3 violet = vec3(0.545, 0.486, 1.0);
  vec3 coral = vec3(1.0, 0.435, 0.380);
  vec3 sun = vec3(1.0, 0.784, 0.341);

  vec3 col = mix(abyss, deep, smoothstep(0.1, 0.6, f));
  col = mix(col, aqua, smoothstep(0.45, 0.85, f) * 0.85);
  col = mix(col, violet, smoothstep(0.55, 0.95, length(q)) * 0.45);
  col = mix(col, coral, smoothstep(0.75, 1.0, r.x) * 0.35);
  col = mix(col, sun, smoothstep(0.82, 1.0, r.y * q.x * 1.6) * 0.25);
  col += glow * pow(smoothstep(0.6, 1.0, f), 3.0) * 0.6;

  // keep edges and the text area calm
  float vign = smoothstep(1.25, 0.2, length(uv - vec2(0.62, 0.45)) * 1.4);
  col = mix(abyss, col, vign * uIntensity);

  gl_FragColor = vec4(col, 1.0);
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

export function LiquidCanvas({ className = "", intensity = 1 }: { className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Reduced motion: keep the brand surface but drift much more slowly.
    const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.25 : 1;

    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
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
    const uIntensity = gl.getUniformLocation(prog, "uIntensity");

    // Render at reduced resolution: the field is soft, so this is invisible and cheap.
    const scale = 0.5;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * scale));
      canvas.height = Math.max(1, Math.floor(r.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      mouse.tx = mouse.x = canvas.width * 0.7;
      mouse.ty = mouse.y = canvas.height * 0.5;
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
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, ((now - start) / 1000) * speed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uIntensity, intensity);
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
  }, [intensity]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  );
}
