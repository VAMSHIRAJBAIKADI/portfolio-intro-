import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  createBrushedMetalTexture,
  createStudioEnvironment,
  detectSoftwareGl,
  disposeSceneResources,
  getOptimalPixelRatio,
  scheduleSoftwareFrame,
} from './webglUtils';

export function FloatingObjectsCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
    renderer.setSize(width, height);
    renderer.setClearColor(0x0a0a0a, 1);

    mount.appendChild(renderer.domElement);
    const envTex = createStudioEnvironment(renderer, scene);
    const brushedMetalTex = createBrushedMetalTexture(renderer.capabilities.getMaxAnisotropy());

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x050505, 0.85);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(5, 7, 6);
    scene.add(key);

    const purpleRim = new THREE.DirectionalLight(0x8b5cf6, 2.2);
    purpleRim.position.set(-5, -3, 3);
    scene.add(purpleRim);

    const limeRim = new THREE.DirectionalLight(0xa3e635, 1.4);
    limeRim.position.set(4, -4, -3);
    scene.add(limeRim);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.6, 4.5, 2.5);
      softbox.position.set(0, 4.2, 4.5);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    const artifacts: {
      mesh: THREE.Group;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      rot: THREE.Vector3;
    }[] = [];

    const addArtifact = (
      group: THREE.Group,
      pos: [number, number, number],
      phase: number,
      speed: number,
      rot: [number, number, number]
    ) => {
      group.position.set(...pos);
      scene.add(group);
      artifacts.push({
        mesh: group,
        basePos: new THREE.Vector3(...pos),
        phase,
        speed,
        rot: new THREE.Vector3(...rot),
      });
    };

    // 1. High-Res Electric Purple Torus Knot with Brushed Anodized Core Ring
    const purpleGroup = new THREE.Group();
    const purpleKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.62, 0.19, 220, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b5cf6,
        roughness: 0.16,
        metalness: 0.45,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
        roughnessMap: brushedMetalTex,
      })
    );
    const purpleHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.04, 24, 96),
      new THREE.MeshStandardMaterial({
        color: 0x27272a,
        roughness: 0.28,
        metalness: 0.88,
        roughnessMap: brushedMetalTex,
      })
    );
    purpleGroup.add(purpleKnot, purpleHalo);
    addArtifact(purpleGroup, [-1.5, 1.05, 0.2], 0.0, 1.0, [0.25, 0.45, 0.15]);

    // 2. Vibrant Blue + Lime Faceted High-Res Assembly
    const blueGroup = new THREE.Group();
    const bluePoly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.75, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6,
        roughness: 0.18,
        metalness: 0.62,
        clearcoat: 0.8,
        roughnessMap: brushedMetalTex,
      })
    );
    const limeOrbiter = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 40, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xa3e635,
        roughness: 0.22,
        metalness: 0.2,
        clearcoat: 0.9,
      })
    );
    limeOrbiter.position.set(1.05, 0.4, 0.25);
    blueGroup.add(bluePoly, limeOrbiter);
    addArtifact(blueGroup, [1.55, 0.75, -0.35], 1.6, 1.2, [-0.2, 0.5, 0.25]);

    // 3. Orange + Charcoal Sculpted Torus & Chamfered Core
    const orangeGroup = new THREE.Group();
    const orangeTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.66, 0.22, 36, 96),
      new THREE.MeshPhysicalMaterial({
        color: 0xf97316,
        roughness: 0.18,
        metalness: 0.35,
        clearcoat: 0.9,
        roughnessMap: brushedMetalTex,
      })
    );
    const centerBlock = new THREE.Mesh(
      new RoundedBoxGeometry(0.46, 0.46, 0.46, 6, 0.07),
      new THREE.MeshStandardMaterial({
        color: 0x18181b,
        roughness: 0.22,
        metalness: 0.85,
        roughnessMap: brushedMetalTex,
      })
    );
    orangeGroup.add(orangeTorus, centerBlock);
    addArtifact(orangeGroup, [0.15, -1.2, 0.45], 3.2, 0.95, [0.35, -0.35, 0.2]);

    // 4. Lime Green Geometric Prism with Purple Collar
    const limeGroup = new THREE.Group();
    const limeCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.92, 6, 4),
      new THREE.MeshPhysicalMaterial({
        color: 0xa3e635,
        roughness: 0.2,
        metalness: 0.25,
        clearcoat: 0.88,
      })
    );
    const limeCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.045, 24, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b5cf6,
        roughness: 0.18,
        metalness: 0.6,
        clearcoat: 0.8,
      })
    );
    limeCollar.rotation.x = Math.PI / 2;
    limeGroup.add(limeCylinder, limeCollar);
    addArtifact(limeGroup, [-1.65, -0.95, -0.25], 4.5, 1.1, [0.4, 0.3, -0.35]);

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 640;
      const h = mount.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const motion = prefersReducedMotion ? 0.15 : 1.0;

      pointer.sx = THREE.MathUtils.damp(pointer.sx, pointer.x, 5, delta);
      pointer.sy = THREE.MathUtils.damp(pointer.sy, pointer.y, 5, delta);

      for (let i = 0; i < artifacts.length; i++) {
        const a = artifacts[i];
        a.mesh.position.x = a.basePos.x + pointer.sx * 0.35 * (i % 2 === 0 ? 1 : -1);
        a.mesh.position.y =
          a.basePos.y + Math.sin(elapsed * a.speed + a.phase) * 0.22 * motion + pointer.sy * 0.2;
        a.mesh.rotation.x += a.rot.x * delta * motion;
        a.mesh.rotation.y += a.rot.y * delta * motion;
        a.mesh.rotation.z += a.rot.z * delta * motion;
      }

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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, envTex);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full bg-[#0A0A0A]" aria-hidden="true" />;
}
