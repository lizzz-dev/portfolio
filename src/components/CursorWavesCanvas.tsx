"use client";

import { useEffect, useRef } from "react";

const MAX_RIPPLES = 8;

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_ripples[${MAX_RIPPLES}]; // xy = uv coords, z = start time
  uniform float u_strengths[${MAX_RIPPLES}];

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 p = v_uv * aspect;

    float waveSum = 0.0;
    float gradSum = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      float age = u_time - u_ripples[i].z;
      float strength = u_strengths[i];
      if (strength > 0.001 && age >= 0.0 && age < 2.8) {
        vec2 center = u_ripples[i].xy * aspect;
        float dist = distance(p, center);
        float radius = age * 0.34;
        float ring = dist - radius;

        // Smooth Gaussian ring envelope carrying a damped harmonic wave
        float envelope = exp(-ring * ring * 68.0) * exp(-age * 1.45) * strength;
        float oscillation = sin(ring * 52.0);
        float crest = cos(ring * 52.0);

        waveSum += oscillation * envelope;
        gradSum += max(0.0, crest) * envelope;
      }
    }

    // Subtle warm ink trough + terracotta/espresso crest highlight
    vec3 inkColor = vec3(0.129, 0.090, 0.071);      // #211712
    vec3 umberColor = vec3(0.431, 0.231, 0.169);    // #6E3B2B

    float trough = max(0.0, -waveSum);
    float highlight = max(0.0, waveSum) + gradSum * 0.35;

    vec3 color = mix(inkColor, umberColor, clamp(highlight * 1.4, 0.0, 1.0));
    float alpha = clamp((trough * 0.11 + highlight * 0.13), 0.0, 0.22);

    gl_FragColor = vec4(color, alpha);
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

/**
 * Lightweight GPU-accelerated cursor ripple wave overlay using a pure GLSL
 * fragment shader. Emits warm espresso/umber ripples on pointer movement and
 * expanding rings on click/tap. Disabled automatically for reduced motion.
 */
export function CursorWavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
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
    const ripplesLoc = gl.getUniformLocation(program, "u_ripples[0]");
    const strengthsLoc = gl.getUniformLocation(program, "u_strengths[0]");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const rippleData = new Float32Array(MAX_RIPPLES * 3);
    const strengthData = new Float32Array(MAX_RIPPLES);
    let nextIdx = 0;
    let lastSpawnTime = -1;
    let lastX = -1;
    let lastY = -1;
    const startTime = performance.now();

    const spawnRipple = (clientX: number, clientY: number, strength: number) => {
      const now = (performance.now() - startTime) * 0.001;
      const u = clientX / Math.max(window.innerWidth, 1);
      const v = 1.0 - clientY / Math.max(window.innerHeight, 1);
      const base = nextIdx * 3;
      rippleData[base] = u;
      rippleData[base + 1] = v;
      rippleData[base + 2] = now;
      strengthData[nextIdx] = strength;
      nextIdx = (nextIdx + 1) % MAX_RIPPLES;
      lastSpawnTime = now;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(window.innerWidth * dpr);
      const h = Math.round(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = (performance.now() - startTime) * 0.001;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (lastX < 0 || (dist > 34 && now - lastSpawnTime > 0.09)) {
        const velStrength = Math.min(0.85, 0.32 + dist / 140);
        spawnRipple(e.clientX, e.clientY, velStrength);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, 1.05);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let rafId = 0;
    const render = () => {
      const now = (performance.now() - startTime) * 0.001;
      if (!document.hidden) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, now);
        gl.uniform3fv(ripplesLoc, rippleData);
        gl.uniform1fv(strengthsLoc, strengthData);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25] h-full w-full"
    />
  );
}
