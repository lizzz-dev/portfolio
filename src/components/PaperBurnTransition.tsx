"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Multi-octave FBM noise "burning / scorched paper edge" scroll transition
// Dissolves warm paper (#F5F0E8) along a glowing ember edge into espresso (#211712).
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_progress;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.08 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Organic horizontally stretched FBM burn contour with subtle living ember drift
    float n1 = fbm(vec2(uv.x * aspect * 1.45, uv.y * 2.1 - u_time * 0.08));
    float n2 = fbm(vec2(uv.x * aspect * 3.8 + 4.2, uv.y * 4.2 + u_time * 0.14));
    float burnNoise = n1 * 0.72 + n2 * 0.28;

    // Burn front rises organically from bottom (espresso) toward top (warm paper)
    float threshold = mix(0.28, 0.62, clamp(u_progress, 0.0, 1.0));
    float field = uv.y + (burnNoise - 0.5) * 0.52;

    vec3 paper    = vec3(0.961, 0.941, 0.910); // #F5F0E8
    vec3 espresso = vec3(0.129, 0.090, 0.071); // #211712
    vec3 charCol  = vec3(0.195, 0.115, 0.082); // scorched paper brown
    vec3 emberMid = vec3(0.745, 0.310, 0.135); // warm terracotta ember
    vec3 emberHot = vec3(0.965, 0.680, 0.340); // flickering gold spark

    // Base paper vs revealed espresso
    float paperMask = smoothstep(threshold - 0.02, threshold + 0.02, field);
    vec3 col = mix(espresso, paper, paperMask);

    // Scorched darkened margin just above the burn front
    float charMask = smoothstep(threshold + 0.11, threshold + 0.01, field) * paperMask;
    col = mix(col, charCol, charMask * 0.85);

    // Flickering warm ember edge line
    float flicker = 0.78 + 0.22 * sin(u_time * 6.5 + uv.x * 28.0 + n2 * 14.0);
    float edgeBand = exp(-pow((field - threshold) * 44.0, 2.0));
    float hotCore  = exp(-pow((field - threshold) * 110.0, 2.0));

    col = mix(col, emberMid * flicker, clamp(edgeBand * 0.92, 0.0, 1.0));
    col += emberHot * hotCore * 0.55 * flicker;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function PaperBurnTransition() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const progressLoc = gl.getUniformLocation(program, "u_progress");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const startTime = performance.now();
    let rafId = 0;

    const draw = (timeSec: number) => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height))
      );

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, timeSec);
      gl.uniform1f(progressLoc, progress);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    if (reducedMotion) {
      draw(0);
    } else {
      const loop = () => {
        if (isVisible && !document.hidden) {
          draw((performance.now() - startTime) * 0.001);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative -mb-px h-[120px] w-full overflow-hidden bg-paper sm:h-[165px] lg:h-[195px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
