'use client';

import { useEffect, useRef, useState } from 'react';
import type { Group, Object3D, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GojoFigure } from './GojoFigure';

/**
 * Optional: put a model you are licensed to use in public/models/ and set NEXT_PUBLIC_GOJO_GLB=/models/gojo.glb
 * (for example in .env.local). It then replaces the built-in model. Unset, no request is made.
 */
// Drop an exported model at public/gojo.glb to replace the built-in figure; a missing file falls back to the built-in one.
const GLB_URL = process.env.NEXT_PUBLIC_GOJO_GLB ?? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/gojo.glb`;

type Props = { yaw: number };   // degrees; 0 faces the camera, 90 faces screen-right

type Rig = {
  renderer: WebGLRenderer; scene: Scene; camera: PerspectiveCamera; pivot: Group;
  current: number; target: number; raf: number; dispose: () => void;
};

/**
 * Real-time 3D character. Built from primitives (smooth-shaded capsules, spheres and cones: spiky white hair,
 * black blindfold, dark high-collar uniform), so it needs no external asset. It only renders while it is
 * still turning toward `yaw`, so it costs nothing when idle.
 */
export function GojoModel({ yaw }: Props) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const rig = useRef<Rig | null>(null);
  const [failed, setFailed] = useState(false);
  const yawRef = useRef(yaw);
  yawRef.current = yaw;

  // Build the scene once.
  useEffect(() => {
    const el = host.current; if (!el) return;
    let dead = false;

    (async () => {
      try {
        const THREE = await import('three');
        if (dead) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        // Render at least 2x and up to 3x, so edges stay smooth on standard and high-DPI screens alike.
        renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 3));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.className = 'gojo3d__canvas';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
        camera.position.set(0, 3.4, 13.5);
        camera.lookAt(0, 3.55, 0);

        // Smooth physically based shading (no stepped tones), so surfaces read as soft gradients rather than flat blocks.
        const mat = (c: number, rough = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.02 });
        const skin = mat(0xf1dccb, 0.55), suit = mat(0x3a3f4a, 0.7), hair = mat(0xf6f6fa, 0.5), black = mat(0x0a0a0c, 0.4), sole = mat(0xe9e6df, 0.8);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x8892a6, 1.0));
        const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(4, 8, 8); scene.add(key);
        const rim = new THREE.DirectionalLight(0xbfd4ff, 2.0); rim.position.set(-6, 5, -7); scene.add(rim);

        const pivot = new THREE.Group();
        scene.add(pivot);

        const add = (geo: import('three').BufferGeometry<import('three').NormalBufferAttributes>, mat: import('three').Material, x: number, y: number, z: number, parent: Object3D = pivot) => {
          const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m;
        };

        let usedGlb = false;
        try {
          if (GLB_URL) {
            const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
            const gltf = await new GLTFLoader().loadAsync(GLB_URL);
            const box = new THREE.Box3().setFromObject(gltf.scene);
            const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
            const k = 6.4 / (size.y || 1);
            gltf.scene.scale.setScalar(k);
            gltf.scene.position.set(-mid.x * k, -box.min.y * k, -mid.z * k);
            pivot.add(gltf.scene);
            usedGlb = true;
          }
        } catch { /* fall back to the built-in model */ }

        if (!usedGlb) {
          // Legs and shoes
          for (const s of [-1, 1]) {
            add(new THREE.CapsuleGeometry(0.3, 2.0, 16, 40), suit, s * 0.34, 1.45, 0);
            const shoe = add(new THREE.BoxGeometry(0.62, 0.3, 1.05), sole, s * 0.34, 0.15, 0.2);
            shoe.scale.set(1, 1, 1);
          }
          // Torso, belt, high collar
          const torso = add(new THREE.CylinderGeometry(0.78, 0.62, 2.1, 64), suit, 0, 3.45, 0); torso.scale.z = 0.62;
          add(new THREE.CylinderGeometry(0.64, 0.64, 0.12, 64), black, 0, 2.5, 0).scale.z = 0.64;
          for (const s of [-1, 1]) {
            const c = add(new THREE.BoxGeometry(0.34, 0.78, 0.7), suit, s * 0.34, 4.7, 0); c.rotation.z = s * -0.12;
          }
          add(new THREE.CylinderGeometry(0.26, 0.3, 0.4, 40), skin, 0, 4.7, 0);
          // Arms and hands
          for (const s of [-1, 1]) {
            const arm = add(new THREE.CapsuleGeometry(0.22, 1.7, 16, 36), suit, s * 1.0, 3.4, 0); arm.rotation.z = s * 0.1;
            add(new THREE.SphereGeometry(0.24, 32, 24), skin, s * 1.2, 2.25, 0.02);
          }
          // Head, blindfold, face
          const headMesh = add(new THREE.SphereGeometry(0.56, 64, 48), skin, 0, 5.4, 0); headMesh.scale.y = 1.12;
          add(new THREE.CylinderGeometry(0.585, 0.585, 0.27, 64), black, 0, 5.44, 0);
          add(new THREE.BoxGeometry(0.2, 0.04, 0.04), black, 0, 5.08, 0.53);   // mouth
          add(new THREE.ConeGeometry(0.07, 0.2, 24), skin, 0, 5.28, 0.57).rotation.x = Math.PI / 2; // nose
          // Hair: a cap plus spikes. Spike directions are fixed so every load looks the same.
          const cap = add(new THREE.SphereGeometry(0.6, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 5.46, -0.03);
          cap.scale.y = 1.08;
          const up = new THREE.Vector3(0, 1, 0);
          const spike = (dx: number, dy: number, dz: number, len: number, r: number) => {
            const dir = new THREE.Vector3(dx, dy, dz).normalize();
            const cone = new THREE.Mesh(new THREE.ConeGeometry(r, len, 28), hair);
            cone.position.copy(dir.clone().multiplyScalar(0.58)).add(new THREE.Vector3(0, 5.46, -0.03));
            cone.position.addScaledVector(dir, len / 2 - 0.08);
            cone.quaternion.setFromUnitVectors(up, dir);
            pivot.add(cone);
          };
          const ring = 14;
          for (let i = 0; i < ring; i++) {
            const a = (i / ring) * Math.PI * 2;
            spike(Math.cos(a) * 0.9, 0.75 + 0.35 * Math.sin(i * 2.3), Math.sin(a) * 0.9, 0.85 + 0.25 * Math.sin(i * 1.7 + 1), 0.17);
          }
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.4;
            spike(Math.cos(a) * 0.35, 1.3, Math.sin(a) * 0.35, 1.0 + 0.2 * Math.sin(i * 2.1), 0.16);
          }
          // Bangs falling over the blindfold
          for (const [x, l] of [[-0.42, 0.7], [-0.2, 0.85], [0.05, 0.6], [0.28, 0.8], [0.46, 0.65]] as const) {
            spike(x, 0.15, 1.0, l, 0.11);
          }
        }

        const dispose = () => {
          cancelAnimationFrame(r.raf);
          scene.traverse((o) => {
            const m = o as import('three').Mesh;
            m.geometry?.dispose?.();
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
        const r: Rig = { renderer, scene, camera, pivot, current: 0, target: 0, raf: 0, dispose };
        rig.current = r;

        const resize = () => {
          const w = el.clientWidth || 240, h = el.clientHeight || 400;
          renderer.setSize(w, h, false);
          renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
          camera.aspect = w / h; camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };
        const ro = new ResizeObserver(resize); ro.observe(el); resize();
        const prev = r.dispose; r.dispose = () => { ro.disconnect(); prev(); };
        r.target = yawRef.current;
        r.current = yawRef.current;
        pivot.rotation.y = (r.current * Math.PI) / 180;
        renderer.render(scene, camera);
      } catch {
        if (!dead) setFailed(true);   // no WebGL: fall back to the flat sketch
      }
    })();

    return () => { dead = true; rig.current?.dispose(); rig.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ease toward the latest yaw (rendering only while it is still moving).
  useEffect(() => {
    const r = rig.current; if (!r) return;
    r.target = yaw;
    cancelAnimationFrame(r.raf);
    const step = () => {
      const cur = rig.current; if (!cur) return;
      // Shortest way round, so going from 300 degrees back to 0 does not spin the long way.
      const diff = ((cur.target - cur.current + 540) % 360) - 180;
      cur.current = reduced || Math.abs(diff) < 0.2 ? cur.target : cur.current + diff * 0.25;
      cur.pivot.rotation.y = (cur.current * Math.PI) / 180;
      cur.renderer.render(cur.scene, cur.camera);
      if (cur.current !== cur.target) cur.raf = requestAnimationFrame(step);
    };
    r.raf = requestAnimationFrame(step);
  }, [yaw, reduced]);

  return (
    <div ref={host} className="gojo3d" role="img" aria-label="3D character model of a tall figure with spiky white hair and a black blindfold. Move the mouse to turn it.">
      {failed && <GojoFigure side="front" />}
    </div>
  );
}
