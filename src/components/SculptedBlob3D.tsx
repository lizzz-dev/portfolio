"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Real-time raymarched organic 3D ceramic / molten-bronze sculpture (SDF)
// Tuned strictly to the warm editorial palette: espresso #211712, umber #6E3B2B,
// antique satin bronze, and warm ivory #F5F0E8 specular highlights.
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }

  float map(vec3 p) {
    vec3 q = p;
    q.xz *= rot(u_time * 0.22 + u_scroll * 2.4 + u_mouse.x * 0.65);
    q.yz *= rot(sin(u_time * 0.16) * 0.18 + u_mouse.y * 0.45);

    // Core organic morphing lobes
    float d1 = length(q) - 0.86;
    float d2 = length(q - vec3(
      sin(u_time * 0.65) * 0.42,
      cos(u_time * 0.52) * 0.34,
      sin(u_time * 0.48) * 0.32
    )) - 0.52;
    float d3 = length(q + vec3(
      cos(u_time * 0.58) * 0.45,
      sin(u_time * 0.44) * 0.36,
      cos(u_time * 0.41) * 0.30
    )) - 0.48;

    float d = smin(d1, d2, 0.55);
    d = smin(d, d3, 0.52);

    // Subtle organic flowing surface ripple (ceramic glaze distortion)
    float ripple = sin(q.x * 3.8 + u_time * 0.9)
                 * sin(q.y * 3.4 - u_time * 0.7)
                 * sin(q.z * 3.6 + u_time * 0.6) * 0.085;
    d += ripple;

    // Gentle breathing ridge
    d += sin(length(q.xy) * 4.5 - u_time * 1.1) * 0.018;
    return d * 0.78;
  }

  vec3 calcNormal(vec3 p) {
    const vec2 e = vec2(0.0025, 0.0);
    return normalize(vec3(
      map(p + e.xyy) - map(p - e.xyy),
      map(p + e.yxy) - map(p - e.yxy),
      map(p + e.yyx) - map(p - e.yyx)
    ));
  }

  void main() {
    vec2 uv = (v_uv * 2.0 - 1.0);
    uv.x *= u_resolution.x / max(u_resolution.y, 1.0);

    vec3 ro = vec3(0.0, 0.0, 3.05);
    vec3 rd = normalize(vec3(uv, -1.65));

    float t = 0.0;
    float hit = 0.0;
    for (int i = 0; i < 64; i++) {
      vec3 p = ro + rd * t;
      float d = map(p);
      if (d < 0.0025) {
        hit = 1.0;
        break;
      }
      if (t > 6.0) break;
      t += d;
    }

    if (hit < 0.5) {
      // Soft grounded ambient shadow underneath the floating sculpture
      float shadow = exp(-dot((uv - vec2(0.0, -0.78)) * vec2(1.2, 4.2), (uv - vec2(0.0, -0.78)) * vec2(1.2, 4.2)) * 2.4);
      gl_FragColor = vec4(0.129, 0.090, 0.071, shadow * 0.14);
      return;
    }

    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = normalize(-rd);

    // Three-point warm museum gallery lighting
    vec3 keyDir = normalize(vec3(0.65, 0.82, 0.72));
    vec3 fillDir = normalize(vec3(-0.85, -0.25, 0.45));
    vec3 rimDir = normalize(vec3(-0.2, 0.7, -0.75));

    float diffKey = max(dot(n, keyDir), 0.0);
    float diffFill = max(dot(n, fillDir), 0.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);

    vec3 halfKey = normalize(keyDir + v);
    float spec = pow(max(dot(n, halfKey), 0.0), 38.0);
    float softSpec = pow(max(dot(n, halfKey), 0.0), 8.0);

    // Rich warm sculpted material: espresso -> burnt umber -> satin bronze -> ivory glint
    vec3 espresso = vec3(0.129, 0.090, 0.071);   // #211712
    vec3 umber    = vec3(0.431, 0.231, 0.169);   // #6E3B2B
    vec3 bronze   = vec3(0.690, 0.545, 0.420);   // warm brushed bronze
    vec3 cream    = vec3(0.961, 0.941, 0.910);   // #F5F0E8

    // Iridescent warm clay shift driven by normal angle & depth
    float band = 0.5 + 0.5 * sin(n.y * 3.1 + n.x * 2.2 + u_time * 0.45);
    vec3 baseCol = mix(espresso, umber, clamp(diffKey * 0.92 + band * 0.25, 0.0, 1.0));
    baseCol = mix(baseCol, bronze, softSpec * 0.42 + diffFill * 0.22);

    vec3 color = baseCol * (0.35 + diffKey * 0.95);
    color += umber * diffFill * 0.35;
    color += mix(bronze, cream, 0.55) * fresnel * 0.72;
    color += cream * spec * 0.85;

    // Subtle filmic curve
    color = color / (color + vec3(0.28));
    color = pow(clamp(color, 0.0, 1.0), vec3(0.92));

    gl_FragColor = vec4(color, 1.0);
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

export function SculptedBlob3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "default",
    });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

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
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const scrollLoc = gl.getUniformLocation(program, "u_scroll");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      mouseTarget.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();
    let rafId = 0;

    const draw = (timeSec: number) => {
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06;
      const scrollNorm =
        window.scrollY /
        Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, timeSec);
      gl.uniform2f(mouseLoc, mouseCurrent.x, mouseCurrent.y);
      gl.uniform1f(scrollLoc, scrollNorm);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    if (reducedMotion) {
      draw(1.2);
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
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="mx-auto aspect-square w-full max-w-[320px] rounded-full border border-espresso/20 bg-espresso"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D organic espresso and bronze sculpture responding to cursor and scroll"
      role="img"
      className="block aspect-square w-full"
    />
  );
}
