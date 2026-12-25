'use client';

import { useEffect, useRef } from 'react';
import { sections, type Shape } from '@/lib/content';
import { isMobile, isReduced, stage } from '@/lib/stage';

type Point = [number, number, number];
const TAU = Math.PI * 2;
const R = Math.random;
const sign = () => (R() < 0.5 ? -1 : 1);
const puffs = [[-0.72, 0.12, 0, 0.42], [-0.2, -0.22, 0, 0.6], [0.42, -0.08, 0, 0.5], [0.85, 0.2, 0, 0.34], [0.1, 0.15, 0.25, 0.45]];

/* Each shape maps a particle index (of n) to a point. Negative y is up. */
const shapes: Record<Shape, (i: number, n: number) => Point> = {
  chaos: () => [(R() - 0.5) * 3, (R() - 0.5) * 2.4, (R() - 0.5) * 3],
  /* six shipping containers, three high and two deep */
  stack: (i) => {
    const b = i % 6, w = 0.98, h = 0.27, d = 0.31, k = R();
    let p: Point;
    if (k < 0.42) p = [(R() * 2 - 1) * w, sign() * h, sign() * d];
    else if (k < 0.88) p = [-w + (Math.floor(R() * 11) * w) / 5, (R() * 2 - 1) * h, sign() * d];
    else p = [sign() * w, sign() * h, (R() * 2 - 1) * d];
    return [p[0] + (b % 3 === 1 ? 0.12 : 0), p[1] + ((b % 3) - 1) * 0.62, p[2] + (b < 3 ? -0.36 : 0.36)];
  },
  /* the DevOps infinity loop */
  loop: (i, n) => {
    const t = (i / n) * TAU, q = 1 + Math.sin(t) ** 2, a = R() * TAU, r = 0.13 * Math.sqrt(R());
    return [(1.4 * Math.cos(t)) / q + Math.cos(a) * r, (1.5 * Math.sin(t) * Math.cos(t)) / q + Math.sin(a) * r, Math.sin(t) * 0.25 + (R() - 0.5) * 0.12];
  },
  cloud: () => {
    for (let tries = 0; tries < 60; tries++) {
      const c = puffs[Math.floor(R() * 5)], u = R() * 2 - 1, a = R() * TAU, s = Math.sqrt(1 - u * u);
      const p: Point = [c[0] + c[3] * s * Math.cos(a), Math.min(0.46, c[1] + c[3] * u), c[2] + c[3] * s * Math.sin(a)];
      if (!puffs.some((o) => o !== c && Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) < o[3] * 0.97)) return p;
    }
    return [0, 0.46, 0];
  },
  helix: (i, n) => {
    const t = i / n, a = t * Math.PI * 8 + (i % 2) * Math.PI;
    return [Math.cos(a) * 0.6, t * 2.6 - 1.3, Math.sin(a) * 0.6];
  },
  /* seven-spoke helm wheel */
  wheel: (i) => {
    const k = i % 20, z = (R() - 0.5) * 0.14;
    if (k < 11) {
      const a = R() * TAU, r = k < 9 ? 0.82 + (R() - 0.5) * 0.16 : 0.2 * Math.sqrt(R());
      return [Math.cos(a) * r, Math.sin(a) * r, z];
    }
    const a = ((i % 7) / 7) * TAU - Math.PI / 2, r = 0.2 + R() * 0.98, o = (R() - 0.5) * (r > 0.95 ? 0.13 : 0.06);
    return [Math.cos(a) * r - Math.sin(a) * o, Math.sin(a) * r + Math.cos(a) * o, z];
  },
  planet: (i, n) => {
    const ball = n * 0.55, t = i * 2.399963;
    if (i < ball) {
      const y = 1 - (2 * (i + 0.5)) / ball, r = Math.sqrt(1 - y * y);
      return [Math.cos(t) * r * 0.62, y * 0.62, Math.sin(t) * r * 0.62];
    }
    const r = 0.95 + R() * 0.5;
    return [Math.cos(t) * r, (R() - 0.5) * 0.04, Math.sin(t) * r];
  },
};

