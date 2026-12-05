import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  createBrushedMetalTexture,
  createContactShadowTexture,
  createSoftParticleTexture,
  createStudioEnvironment,
  createTechFabricTexture,
  detectSoftwareGl,
  disposeSceneResources,
  getOptimalPixelRatio,
  scheduleSoftwareFrame,
} from './webglUtils';

interface HeroCharacterSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const _vec3 = new THREE.Vector3();
const _targetVec = new THREE.Vector3();

export function HeroCharacterScene({ scrollProgressRef }: HeroCharacterSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.036);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.72, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer, scene);
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const brushedMetalTex = createBrushedMetalTexture(maxAnisotropy);
    const techFabricTex = createTechFabricTexture(maxAnisotropy);

    // High-definition 3-point + softbox studio lighting
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x18181b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.25);
    keyLight.position.set(4.5, 6.5, 5.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -3.8;
    keyLight.shadow.camera.right = 3.8;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -3.8;
    keyLight.shadow.radius = 2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.015;
    scene.add(keyLight);

    const purpleRim = new THREE.DirectionalLight(0x8b5cf6, 2.5);
    purpleRim.position.set(-5.5, 3.2, -3.5);
    scene.add(purpleRim);

    const blueRim = new THREE.DirectionalLight(0x3b82f6, 2.0);
    blueRim.position.set(5.2, 1.8, -4.0);
    scene.add(blueRim);

    const limeBounce = new THREE.PointLight(0xa3e635, 1.65, 10, 2);
    limeBounce.position.set(-2.6, -1.0, 3.2);
    scene.add(limeBounce);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxKey = new THREE.RectAreaLight(0xffffff, 2.8, 3.5, 2.2);
      softboxKey.position.set(2.8, 3.6, 4.6);
      softboxKey.lookAt(0, 0.6, 0);
      scene.add(softboxKey);

      const softboxRim = new THREE.RectAreaLight(0x8b5cf6, 3.4, 2.8, 3.2);
      softboxRim.position.set(-4.2, 2.0, -2.5);
      softboxRim.lookAt(0, 0.6, 0);
      scene.add(softboxRim);
    }

    // Character root & articulated sub-groups
    const characterRoot = new THREE.Group();
    characterRoot.position.set(0, -0.35, 0);
    scene.add(characterRoot);

    const upperBodyGroup = new THREE.Group();
    characterRoot.add(upperBodyGroup);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.12, 0);
    upperBodyGroup.add(headGroup);

    // High-definition PBR materials with procedural micro-textures
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xd99b78,
      roughness: 0.44,
      metalness: 0.02,
      clearcoat: 0.22,
      clearcoatRoughness: 0.38,
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x16161f,
      roughness: 0.58,
      metalness: 0.14,
      bumpMap: brushedMetalTex,
      bumpScale: 0.008,
    });

    const purpleAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      roughness: 0.18,
      metalness: 0.52,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      roughnessMap: brushedMetalTex,
    });

    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x13131c,
      roughness: 0.74,
      metalness: 0.08,
      bumpMap: techFabricTex,
      bumpScale: 0.015,
      roughnessMap: techFabricTex,
    });

    const jacketTrimLimeMat = new THREE.MeshPhysicalMaterial({
      color: 0xa3e635,
      roughness: 0.22,
      metalness: 0.28,
      clearcoat: 0.65,
      emissive: 0x4d7c0f,
      emissiveIntensity: 0.4,
    });

    const blueMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.16,
      metalness: 0.86,
      clearcoat: 0.75,
      roughnessMap: brushedMetalTex,
    });

    const orangeAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      roughness: 0.22,
      metalness: 0.42,
      clearcoat: 0.8,
      roughnessMap: brushedMetalTex,
    });

    const whiteCeramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.65,
    });

    const visorGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x60a5fa,
      roughness: 0.05,
      metalness: 0.08,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.4,
      transmission: isSoftwareGl ? 0 : 0.78,
      ior: 1.52,
      clearcoat: 1.0,
    });

    const eyeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x60a5fa,
      emissiveIntensity: 1.45,
      roughness: 0.12,
    });

    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
    const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    // 1. Torso & Tech Hoodie Collar (High-segment smooth silhouette)
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 0.72, 24, 48), jacketMat);
    torso.scale.set(1.06, 1.0, 0.78);
    torso.position.set(0, 0.22, 0);
    torso.castShadow = true;
    upperBodyGroup.add(torso);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.14, 28, 64), jacketMat);
    collar.rotation.x = Math.PI / 2 + 0.14;
    collar.position.set(0, 0.74, 0.02);
    upperBodyGroup.add(collar);

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.028, 20, 48),
      purpleAccentMat
    );
    coreRing.position.set(0, 0.34, 0.5);
    upperBodyGroup.add(coreRing);

    const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), jacketTrimLimeMat);
    coreGem.position.set(0, 0.34, 0.52);
    upperBodyGroup.add(coreGem);

    const stripeGeo = new RoundedBoxGeometry(0.08, 0.42, 0.08, 4, 0.02);
    const leftStripe = new THREE.Mesh(stripeGeo, jacketTrimLimeMat);
    leftStripe.position.set(-0.58, 0.42, 0.25);
    leftStripe.rotation.z = 0.25;
    upperBodyGroup.add(leftStripe);

    const rightStripe = new THREE.Mesh(stripeGeo, orangeAccentMat);
    rightStripe.position.set(0.58, 0.42, 0.25);
    rightStripe.rotation.z = -0.25;
    upperBodyGroup.add(rightStripe);

    // 2. Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.23, 0.3, 36), skinMat);
    neck.position.set(0, 0.84, 0);
    upperBodyGroup.add(neck);

    // 3. Stylized Designer Head (High-resolution sphere)
    const headBase = new THREE.Mesh(new THREE.SphereGeometry(0.68, 64, 56), skinMat);
    headBase.scale.set(1.04, 1.0, 0.96);
    headBase.castShadow = true;
    headGroup.add(headBase);

    const earGeo = new THREE.SphereGeometry(0.14, 32, 28);
    const leftEar = new THREE.Mesh(earGeo, skinMat);
    leftEar.position.set(-0.7, -0.02, -0.02);
    leftEar.scale.set(0.55, 0.9, 0.7);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, skinMat);
    rightEar.position.set(0.7, -0.02, -0.02);
    rightEar.scale.set(0.55, 0.9, 0.7);
    headGroup.add(rightEar);

    // 4. Expressive Eyes with specular catchlights
    const leftEyeGroup = new THREE.Group();
    leftEyeGroup.position.set(-0.23, 0.06, 0.58);
    headGroup.add(leftEyeGroup);

    const rightEyeGroup = new THREE.Group();
    rightEyeGroup.position.set(0.23, 0.06, 0.58);
    headGroup.add(rightEyeGroup);

    const createEyeAssembly = (parent: THREE.Group) => {
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.115, 36, 32), whiteCeramicMat);
      sclera.scale.set(1, 1.12, 0.65);
      parent.add(sclera);

      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.068, 32, 28), eyeGlowMat);
      iris.position.set(0, 0, 0.048);
      iris.scale.set(1, 1, 0.5);
      parent.add(iris);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.036, 28, 24), pupilMat);
      pupil.position.set(0, 0, 0.072);
      pupil.scale.set(1, 1, 0.45);
      parent.add(pupil);

      const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 16), catchlightMat);
      catchlight.position.set(0.022, 0.025, 0.088);
      parent.add(catchlight);

      return { iris, pupil };
    };

    const leftEye = createEyeAssembly(leftEyeGroup);
    const rightEye = createEyeAssembly(rightEyeGroup);

    const browGeo = new THREE.CapsuleGeometry(0.025, 0.14, 12, 24);
    const leftBrow = new THREE.Mesh(browGeo, hairMat);
    leftBrow.position.set(-0.23, 0.24, 0.61);
    leftBrow.rotation.z = Math.PI / 2 - 0.1;
    headGroup.add(leftBrow);

    const rightBrow = new THREE.Mesh(browGeo, hairMat);
    rightBrow.position.set(0.23, 0.24, 0.61);
    rightBrow.rotation.z = Math.PI / 2 + 0.1;
    headGroup.add(rightBrow);

    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.14, -0.17, 0.61),
      new THREE.Vector3(0, -0.22, 0.64),
      new THREE.Vector3(0.14, -0.17, 0.61),
    ]);
    const smileMesh = new THREE.Mesh(
      new THREE.TubeGeometry(smileCurve, 32, 0.018, 16, false),
      new THREE.MeshStandardMaterial({ color: 0x3b1d14, roughness: 0.42 })
    );
    headGroup.add(smileMesh);

    // 5. Futuristic Tech Visor-Glasses Frame (RoundedBoxGeometry bevels)
    const visorGroup = new THREE.Group();
    visorGroup.position.set(0, 0.06, 0.66);
    headGroup.add(visorGroup);

    const lensGeo = new RoundedBoxGeometry(0.32, 0.19, 0.03, 4, 0.012);
    const leftLens = new THREE.Mesh(lensGeo, visorGlassMat);
    leftLens.position.set(-0.23, 0, 0);
    visorGroup.add(leftLens);

    const rightLens = new THREE.Mesh(lensGeo, visorGlassMat);
    rightLens.position.set(0.23, 0, 0);
    visorGroup.add(rightLens);

    const bridge = new THREE.Mesh(
      new RoundedBoxGeometry(0.16, 0.035, 0.04, 4, 0.01),
      blueMetalMat
    );
    bridge.position.set(0, 0.03, 0);
    visorGroup.add(bridge);

    const rimTopGeo = new RoundedBoxGeometry(0.35, 0.032, 0.045, 4, 0.01);
    const rimTopLeft = new THREE.Mesh(rimTopGeo, blueMetalMat);
    rimTopLeft.position.set(-0.23, 0.1, 0);
    visorGroup.add(rimTopLeft);

    const rimTopRight = new THREE.Mesh(rimTopGeo, blueMetalMat);
    rimTopRight.position.set(0.23, 0.1, 0);
    visorGroup.add(rimTopRight);

    // 6. Sculpted Hair Crest
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.71, 56, 40, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.rotation.x = -0.26;
    hairCap.position.set(0, 0.06, -0.02);
    headGroup.add(hairCap);

    const tuftPositions: [number, number, number, number, number][] = [
      [-0.22, 0.56, 0.42, 0.4, -0.3],
      [0.02, 0.62, 0.46, 0.35, 0.08],
      [0.25, 0.54, 0.4, 0.42, 0.32],
    ];
    tuftPositions.forEach(([x, y, z, rx, rz], idx) => {
      const tuft = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.36, 32),
        idx === 1 ? purpleAccentMat : hairMat
      );
      tuft.position.set(x, y, z);
      tuft.rotation.set(rx, 0, rz);
      headGroup.add(tuft);
    });

    // 7. Studio Over-Ear Headphones (High-segment smoothness)
    const headband = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.055, 24, 64, Math.PI),
      whiteCeramicMat
    );
    headband.position.set(0, 0.08, -0.02);
    headGroup.add(headband);

    const createEarCup = (side: -1 | 1, accentMat: THREE.Material) => {
      const cupGroup = new THREE.Group();
      cupGroup.position.set(side * 0.76, 0.02, -0.02);
      const cushion = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.12, 48),
        jacketMat
      );
      cushion.rotation.z = Math.PI / 2;
      cupGroup.add(cushion);

      const shell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.19, 0.1, 48),
        whiteCeramicMat
      );
      shell.rotation.z = Math.PI / 2;
      shell.position.x = side * 0.07;
      cupGroup.add(shell);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.022, 20, 48),
        accentMat
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.x = side * 0.125;
      cupGroup.add(ring);
      headGroup.add(cupGroup);
    };
    createEarCup(-1, jacketTrimLimeMat);
    createEarCup(1, orangeAccentMat);

    // 8. Articulated Arms & Hands
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.76, 0.45, 0.05);
    upperBodyGroup.add(leftArmGroup);

    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.5, 20, 32), jacketMat);
    leftArm.position.set(-0.1, -0.25, 0.12);
    leftArm.rotation.set(-0.4, 0, -0.32);
    leftArmGroup.add(leftArm);

    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 28), skinMat);
    leftHand.position.set(-0.22, -0.52, 0.28);
    leftArmGroup.add(leftHand);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.76, 0.45, 0.05);
    upperBodyGroup.add(rightArmGroup);

    const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.5, 20, 32), jacketMat);
    rightArm.position.set(0.14, -0.05, 0.2);
    rightArm.rotation.set(-0.95, 0, 0.42);
    rightArmGroup.add(rightArm);

    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 28), skinMat);
    rightHand.position.set(0.32, 0.18, 0.48);
    rightArmGroup.add(rightHand);

    const holoCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.19, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xa855f7,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.85,
        roughness: 0.08,
        metalness: 0.25,
        clearcoat: 1,
      })
    );
    holoCrystal.position.set(0.35, 0.52, 0.52);
    rightArmGroup.add(holoCrystal);

    // 9. Ground Contact Shadow Plane
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: createContactShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.18, 0);
    characterRoot.add(shadowPlane);

    // Orbiting High-Resolution 3D Studio Objects
    interface FloatingProp {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      speed: number;
      amp: number;
      phase: number;
      rotSpeed: THREE.Vector3;
    }

    const floatingProps: FloatingProp[] = [];
    const propSpecs: {
      geo: THREE.BufferGeometry;
      mat: THREE.Material;
      pos: [number, number, number];
      speed: number;
      amp: number;
      phase: number;
      rot: [number, number, number];
    }[] = [
      {
        geo: new THREE.TorusKnotGeometry(0.28, 0.085, 220, 36),
        mat: purpleAccentMat,
        pos: [-2.65, 1.35, -0.55],
        speed: 1.0,
        amp: 0.22,
        phase: 0.2,
        rot: [0.35, 0.55, 0.1],
      },
      {
        geo: new THREE.IcosahedronGeometry(0.32, 1),
        mat: jacketTrimLimeMat,
        pos: [2.75, 1.55, -0.8],
        speed: 1.15,
        amp: 0.24,
        phase: 1.7,
        rot: [0.45, -0.4, 0.2],
      },
      {
        geo: new RoundedBoxGeometry(0.42, 0.42, 0.42, 6, 0.06),
        mat: orangeAccentMat,
        pos: [-2.85, -0.65, 0.4],
        speed: 0.9,
        amp: 0.2,
        phase: 3.1,
        rot: [-0.3, 0.5, 0.35],
      },
      {
        geo: new THREE.TorusGeometry(0.3, 0.1, 32, 72),
        mat: blueMetalMat,
        pos: [2.65, -0.55, 0.5],
        speed: 1.25,
        amp: 0.22,
        phase: 4.4,
        rot: [0.5, 0.25, -0.4],
      },
    ];

    propSpecs.forEach((spec) => {
      const mesh = new THREE.Mesh(spec.geo, spec.mat);
      mesh.position.set(...spec.pos);
      mesh.castShadow = true;
      scene.add(mesh);
      floatingProps.push({
        mesh,
        basePos: new THREE.Vector3(...spec.pos),
        speed: spec.speed,
        amp: spec.amp,
        phase: spec.phase,
        rotSpeed: new THREE.Vector3(...spec.rot),
      });
    });

    // 10. Crisp Interactive Particle Field
    const particleCount = 460;
    const basePositions = new Float32Array(particleCount * 3);
    const currentPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x8b5cf6),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0xa3e635),
      new THREE.Color(0xf97316),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.45) * 6.2;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius - 1.5;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      currentPositions[i * 3] = x;
      currentPositions[i * 3 + 1] = y;
      currentPositions[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      map: createSoftParticleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    let waveImpulse = 0;
    let blinkTimer = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleCanvasClick = () => {
      waveImpulse = 1.0;
    };

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('click', handleCanvasClick);
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const scrollP = scrollProgressRef.current;

      pointer.smoothX = THREE.MathUtils.damp(pointer.smoothX, pointer.x, 6, delta);
      pointer.smoothY = THREE.MathUtils.damp(pointer.smoothY, pointer.y, 6, delta);

      const motionScale = prefersReducedMotion ? 0.15 : 1.0;

      const bob = Math.sin(elapsed * 2.1) * 0.06 * motionScale;
      characterRoot.position.y = -0.35 + bob - scrollP * 0.8;
      characterRoot.rotation.y = THREE.MathUtils.damp(
        characterRoot.rotation.y,
        pointer.smoothX * 0.38,
        5,
        delta
      );

      headGroup.rotation.y = THREE.MathUtils.damp(
        headGroup.rotation.y,
        pointer.smoothX * 0.36,
        7,
        delta
      );
      headGroup.rotation.x = THREE.MathUtils.damp(
        headGroup.rotation.x,
        -pointer.smoothY * 0.24,
        7,
        delta
      );

      const pupilOffsetX = pointer.smoothX * 0.025;
      const pupilOffsetY = pointer.smoothY * 0.02;
      leftEye.pupil.position.x = pupilOffsetX;
      leftEye.pupil.position.y = pupilOffsetY;
      rightEye.pupil.position.x = pupilOffsetX;
      rightEye.pupil.position.y = pupilOffsetY;

      blinkTimer += delta;
      if (blinkTimer > 3.8) blinkTimer = 0;
      const isBlinking = blinkTimer > 3.65;
      const targetScaleY = isBlinking ? 0.08 : 1.0;
      leftEyeGroup.scale.y = THREE.MathUtils.damp(leftEyeGroup.scale.y, targetScaleY, 22, delta);
      rightEyeGroup.scale.y = THREE.MathUtils.damp(rightEyeGroup.scale.y, targetScaleY, 22, delta);

      if (waveImpulse > 0.01) {
        waveImpulse = THREE.MathUtils.damp(waveImpulse, 0, 3.2, delta);
      } else {
        waveImpulse = 0;
      }

      rightArmGroup.rotation.z =
        Math.sin(elapsed * 2.2) * 0.08 * motionScale +
        Math.sin(elapsed * 12) * 0.26 * waveImpulse;
      leftArmGroup.rotation.x = Math.sin(elapsed * 1.7 + 1.1) * 0.07 * motionScale;

      holoCrystal.rotation.y = elapsed * 1.4;
      holoCrystal.rotation.x = Math.sin(elapsed * 1.8) * 0.25;
      holoCrystal.position.y = 0.52 + Math.sin(elapsed * 3.0) * 0.05;

      coreGem.rotation.y = -elapsed * 1.1;

      for (let i = 0; i < floatingProps.length; i++) {
        const p = floatingProps[i];
        p.mesh.position.x = p.basePos.x + pointer.smoothX * 0.28 * (i % 2 === 0 ? 1 : -1);
        p.mesh.position.y =
          p.basePos.y +
          Math.sin(elapsed * p.speed + p.phase) * p.amp * motionScale +
          scrollP * (i % 2 === 0 ? 0.6 : -0.5);
        p.mesh.rotation.x += p.rotSpeed.x * delta * motionScale;
        p.mesh.rotation.y += p.rotSpeed.y * delta * motionScale;
        p.mesh.rotation.z += p.rotSpeed.z * delta * motionScale;
      }

      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      _targetVec.set(pointer.smoothX * 3.6, pointer.smoothY * 2.2, 0.5);

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const by = basePositions[idx + 1];
        const bz = basePositions[idx + 2];

        const driftX = Math.sin(elapsed * 0.45 + i * 0.2) * 0.18 * motionScale;
        const driftY = Math.cos(elapsed * 0.4 + i * 0.17) * 0.18 * motionScale;

        _vec3.set(bx + driftX, by + driftY - scrollP * 1.4, bz + scrollP * 1.2);

        const dist = _vec3.distanceTo(_targetVec);
        if (dist < 2.2) {
          const push = (2.2 - dist) * 0.32;
          _vec3.x += (_vec3.x - _targetVec.x) * push;
          _vec3.y += (_vec3.y - _targetVec.y) * push;
        }

        arr[idx] = _vec3.x;
        arr[idx + 1] = _vec3.y;
        arr[idx + 2] = _vec3.z;
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.04 * motionScale + pointer.smoothX * 0.08;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.smoothX * 0.32, 4, delta);
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.72 + pointer.smoothY * 0.18 - scrollP * 0.5,
        4,
        delta
      );
      camera.lookAt(0, 0.35 - scrollP * 0.4, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleSoftwareFrame(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      disposeSceneResources(scene, envTexture);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div className="relative w-full h-full bg-[#050505]">
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="Interactive 3D AI Engineer Avatar"
      />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#050505] text-[#A1A1AA] text-sm">
          3D studio scene paused. Reloading graphics context...
        </div>
      )}
    </div>
  );
}
