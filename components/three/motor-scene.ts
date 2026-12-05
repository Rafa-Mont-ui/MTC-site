import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotorState } from "./motor-state";

type Options = {
  reducedMotion: boolean;
  onReady?: () => void;
};

const TAU = Math.PI * 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createMotorScene(container: HTMLElement, state: MotorState, opts: Options) {
  const isSmall = window.matchMedia("(max-width: 767px)").matches;

  // ---------------------------------------------------------------- renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);

  // Reflexos realistas para metais com um ambiente de estúdio pré-filtrado
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  room.dispose?.();
  scene.environment = envTex;
  scene.environmentIntensity = 0.6;

  const key = new THREE.DirectionalLight(0xffe2c4, 2.6);
  key.position.set(5, 7, 6);
  const rim = new THREE.DirectionalLight(0x6fd2ff, 2.0);
  rim.position.set(-6, 2.5, -5);
  const fill = new THREE.HemisphereLight(0xbfd4ff, 0x1a1410, 0.35);
  const warm = new THREE.PointLight(0xff8a3d, 5, 7, 2);
  warm.position.set(0.5, -1.6, 2.2);
  scene.add(key, rim, fill, warm);

  // ----------------------------------------------------------------- texturas
  const textures: THREE.Texture[] = [envTex];

  // Variação de rugosidade em faixas: sugere o pacote de chapas laminadas
  // sem o moiré que um bump map de alta frequência causaria.
  const lamCanvas = document.createElement("canvas");
  lamCanvas.width = 4;
  lamCanvas.height = 128;
  const lctx = lamCanvas.getContext("2d")!;
  for (let y = 0; y < 128; y += 8) {
    lctx.fillStyle = "#ffffff";
    lctx.fillRect(0, y, 4, 6);
    lctx.fillStyle = "#7a7a7a";
    lctx.fillRect(0, y + 6, 4, 2);
  }
  const lamTex = new THREE.CanvasTexture(lamCanvas);
  lamTex.wrapS = lamTex.wrapT = THREE.RepeatWrapping;
  lamTex.repeat.set(1, 1.6);
  lamTex.anisotropy = 8;
  textures.push(lamTex);

  // Sombra de contato suave
  const shCanvas = document.createElement("canvas");
  shCanvas.width = shCanvas.height = 256;
  const sctx = shCanvas.getContext("2d")!;
  const grad = sctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(0,0,0,0.85)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.35)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(shCanvas);
  textures.push(shadowTex);

  // --------------------------------------------------------------- materiais
  // Cada grupo tem os próprios materiais para poder ser destacado sozinho:
  // a parte em foco ganha brilho (forte só no cobre) e as demais escurecem.
  type Tracked = { m: THREE.MeshStandardMaterial; base: THREE.Color; glow: number };
  const groupMats: Tracked[][] = [[], [], [], []];
  const glowColor = new THREE.Color(0xff7a2e);

  function track<T extends THREE.MeshStandardMaterial>(group: number, m: T, glow = 0.04): T {
    m.emissive = glowColor.clone();
    m.emissiveIntensity = 0;
    groupMats[group].push({ m, base: m.color.clone(), glow });
    return m;
  }

  const paint = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0x2a333e, metalness: 0.55, roughness: 0.42, side: THREE.DoubleSide }));
  const steelLam = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0x5c646e, metalness: 0.9, roughness: 0.42, roughnessMap: lamTex }));
  const steel = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0x5c646e, metalness: 0.9, roughness: 0.3 }));
  const polished = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0xd4d9df, metalness: 1, roughness: 0.16 }));
  const alu = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0xb9c0c8, metalness: 0.95, roughness: 0.28 }));
  const copper = (g: number) =>
    track(
      g,
      new THREE.MeshPhysicalMaterial({
        color: 0xc0692c,
        metalness: 1,
        roughness: 0.3,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
      }),
      0.55,
    );
  const polymer = (g: number) =>
    track(g, new THREE.MeshStandardMaterial({ color: 0x191d23, metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide }));
  const chrome = (g: number) =>
    track(
      g,
      new THREE.MeshStandardMaterial({ color: 0xe6e9ed, metalness: 1, roughness: 0.1, side: THREE.DoubleSide }),
      0.1,
    );

  // Helpers de geometria (eixo do motor = X)
  const alongX = <G extends THREE.BufferGeometry>(g: G) => {
    g.rotateZ(Math.PI / 2);
    return g;
  };
  /** Matriz para algo cujo "Y local" aponta radialmente no ângulo θ (plano YZ). */
  const radialMatrix = (theta: number, r: number, x = 0, extra?: THREE.Quaternion) => {
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), theta);
    if (extra) q.multiply(extra);
    return new THREE.Matrix4().compose(
      new THREE.Vector3(x, Math.cos(theta) * r, Math.sin(theta) * r),
      q,
      new THREE.Vector3(1, 1, 1),
    );
  };

  // ------------------------------------------------------------------ modelo
  const motor = new THREE.Group();
  scene.add(motor);

  // ===== 0 · Carcaça (com aletas, pés, caixa de ligação)
  const housing = new THREE.Group();
  {
    const mPaint = paint(0);
    const shell = new THREE.Mesh(alongX(new THREE.CylinderGeometry(1, 1, 2.2, 72, 1, true)), mPaint);
    housing.add(shell);

    const finAngles: number[] = [];
    const finCount = 34;
    for (let i = 0; i < finCount; i++) {
      const th = (i / finCount) * TAU;
      const dTop = Math.min(th, TAU - th);
      const dBottom = Math.abs(th - Math.PI);
      if (dTop < 0.32 || dBottom < 0.55) continue;
      finAngles.push(th);
    }
    const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(2.05, 0.16, 0.035), mPaint, finAngles.length);
    finAngles.forEach((th, i) => fins.setMatrixAt(i, radialMatrix(th, 1.075)));
    housing.add(fins);

    for (const sx of [-0.62, 0.62]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 1.55), mPaint);
      foot.position.set(sx, -1.13, 0);
      const web = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.9), mPaint);
      web.position.set(sx, -1.0, 0);
      housing.add(foot, web);
    }

    const tbox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.58), mPaint);
    tbox.position.set(0.15, 1.12, 0);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.64), mPaint);
    lid.position.set(0.15, 1.3, 0);
    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 20), polymer(0));
    gland.rotation.x = Math.PI / 2;
    gland.position.set(0.15, 1.1, 0.36);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.012), alu(0));
    plate.position.set(0.15, 1.12, 0.296);
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.026, 10, 24), mPaint);
    eye.position.set(-0.5, 1.1, 0);
    housing.add(tbox, lid, gland, plate, eye);
  }
  motor.add(housing);

  // ===== 0 · Tampas (dianteira e traseira) + tampa defletora
  const shieldProfile = [
    new THREE.Vector2(0.13, 0.3),
    new THREE.Vector2(0.245, 0.3),
    new THREE.Vector2(0.27, 0.2),
    new THREE.Vector2(0.43, 0.14),
    new THREE.Vector2(0.86, 0.07),
    new THREE.Vector2(1.02, 0.03),
    new THREE.Vector2(1.035, -0.05),
    new THREE.Vector2(0.97, -0.05),
  ];
  const makeShield = (dir: 1 | -1) => {
    const g = new THREE.Group();
    const geo = new THREE.LatheGeometry(shieldProfile, 64);
    geo.rotateZ(dir === 1 ? -Math.PI / 2 : Math.PI / 2);
    const mat = paint(0);
    g.add(new THREE.Mesh(geo, mat));
    const bolts = new THREE.InstancedMesh(alongX(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12)), steel(0), 4);
    for (let i = 0; i < 4; i++) {
      const th = Math.PI / 4 + (i * Math.PI) / 2;
      bolts.setMatrixAt(
        i,
        new THREE.Matrix4().makeTranslation(dir * 0.06, Math.cos(th) * 0.93, Math.sin(th) * 0.93),
      );
    }
    g.add(bolts);
    g.position.x = dir * 1.1;
    return g;
  };
  const shieldFront = makeShield(1);
  const shieldRear = makeShield(-1);
  motor.add(shieldFront, shieldRear);

  const fanCover = new THREE.Group();
  {
    const mat = paint(0);
    const sleeve = new THREE.Mesh(alongX(new THREE.CylinderGeometry(1.01, 1.01, 0.54, 64, 1, true)), mat);
    fanCover.add(sleeve);
    const grille = new THREE.Mesh(new THREE.CircleGeometry(1.0, 48), polymer(0));
    grille.rotation.y = -Math.PI / 2;
    grille.position.x = -0.27;
    fanCover.add(grille);
    for (const r of [0.28, 0.48, 0.68, 0.88]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 8, 64), mat);
      ring.rotation.y = Math.PI / 2;
      ring.position.x = -0.285;
      fanCover.add(ring);
    }
    const spokes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 1.9, 0.05), mat, 3);
    for (let i = 0; i < 3; i++) {
      spokes.setMatrixAt(
        i,
        new THREE.Matrix4().compose(
          new THREE.Vector3(-0.285, 0, 0),
          new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (i * Math.PI) / 3),
          new THREE.Vector3(1, 1, 1),
        ),
      );
    }
    fanCover.add(spokes);
    fanCover.position.x = -1.45;
  }
  motor.add(fanCover);

  // ===== 1 · Estator: pacote de chapas com 24 ranhuras + bobinas de cobre
  const stator = new THREE.Group();
  {
    const N = 24;
    const step = TAU / N;
    const rb = 0.54; // diâmetro interno (entreferro)
    const so = 0.042; // meia abertura da ranhura
    const sb = 0.07; // meia largura do corpo da ranhura
    const polar = (r: number, a: number) => new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);

    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.94, 0, TAU, false);
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i < N; i++) {
      const c = i * step;
      pts.push(
        polar(rb, c - so),
        polar(0.575, c - so),
        polar(0.6, c - sb),
        polar(0.74, c - sb * 0.85),
        polar(0.76, c),
        polar(0.74, c + sb * 0.85),
        polar(0.6, c + sb),
        polar(0.575, c + so),
        polar(rb, c + so),
      );
      for (let k = 1; k <= 3; k++) pts.push(polar(rb, c + so + ((step - 2 * so) * k) / 4));
    }
    const hole = new THREE.Path();
    hole.setFromPoints(pts);
    shape.holes.push(hole);

    const coreGeo = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: false, curveSegments: 64 });
    coreGeo.translate(0, 0, -0.85);
    coreGeo.rotateY(Math.PI / 2);
    // grupo 0 = faces frontais, grupo 1 = paredes (onde aparecem as chapas)
    const core = new THREE.Mesh(coreGeo, [steel(1), steelLam(1)]);
    stator.add(core);

    const mCopper = copper(1);
    // Condutores dentro das ranhuras (θ do mundo = ângulo da forma − 90°)
    const slotCopper = new THREE.InstancedMesh(new THREE.BoxGeometry(1.72, 0.13, 0.075), mCopper, N);
    for (let i = 0; i < N; i++) slotCopper.setMatrixAt(i, radialMatrix(i * step - Math.PI / 2, 0.665));
    stator.add(slotCopper);

    // Cabeças de bobina: um arco de cobre que sai de uma ranhura e entra
    // cinco ranhuras depois, repetido em volta do estator.
    const pitch = 5 * step;
    const coilEnd = (side: 1 | -1) => {
      const cp: THREE.Vector3[] = [];
      for (let s = 0; s <= 10; s++) {
        const t = s / 10;
        const th = -Math.PI / 2 + t * pitch;
        const bulge = Math.sin(Math.PI * t);
        const r = 0.665 + bulge * 0.07;
        cp.push(new THREE.Vector3(side * (0.83 + bulge * 0.22), Math.cos(th) * r, Math.sin(th) * r));
      }
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 28, 0.042, 7, false);
      const inst = new THREE.InstancedMesh(geo, mCopper, N);
      for (let i = 0; i < N; i++) {
        inst.setMatrixAt(i, new THREE.Matrix4().makeRotationX(i * step));
      }
      return inst;
    };
    stator.add(coilEnd(1), coilEnd(-1));
    for (const side of [1, -1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.07, 12, 96), mCopper);
      ring.rotation.y = Math.PI / 2;
      ring.position.x = side * 0.92;
      stator.add(ring);
    }
  }
  motor.add(stator);

  // ===== 2 · Rotor gaiola de esquilo + eixo
  const rotorRig = new THREE.Group();
  const rotorSpin = new THREE.Group();
  rotorRig.add(rotorSpin);
  {
    const core = new THREE.Mesh(alongX(new THREE.CylinderGeometry(0.52, 0.52, 1.66, 64, 1)), steelLam(2));
    rotorSpin.add(core);

    const barCount = 30;
    const skew = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.14);
    const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(1.66, 0.014, 0.045), alu(2), barCount);
    for (let i = 0; i < barCount; i++) bars.setMatrixAt(i, radialMatrix((i / barCount) * TAU, 0.521, 0, skew));
    rotorSpin.add(bars);

    const mAlu = alu(2);
    for (const side of [1, -1]) {
      const ring = new THREE.Mesh(alongX(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 48)), mAlu);
      ring.position.x = side * 0.875;
      rotorSpin.add(ring);
    }
    const shaft = new THREE.Mesh(alongX(new THREE.CylinderGeometry(0.105, 0.105, 3.5, 32)), polished(2));
    shaft.position.x = 0.25;
    const keyBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.06), steel(2));
    keyBar.position.set(1.72, 0.105, 0);
    rotorSpin.add(shaft, keyBar);
  }
  motor.add(rotorRig);

  // ===== 3 · Rolamentos + ventoinha
  const makeBearing = () => {
    const g = new THREE.Group();
    const mat = chrome(3);
    const ring = (r1: number, r2: number, w: number) => {
      const geo = new THREE.LatheGeometry(
        [
          new THREE.Vector2(r1, -w / 2),
          new THREE.Vector2(r2, -w / 2),
          new THREE.Vector2(r2, w / 2),
          new THREE.Vector2(r1, w / 2),
          new THREE.Vector2(r1, -w / 2),
        ],
        48,
      );
      geo.rotateZ(-Math.PI / 2);
      return new THREE.Mesh(geo, mat);
    };
    g.add(ring(0.2, 0.245, 0.12), ring(0.105, 0.145, 0.12));
    const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.031, 14, 10), mat, 10);
    for (let i = 0; i < 10; i++) {
      const th = (i / 10) * TAU;
      balls.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, Math.cos(th) * 0.172, Math.sin(th) * 0.172));
    }
    g.add(balls);
    return g;
  };
  const bearingFront = makeBearing();
  const bearingRear = makeBearing();
  motor.add(bearingFront, bearingRear);

  const fanRig = new THREE.Group();
  const fanSpin = new THREE.Group();
  fanRig.add(fanSpin);
  {
    const mat = polymer(3);
    fanSpin.add(new THREE.Mesh(alongX(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24)), mat));
    const blades = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.62, 0.2), mat, 9);
    const pitchQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.35);
    for (let i = 0; i < 9; i++) blades.setMatrixAt(i, radialMatrix((i / 9) * TAU, 0.53, 0, pitchQ));
    fanSpin.add(blades);
  }
  fanRig.position.x = -1.48;
  motor.add(fanRig);

  // Marca todas as matrizes de instância como atualizadas
  motor.traverse((o) => {
    if ((o as THREE.InstancedMesh).isInstancedMesh) {
      const im = o as THREE.InstancedMesh;
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
    }
  });

  // ------------------------------------------------------- chão e "campo"
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 4.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.7 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.2;
  scene.add(ground);

  const stageRing = new THREE.Mesh(
    new THREE.RingGeometry(2.6, 2.615, 128),
    new THREE.MeshBasicMaterial({ color: 0x5fd3f0, transparent: true, opacity: 0.18, side: THREE.DoubleSide }),
  );
  stageRing.rotation.x = -Math.PI / 2;
  stageRing.position.y = -1.19;
  scene.add(stageRing);

  // Campo magnético girante: partículas cujo brilho forma 4 polos que giram
  // em volta do motor — o princípio de funcionamento do motor de indução.
  const fieldCount = isSmall ? 650 : 1100;
  const fPos = new Float32Array(fieldCount * 3);
  const fSeed = new Float32Array(fieldCount);
  for (let i = 0; i < fieldCount; i++) {
    fPos[i * 3] = (Math.random() * 2 - 1) * 1.45; // x
    fPos[i * 3 + 1] = Math.random() * TAU; // θ
    fPos[i * 3 + 2] = 1.35 + Math.pow(Math.random(), 1.6) * 0.95; // raio
    fSeed[i] = Math.random();
  }
  const fieldGeo = new THREE.BufferGeometry();
  fieldGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
  fieldGeo.setAttribute("aSeed", new THREE.BufferAttribute(fSeed, 1));
  const fieldMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uSize: { value: isSmall ? 34 : 42 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uColor: { value: new THREE.Color(0x5fd3f0) },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uSize;
      uniform float uPixelRatio;
      attribute float aSeed;
      varying float vIntensity;
      void main() {
        float th = position.y + uTime * (0.18 + aSeed * 0.12);
        float r = position.z;
        vec3 p = vec3(position.x, cos(th) * r, sin(th) * r);
        float poles = 0.5 + 0.5 * cos(4.0 * th - uTime * 1.4);
        vIntensity = pow(poles, 3.0) * (0.25 + 0.75 * aSeed);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPixelRatio * (0.45 + aSeed * 0.8) / -mv.z;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vIntensity;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor, a * vIntensity * uOpacity);
      }
    `,
  });
  const field = new THREE.Points(fieldGeo, fieldMat);
  field.frustumCulled = false;
  motor.add(field);

  // ------------------------------------------------------------- animação
  const cur = { ...state };
  const pointer = { x: 0, y: 0 };
  const pointerS = { x: 0, y: 0 };
  let time = 0;
  let readyFired = false;
  const timer = new THREE.Timer();

  const camDirAssembled = new THREE.Vector3(4.45, 2.25, 6.6).normalize();
  const camDirExploded = new THREE.Vector3(1.5, 1.45, 6.8).normalize();
  const targetAssembled = new THREE.Vector3(0.15, -0.05, 0);
  const targetExploded = new THREE.Vector3(-0.3, 0.55, 0);
  // Centro e "zoom" de cada parte em destaque (posições desmontadas)
  const focusCenters = [
    new THREE.Vector3(-0.3, 0.9, 0),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(1.15, -1.6, 0),
    new THREE.Vector3(-0.2, -0.6, 0),
  ];
  const focusZoom = [0.95, 0.62, 0.66, 0.95];
  const tmpDir = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();
  const tmpFocus = new THREE.Vector3();
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

  let width = 1;
  let height = 1;
  const resize = () => {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();

  function frame(timestamp: number) {
    timer.update(timestamp);
    const dt = Math.min(timer.getDelta(), 0.05);
    if (!opts.reducedMotion) time += dt;

    // Amortece os valores do estado (o scroll com scrub já é suave, isso
    // elimina qualquer degrau residual)
    const k = 1 - Math.exp(-dt * 7);
    (Object.keys(cur) as (keyof MotorState)[]).forEach((key) => {
      cur[key] += (state[key] - cur[key]) * k;
    });
    const kp = 1 - Math.exp(-dt * 3);
    pointerS.x += (pointer.x - pointerS.x) * kp;
    pointerS.y += (pointer.y - pointerS.y) * kp;

    const e = clamp01(cur.explode);
    const es = ease(e);

    // --- desmontagem coreografada
    const sHousing = ease(seg(e, 0.0, 0.3));
    const sShields = ease(seg(e, 0.05, 0.36));
    const sRotor = ease(seg(e, 0.5, 0.76));
    const sBearings = ease(seg(e, 0.78, 1));

    housing.position.y = sHousing * 2.3;
    fanCover.position.x = -1.45 - sHousing * 2.4;
    shieldFront.position.x = 1.1 + sShields * 2.0;
    shieldRear.position.x = -1.1 - ease(seg(e, 0.08, 0.38)) * 1.55;
    fanRig.position.x = -1.48 - ease(seg(e, 0.12, 0.42)) * 1.85;

    rotorRig.position.set(sRotor * 0.9, -sRotor * 1.6, 0);
    bearingFront.position.set(1.2 + sRotor * 0.9 + sBearings * 0.8, -sRotor * 1.6, 0);
    bearingRear.position.set(-1.2 + sRotor * 0.9 - sBearings * 0.55, -sRotor * 1.6, 0);

    ground.position.y = -1.2 - sRotor * 1.0;
    stageRing.position.y = ground.position.y + 0.01;
    (stageRing.material as THREE.MeshBasicMaterial).opacity = 0.18 * (1 - es * 0.6);

    // --- rotação do eixo e da ventoinha
    const spinSpeed = 9 * cur.run;
    if (!opts.reducedMotion) {
      rotorSpin.rotation.x += dt * spinSpeed;
      fanSpin.rotation.x += dt * spinSpeed;
    }

    // --- giro "vitrine" + parallax do ponteiro
    motor.rotation.y = Math.sin(time * 0.35) * 0.45 * cur.spin + pointerS.x * 0.22 - es * 0.12;
    motor.rotation.x = pointerS.y * 0.07;

    // --- destaque da parte em foco (as outras escurecem)
    let focusSum = 0;
    tmpFocus.set(0, 0, 0);
    let zoom = 1;
    const hs = [0, 1, 2, 3].map((g) => clamp01(1 - Math.abs(cur.focus - g) * 1.4));
    const anyFocus = Math.max(...hs);
    const pulse = 1 + Math.sin(time * 3) * 0.15;
    for (let g = 0; g < 4; g++) {
      const h = hs[g];
      const dim = clamp01(anyFocus - h);
      for (const t of groupMats[g]) {
        t.m.emissiveIntensity = h * t.glow * pulse;
        t.m.color.copy(t.base).multiplyScalar(1 - 0.55 * dim);
      }
      if (h > 0) {
        tmpFocus.addScaledVector(focusCenters[g], h);
        focusSum += h;
        zoom += (focusZoom[g] - 1) * h;
      }
    }

    // --- campo girante
    fieldMat.uniforms.uTime.value = time;
    fieldMat.uniforms.uOpacity.value = cur.field * (1 - seg(e, 0, 0.22));

    // --- câmera: enquadra o conjunto inteiro em qualquer proporção de tela
    tmpDir.copy(camDirAssembled).lerp(camDirExploded, es).normalize();
    tmpTarget.copy(targetAssembled).lerp(targetExploded, es);
    if (focusSum > 0) {
      tmpFocus.divideScalar(focusSum);
      tmpTarget.lerp(tmpFocus, Math.min(1, focusSum) * 0.85);
    }
    const needW = lerp(5.2, 9.8, es);
    const needH = lerp(3.3, 6.4, es);
    const availW = 1 - Math.abs(cur.shiftX) * 1.25;
    const availH = 1 - Math.abs(cur.shiftY) * 1.5;
    const dist =
      Math.max(needW / (2 * tanHalf * camera.aspect * availW), needH / (2 * tanHalf * availH)) * zoom * cur.zoom;
    camera.position.copy(tmpTarget).addScaledVector(tmpDir, dist);
    camera.lookAt(tmpTarget);
    camera.setViewOffset(width, height, -cur.shiftX * width, cur.shiftY * height, width, height);

    renderer.render(scene, camera);

    if (!readyFired) {
      readyFired = true;
      opts.onReady?.();
    }
  }

  // ----------------------------------------------- ciclo de vida / eventos
  let inView = true;
  let pageVisible = !document.hidden;
  const updateLoop = () => {
    if (inView && pageVisible) {
      timer.reset();
      renderer.setAnimationLoop(frame);
    } else {
      renderer.setAnimationLoop(null);
    }
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      updateLoop();
    },
    { rootMargin: "100px" },
  );
  io.observe(container);
  const onVisibility = () => {
    pageVisible = !document.hidden;
    updateLoop();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const onPointer = (ev: PointerEvent) => {
    pointer.x = (ev.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (ev.clientY / window.innerHeight) * 2 - 1;
  };
  if (finePointer && !opts.reducedMotion) window.addEventListener("pointermove", onPointer, { passive: true });

  updateLoop();

  return {
    dispose() {
      renderer.setAnimationLoop(null);
      timer.dispose();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      textures.forEach((t) => t.dispose());
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
