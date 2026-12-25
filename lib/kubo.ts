import * as T from 'three';
import { greet, isMobile, isReduced, stage } from './stage';

const R = Math.random;
const TAU = Math.PI * 2;
const AMBIENT = 120; // sparkles that always orbit; the rest are for bursts
const SPARKS = 180;

/** Builds Kubo inside `host` and animates him from `stage`. Returns a cleanup function. */
export function mountKubo(host: HTMLElement) {
  const still = isReduced();
  const m = still ? 0 : 1;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(isMobile() ? 1.5 : 2, devicePixelRatio || 1));
  renderer.setSize(420, 420, false);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0.2, 7.6);

  scene.add(new T.HemisphereLight(0xffffff, 0x39406a, 3));
  const light = (l: T.Light, x: number, y: number, z: number) => {
    l.position.set(x, y, z);
    scene.add(l);
  };
  light(new T.DirectionalLight(0xffffff, 4.2), 3, 4, 5);
  light(new T.DirectionalLight(0xcfe0ff, 1.5), -4, 1, 3);
  light(new T.PointLight(0x4b74ff, 9, 12, 0), -2.5, 1.5, -2);
  light(new T.PointLight(0xff8f6b, 4, 10, 0), 2.5, -0.5, -1.5);

  const std = (color: number, roughness: number, metalness: number, extra: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const flat = (color: number, extra: T.MeshBasicMaterialParameters = {}) => new T.MeshBasicMaterial({ color, toneMapped: false, ...extra });
  const white = std(0xfafbfd, 0.22, 0.04), grey = std(0xc9cfdb, 0.32, 0.25), visor = std(0x060814, 0.06, 0.75);
  const coral = std(0xff5a35, 0.45, 0.1), coralDark = std(0xc83f20, 0.5, 0.1);
  const glow = std(0x4b74ff, 0.3, 0, { emissive: 0x3a66ff, emissiveIntensity: 1 });
  const eye = flat(0x6fe3ff), shine = flat(0xffffff), blush = flat(0xff7fa8, { transparent: true, opacity: 0.55 });

  const put = (parent: T.Object3D, g: T.BufferGeometry, mat: T.Material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
    const o = new T.Mesh(g, mat);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    parent.add(o);
    return o;
  };
  const group = (parent: T.Object3D, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const ball = (r: number) => new T.SphereGeometry(r, 48, 32);
  const tube = (top: number, bottom: number, h: number, sides = 40) => new T.CylinderGeometry(top, bottom, h, sides);

  const root = group(scene), body = group(root), head = group(body, 0, 1.02);
  put(body, ball(0.46), white, 0, 0, 0, 1, 1.05, 0.9);
  put(body, tube(0.11, 0.11, 0.04, 6), glow, 0, 0.1, 0.41).rotation.x = Math.PI / 2; // hexagon chest light
  put(body, tube(0.13, 0.16, 0.12), grey, 0, 0.5);
  put(head, ball(0.72), white, 0, 0, 0, 1.12, 0.97, 1);
  put(head, ball(0.66), visor, 0, -0.04, 0.4, 0.95, 0.72, 0.6);
  const eyes = [-0.25, 0.25].map((x) => {
    const g = group(head, x, 0.03, 0.77);
    put(g, ball(0.13), eye, 0, 0, 0, 0.95, 1.25, 0.35);
    put(g, ball(0.04), shine, 0.045, 0.065, 0.05);
    put(g, ball(0.02), shine, -0.04, -0.05, 0.05);
    return g;
  });
  const smile = put(head, new T.TorusGeometry(0.085, 0.02, 10, 28, Math.PI), eye, 0, -0.15, 0.78);
  smile.rotation.z = Math.PI;
  for (const side of [-1, 1]) {
    put(head, ball(0.07), blush, side * 0.42, -0.13, 0.69, 1.35, 0.75, 0.3);
    put(head, ball(0.17), white, side * 0.8, 0, 0, 0.55, 1, 1);
    put(head, new T.TorusGeometry(0.115, 0.028, 16, 40), glow, side * 0.86).rotation.y = Math.PI / 2;
    put(body, tube(0.1, 0.09, 0.2), grey, side * 0.18, -0.5);
    put(body, ball(0.15), white, side * 0.18, -0.62, 0.05, 1, 0.6, 1.3);
  }
  const antenna = group(head, 0, 0.64);
  put(antenna, tube(0.02, 0.02, 0.26), grey, 0, 0.13);
  const tip = put(antenna, ball(0.075), glow, 0, 0.3);
  const arm = (side: number) => {
    const g = group(body, side * 0.47, 0.12);
    put(g, ball(0.11), grey);
    put(g, tube(0.09, 0.085, 0.26), white, 0, -0.17);
    put(g, ball(0.12), white, 0, -0.36);
    g.rotation.z = side * 0.25;
    return g;
  };
  const left = arm(-1), right = arm(1);
  const box = group(left, -0.1, -0.55, 0.1); // the shipping container he carries
  put(box, new T.BoxGeometry(0.52, 0.27, 0.27), coral);
  for (let i = 0; i < 7; i++) put(box, new T.BoxGeometry(0.03, 0.22, 0.29), coralDark, -0.21 + i * 0.07);
  const ring = flat(0x5fd8ff, { transparent: true, opacity: 0.24, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false });
  put(scene, new T.RingGeometry(0.3, 0.62, 64), ring, 0, -1.32).rotation.x = -Math.PI / 2;

  /* sparkles */
  const pos = new T.BufferAttribute(new Float32Array(SPARKS * 3), 3), tint = new T.BufferAttribute(new Float32Array(SPARKS * 3), 3);
  const alpha = new T.BufferAttribute(new Float32Array(SPARKS), 1), size = new T.BufferAttribute(new Float32Array(SPARKS), 1);
  const dots = new T.BufferGeometry().setAttribute('position', pos).setAttribute('tint', tint).setAttribute('alpha', alpha).setAttribute('size', size);
  const palette = [[0.37, 0.85, 1], [0.3, 0.45, 1], [1, 0.5, 0.4], [1, 1, 1], [1, 0.8, 0.4]];
  const sparks = Array.from({ length: SPARKS }, (_, i) => {
    const [r, g, b] = palette[i % 5];
    tint.setXYZ(i, r, g, b);
    return { r: 1.05 + R() * 0.7, ang: R() * TAU, y: -1.1 + R() * 2.6, sp: (0.15 + R() * 0.35) * (R() < 0.5 ? -1 : 1), ph: R() * TAU, tw: 1 + R() * 2.5, life: 0, p: [0, -5, 0], v: [0, 0, 0] };
  });
  const cloud = new T.Points(dots, new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { ratio: { value: renderer.getPixelRatio() } },
    vertexShader: 'attribute vec3 tint;attribute float alpha;attribute float size;varying vec3 c;varying float a;uniform float ratio;void main(){c=tint;a=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*ratio*(380./-mv.z);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'varying vec3 c;varying float a;void main(){float g=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*g*g,g*g*a);}',
  }));
  cloud.frustumCulled = false;
  scene.add(cloud);

  let last = performance.now(), blink = 0, nextBlink = 2, frame = 0;
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000), t = now / 1000, h = head.rotation;
    last = now;
    root.position.y = -0.5 + Math.sin(t * 1.8) * 0.07 * m;
    h.y += (stage.mx * 0.9 - h.y) * 0.08;
    h.x += (stage.my * 0.4 - h.x) * 0.08;
    h.z = Math.sin(t * 1.1) * 0.07 * m;
    body.rotation.y += (stage.mx * 0.35 - body.rotation.y) * 0.05;
    antenna.rotation.z = (Math.sin(t * 2.4) * 0.14 - h.y * 0.15) * m;

    let up = 0;
    if (stage.wave > 0 && m) {
      stage.wave -= dt;
      up = Math.max(0, Math.min(1, stage.wave * 3, (1.8 - stage.wave) * 4));
      right.rotation.z = 0.25 + up * 2.5 + Math.sin(t * 11) * 0.35 * up;
    } else right.rotation.z += (0.25 - right.rotation.z) * 0.1;
    left.rotation.x += ((stage.think && m ? -1 : 0) - left.rotation.x) * 0.1;
    left.rotation.z = -0.25 - Math.sin(t * 1.8) * 0.06 * m;

    nextBlink -= dt;
    if (nextBlink < 0 && m) { blink = 0.14; nextBlink = 2.2 + R() * 3; }
    if (blink > 0) blink -= dt;
    for (const e of eyes) e.scale.y = (blink > 0 ? 0.1 : 1) * (1 - up * 0.55);
    if (stage.talk > 0) stage.talk -= dt;
    smile.scale.y = stage.talk > 0 && m ? 0.6 + 0.7 * Math.abs(Math.sin(t * 13)) : 1;
    eye.color.setHex(stage.think ? 0xffb547 : 0x6fe3ff);
    const beat = stage.think ? Math.abs(Math.sin(t * 6)) * m : 0;
    glow.emissiveIntensity = 1 + beat * 1.4;
    tip.scale.setScalar(1 + beat * 0.5);
    ring.opacity = 0.24 + 0.1 * Math.sin(t * 3) * m;

    if (stage.burst) {
      stage.burst = false;
      if (m) for (const d of sparks.slice(AMBIENT)) {
        const th = R() * TAU, u = 2 * R() - 1, s = Math.sqrt(1 - u * u), v = 1.2 + R() * 1.8;
        Object.assign(d, { life: 1, p: [0.75, 0.55, 0.3], v: [s * Math.cos(th) * v, u * v + 0.6, s * Math.sin(th) * v * 0.6] });
      }
    }
    sparks.forEach((d, i) => {
      if (i < AMBIENT) {
        d.ang += d.sp * dt * m;
        const tw = Math.max(0, Math.sin(t * d.tw * m + d.ph));
        pos.setXYZ(i, Math.cos(d.ang) * d.r, d.y, Math.sin(d.ang) * d.r * 0.55);
        alpha.setX(i, 0.15 + 0.8 * tw ** 3);
        size.setX(i, 0.07 + 0.1 * tw * tw);
        return;
      }
      if (d.life > 0) {
        d.life -= dt * 0.9;
        for (let j = 0; j < 3; j++) { d.p[j] += d.v[j] * dt; d.v[j] *= 0.95; }
        d.v[1] -= dt * 0.9;
      }
      pos.setXYZ(i, d.p[0], d.p[1], d.p[2]);
      alpha.setX(i, Math.max(0, d.life));
      size.setX(i, 0.16 * Math.max(0, d.life) + 0.02);
    });
    pos.needsUpdate = alpha.needsUpdate = size.needsUpdate = true;
    renderer.render(scene, camera);
  };
  host.append(renderer.domElement);
  greet();
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Points) {
        o.geometry.dispose();
        (o.material as T.Material).dispose();
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
