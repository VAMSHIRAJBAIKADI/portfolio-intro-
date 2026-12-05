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

interface FutureNetwork3DProps {
  activeIndex: number;
}

const NODE_COLORS = [
  0x8b5cf6, // Artificial Intelligence - Purple
  0x3b82f6, // Machine Learning - Blue
  0xa3e635, // Deep Learning - Lime
  0xf97316, // Intelligent Agents - Orange
  0x38bdf8, // Computer Vision - Sky Blue
  0xc084fc, // LLM Applications - Violet
];

export function FutureNetwork3D({ activeIndex }: FutureNetwork3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = mount.clientWidth || 560;
    const height = mount.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.2, 7.6);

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

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x050505, 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(4, 6, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x8b5cf6, 2.0);
    rim.position.set(-5, -2, -3);
    scene.add(rim);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.2, 4, 2.5);
      softbox.position.set(0, 4, 4);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    const networkRoot = new THREE.Group();
    scene.add(networkRoot);

    const coreGroup = new THREE.Group();
    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x18181b,
        roughness: 0.18,
        metalness: 0.88,
        clearcoat: 1,
        roughnessMap: brushedMetalTex,
      })
    );
    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.032, 24, 96),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.95,
      })
    );
    coreGroup.add(coreMesh, coreRing);
    networkRoot.add(coreGroup);

    const nodePositions: THREE.Vector3[] = [
      new THREE.Vector3(-1.95, 1.35, 0.45),
      new THREE.Vector3(1.95, 1.2, 0.35),
      new THREE.Vector3(2.2, -0.35, -0.45),
      new THREE.Vector3(1.15, -1.65, 0.55),
      new THREE.Vector3(-1.4, -1.5, 0.4),
      new THREE.Vector3(-2.15, -0.15, -0.4),
    ];

    const nodes: {
      group: THREE.Group;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      mat: THREE.MeshPhysicalMaterial;
      basePos: THREE.Vector3;
    }[] = [];

    const lineMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });

    nodePositions.forEach((pos, idx) => {
      const group = new THREE.Group();
      group.position.copy(pos);

      const mat = new THREE.MeshPhysicalMaterial({
        color: NODE_COLORS[idx],
        emissive: NODE_COLORS[idx],
        emissiveIntensity: 0.25,
        roughness: 0.18,
        metalness: 0.48,
        clearcoat: 0.9,
        roughnessMap: brushedMetalTex,
      });

      const geos = [
        new THREE.OctahedronGeometry(0.36, 1),
        new THREE.DodecahedronGeometry(0.34, 0),
        new THREE.TorusKnotGeometry(0.24, 0.08, 160, 28),
        new RoundedBoxGeometry(0.46, 0.46, 0.46, 5, 0.06),
        new THREE.IcosahedronGeometry(0.36, 1),
        new THREE.ConeGeometry(0.34, 0.56, 24),
      ];

      const mesh = new THREE.Mesh(geos[idx % geos.length], mat);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.52, 0.024, 20, 64),
        new THREE.MeshBasicMaterial({ color: NODE_COLORS[idx], transparent: true, opacity: 0.65 })
      );
      group.add(mesh, halo);
      networkRoot.add(group);
      nodes.push({ group, mesh, halo, mat, basePos: pos.clone() });

      const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
      networkRoot.add(new THREE.Line(lineGeo, lineMat));

      const nextPos = nodePositions[(idx + 1) % nodePositions.length];
      const ringLineGeo = new THREE.BufferGeometry().setFromPoints([pos, nextPos]);
      networkRoot.add(new THREE.Line(ringLineGeo, lineMat));
    });

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 560;
      const h = mount.clientHeight || 480;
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

      networkRoot.rotation.y = THREE.MathUtils.damp(
        networkRoot.rotation.y,
        pointer.sx * 0.35 + Math.sin(elapsed * 0.35) * 0.15 * motion,
        4,
        delta
      );
      networkRoot.rotation.x = THREE.MathUtils.damp(
        networkRoot.rotation.x,
        -pointer.sy * 0.22,
        4,
        delta
      );

      coreMesh.rotation.y = elapsed * 0.45 * motion;
      coreRing.rotation.x = elapsed * 0.6 * motion;
      coreRing.rotation.y = elapsed * 0.3 * motion;

      const selected = activeIndexRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isSelected = i === selected;
        const targetScale = isSelected ? 1.38 : 0.92;
        const nextScale = THREE.MathUtils.damp(n.group.scale.x, targetScale, 8, delta);
        n.group.scale.setScalar(nextScale);

        n.mat.emissiveIntensity = THREE.MathUtils.damp(
          n.mat.emissiveIntensity,
          isSelected ? 0.95 : 0.22,
          8,
          delta
        );
        n.halo.visible = isSelected;
        n.halo.rotation.z = elapsed * 1.6;
        n.halo.rotation.x = elapsed * 0.9;

        n.mesh.rotation.x += 0.55 * delta * motion;
        n.mesh.rotation.y += 0.75 * delta * motion;
        n.group.position.y = n.basePos.y + Math.sin(elapsed * 1.3 + i) * 0.1 * motion;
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

  return (
    <div
      ref={mountRef}
      className="w-full h-full bg-[#0A0A0A]"
      aria-label="Interactive 3D AI Domains Network"
    />
  );
}