/* r, g, b, lift (share of height), centre (share of width), strength */
const look: Record<Shape, number[]> = {
  chaos: [255, 106, 69, 0, 0.75, 1],
  stack: [95, 216, 255, 0, 0.75, 1],
  loop: [95, 216, 255, -0.17, 0.75, 1],
  cloud: [140, 170, 255, 0, 0.75, 1],
  helix: [95, 216, 255, 0, 0.75, 1],
  wheel: [95, 140, 255, 0, 0.75, 1],
  planet: [255, 106, 69, 0, 0.5, 0.45],
};
const order = sections.flatMap((s) => (s.shape ? [s.shape] : []));
const tints = ['95,216,255', '75,116,255', '255,127,168', '255,255,255'];
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Drifting dust, cursor sparks, and the particle shape that morphs between chapters. */
export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, cx = canvas.getContext('2d')!;
    const reduce = isReduced(), N = isMobile() ? 900 : 1500;
    const targets = Object.fromEntries(order.map((k) => [k, Array.from({ length: N }, (_, i) => shapes[k](i, N))])) as Record<Shape, Point[]>;
    const pts = targets.chaos.map((p) => [...p] as Point);
    const dust = Array.from({ length: 70 }, (_, i) => ({ x: R(), y: R(), v: 0.012 + R() * 0.036, r: 0.6 + R() * 1.4, tw: 0.5 + R() * 2, ph: R() * TAU, c: tints[i % 4] }));
    const sparks: { x: number; y: number; vx: number; vy: number; r: number; life: number; c: string }[] = [];
    let W = 0, H = 0, ax = 0, ay = 0, time = 0, last = performance.now(), frame = 0;

    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * d;
      canvas.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
    };
    const sizer = new ResizeObserver(size);
    sizer.observe(canvas);

    const spark = (e: PointerEvent) => {
      if (reduce || e.pointerType !== 'mouse' || sparks.length > 120) return;
      for (let k = 0; k < 2; k++)
        sparks.push({ x: e.clientX + (R() - 0.5) * 8, y: e.clientY + (R() - 0.5) * 8, vx: (R() - 0.5) * 72, vy: (R() - 0.5) * 72 - 24, r: 1.5 + R() * 2.5, life: 1, c: tints[Math.floor(R() * 4)] });
    };
    addEventListener('pointermove', spark);

    const dot = (x: number, y: number, r: number) => {
      cx.beginPath();
      cx.arc(x, y, r, 0, TAU);
      cx.fill();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(0.25, Math.max(0, now - last) / 1000);
      last = now;
      if (!W) return;
      cx.clearRect(0, 0, W, H);
      cx.globalCompositeOperation = 'lighter';
      for (const d of dust) {
        if (!reduce) {
          d.y -= d.v * dt;
          if (d.y < -0.02) { d.y = 1.02; d.x = R(); }
        }
        cx.fillStyle = `rgba(${d.c},${0.19 + 0.36 * Math.max(0, Math.sin((reduce ? 0 : now / 1000) * d.tw + d.ph))})`;
        dot(d.x * W, d.y * H, d.r);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= dt * 1.3;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 72 * dt;
        cx.fillStyle = `rgba(${p.c},${p.life * 0.8})`;
        dot(p.x, p.y, p.r * p.life);
      }
      cx.globalCompositeOperation = 'source-over';
      if (stage.alpha < 0.01) return;

      if (!reduce) time += dt * 0.36;
      ax += (stage.my * 0.6 - ax) * 0.05;
      ay += (stage.mx * 0.9 - ay) * 0.05;
      const k = Math.min(order.length - 1, stage.prog), i0 = Math.floor(k), i1 = Math.min(order.length - 1, i0 + 1);
      const f = ease(clamp((k - i0 - 0.2) / 0.6));
      const A = targets[order[i0]], B = targets[order[i1]], to = look[order[i1]];
      const c = look[order[i0]].map((v, j) => v + (to[j] - v) * f), rgb = c.slice(0, 3).map(Math.round);
      const phone = W <= 820, scale = Math.min(W, H) * (phone ? 0.36 : 0.3);
      const ox = phone ? W / 2 : W * c[4], oy = H * (0.5 + (phone ? 0 : c[3])), strength = stage.alpha * (phone ? 0.24 : c[5]);
      const ry = Math.sin(time) * 0.6 + ay, rx = ax + 0.28;
      const cy = Math.cos(ry), sy = Math.sin(ry), cr = Math.cos(rx), sr = Math.sin(rx), pull = reduce ? 1 : 1 - Math.exp(-dt * 4.5);
      for (let i = 0; i < N; i++) {
        const p = pts[i], a = A[i], b = B[i];
        for (let j = 0; j < 3; j++) p[j] += (a[j] + (b[j] - a[j]) * f - p[j]) * pull;
        const x = p[0] * cy - p[2] * sy, z = p[0] * sy + p[2] * cy, y = p[1] * cr - z * sr, depth = p[1] * sr + z * cr;
        const s = (2.6 / (2.6 + depth)) * scale, near = 1 - clamp((depth + 1.3) / 2.6), dotSize = near * 2.2 + 0.7;
        cx.fillStyle = `rgba(${rgb},${(0.2 + 0.75 * near) * strength})`;
        cx.fillRect(ox + x * s, oy + y * s, dotSize, dotSize);
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      removeEventListener('pointermove', spark);
    };
  }, []);

  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
