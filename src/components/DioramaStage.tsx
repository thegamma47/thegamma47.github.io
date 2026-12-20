"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { SculptureKind } from "@/data/exhibition";

const POINT_COUNT = 3200;

function seededRandom(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function generateSculpturePoints(kind: SculptureKind): {
  positions: Float32Array;
  colors: Float32Array;
} {
  const positions = new Float32Array(POINT_COUNT * 3);
  const colors = new Float32Array(POINT_COUNT * 3);

  const bone = new THREE.Color("#ece9e3");
  const muted = new THREE.Color("#7f7d78");
  const orange = new THREE.Color("#ff5a1f");

  for (let i = 0; i < POINT_COUNT; i++) {
    const r1 = seededRandom(i, 1);
    const r2 = seededRandom(i, 2);
    const r3 = seededRandom(i, 3);
    const t = i / POINT_COUNT;

    let x = 0;
    let y = 0;
    let z = 0;
    let col = r3 > 0.7 ? muted : bone;

    if (kind === "monolith") {
      // Sculptural developer bust + architectural framing monolith
      if (t < 0.45) {
        // Head + shoulders point-cloud bust
        const st = t / 0.45;
        if (st < 0.48) {
          // Head ellipsoid
          const phi = Math.acos(1 - 2 * r1);
          const theta = r2 * Math.PI * 2;
          x = Math.sin(phi) * Math.cos(theta) * 0.48;
          y = 0.72 + Math.cos(phi) * 0.62;
          z = Math.sin(phi) * Math.sin(theta) * 0.46;
        } else {
          // Shoulders / torso
          const angle = r1 * Math.PI * 2;
          const h = r2 * 1.15;
          const rad = 0.48 + (1 - h / 1.15) * 0.68;
          x = Math.cos(angle) * rad;
          y = -0.78 + h;
          z = Math.sin(angle) * rad * 0.56;
        }
      } else if (t < 0.88) {
        // Outer architectural frame / monolith bars
        const edge = Math.floor(r1 * 12);
        const u = r2 * 2 - 1;
        const w = 1.65;
        const h = 1.85;
        const d = 1.1;
        if (edge < 4) {
          x = (edge % 2 === 0 ? -1 : 1) * w;
          z = (edge < 2 ? -1 : 1) * d;
          y = u * h;
        } else if (edge < 8) {
          y = (edge % 2 === 0 ? -1 : 1) * h;
          z = (edge < 6 ? -1 : 1) * d;
          x = u * w;
        } else {
          x = (edge % 2 === 0 ? -1 : 1) * w;
          y = (edge < 10 ? -1 : 1) * h;
          z = u * d;
        }
        col = muted;
      } else {
        // Surgical orange signature beacon orb at shoulder-height
        const phi = Math.acos(1 - 2 * r1);
        const theta = r2 * Math.PI * 2;
        x = 0.92 + Math.sin(phi) * Math.cos(theta) * 0.16;
        y = 0.52 + Math.cos(phi) * 0.16;
        z = 0.35 + Math.sin(phi) * Math.sin(theta) * 0.16;
        col = orange;
      }
    } else if (kind === "graph") {
      // DevHunt: 3D branching Mermaid node-graph constellation
      const nodes = [
        [0, 1.15, 0],
        [-1.15, 0.35, 0.4],
        [1.15, 0.35, -0.4],
        [-0.75, -0.75, -0.6],
        [0.85, -0.65, 0.55],
        [0, -0.1, 0.9],
      ];
      if (t < 0.62) {
        const idx = Math.floor(r1 * nodes.length);
        const n = nodes[idx];
        const phi = Math.acos(1 - 2 * r2);
        const theta = r3 * Math.PI * 2;
        const rad = 0.24 + seededRandom(i, 4) * 0.12;
        x = n[0] + Math.sin(phi) * Math.cos(theta) * rad;
        y = n[1] + Math.cos(phi) * rad;
        z = n[2] + Math.sin(phi) * Math.sin(theta) * rad;
        if (idx === 0) col = orange;
      } else {
        const e = Math.floor(r1 * 5);
        const a = nodes[0];
        const b = nodes[e + 1];
        const mix = r2;
        x = a[0] + (b[0] - a[0]) * mix + (r3 - 0.5) * 0.04;
        y = a[1] + (b[1] - a[1]) * mix;
        z = a[2] + (b[2] - a[2]) * mix;
        col = muted;
      }
    } else if (kind === "rings") {
      // Internet Time Machine: tilted 1996-2026 chronological rings
      const ringIdx = Math.floor(t * 5);
      const radius = 0.55 + ringIdx * 0.32;
      const angle = r1 * Math.PI * 2;
      const tilt = (ringIdx - 2) * 0.28;
      const rx = Math.cos(angle) * radius;
      const rz = Math.sin(angle) * radius;
      x = rx;
      y = rz * Math.sin(tilt) + (r2 - 0.5) * 0.05;
      z = rz * Math.cos(tilt);
      if (ringIdx === 4 && r3 > 0.78) {
        col = orange;
      }
    } else if (kind === "slabs") {
      // CardScope: floating isometric credit/data slabs
      const slab = Math.floor(t * 4);
      const sx = (r1 - 0.5) * 2.1;
      const sz = (r2 - 0.5) * 1.35;
      const sy = (slab - 1.5) * 0.52 + Math.sin(sx * 0.6) * 0.08;
      x = sx;
      y = sy;
      z = sz;
      if (slab === 2 && (Math.abs(sx) > 0.9 || Math.abs(sz) > 0.56)) {
        col = orange;
      } else if (slab % 2 === 0) {
        col = muted;
      }
    } else if (kind === "vault") {
      // ResourceVault: rotating geodesic icosahedral vault + core
      if (t < 0.85) {
        const phi = Math.acos(1 - 2 * r1);
        const theta = r2 * Math.PI * 2;
        const snapPhi = Math.round(phi * 4) / 4;
        const rad = 1.45;
        x = Math.sin(snapPhi) * Math.cos(theta) * rad;
        y = Math.cos(snapPhi) * rad;
        z = Math.sin(snapPhi) * Math.sin(theta) * rad;
      } else {
        const phi = Math.acos(1 - 2 * r1);
        const theta = r2 * Math.PI * 2;
        const rad = 0.42;
        x = Math.sin(phi) * Math.cos(theta) * rad;
        y = Math.cos(phi) * rad;
        z = Math.sin(phi) * Math.sin(theta) * rad;
        col = orange;
      }
    } else if (kind === "funnel") {
      // Bharat Job Alert: conical ingestion funnel -> verified output line
      if (t < 0.76) {
        const h = r1 * 2.1 - 0.7;
        const rad = 0.25 + ((h + 0.7) / 2.1) * 1.35;
        const angle = r2 * Math.PI * 2;
        x = Math.cos(angle) * rad;
        y = h;
        z = Math.sin(angle) * rad;
      } else {
        x = (r1 - 0.5) * 0.14;
        y = -0.7 - r2 * 0.9;
        z = (r3 - 0.5) * 0.14;
        col = orange;
      }
    } else if (kind === "planes") {
      // DocuMind: layered RAG document pages + vector slice
      const page = Math.floor(t * 4);
      const px = (r1 - 0.5) * 1.5;
      const py = (r2 - 0.5) * 1.9;
      const pz = (page - 1.5) * 0.52;
      x = px * 0.92 - pz * 0.25;
      y = py;
      z = pz * 0.92 + px * 0.25;
      if (page === 1 && Math.abs(py) < 0.18) {
        col = orange;
      }
    } else if (kind === "prism") {
      // VIT & Tools: stepped architectural bar matrix
      const colIdx = Math.floor(t * 9);
      const gx = ((colIdx % 3) - 1) * 0.95;
      const gz = (Math.floor(colIdx / 3) - 1) * 0.95;
      const maxH = 0.7 + ((colIdx * 37) % 10) * 0.16;
      x = gx + (r1 - 0.5) * 0.52;
      y = -0.9 + r2 * maxH * 1.4;
      z = gz + (r3 - 0.5) * 0.52;
      if (colIdx === 4) col = orange;
    } else {
      // Contact: orbital sphere + tilted equator beacon
      if (t < 0.78) {
        const phi = Math.acos(1 - 2 * r1);
        const theta = r2 * Math.PI * 2;
        const rad = 1.28;
        x = Math.sin(phi) * Math.cos(theta) * rad;
        y = Math.cos(phi) * rad;
        z = Math.sin(phi) * Math.sin(theta) * rad;
      } else {
        const angle = r1 * Math.PI * 2;
        const rad = 1.85;
        x = Math.cos(angle) * rad;
        y = Math.sin(angle) * 0.42;
        z = Math.sin(angle) * rad;
        col = orange;
      }
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  return { positions, colors };
}

export function DioramaStage({
  sculpture,
  roomTheme,
  scrollProgress,
}: {
  sculpture: SculptureKind;
  roomTheme: "dark" | "light";
  scrollProgress: number;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<{
    positions: Float32Array;
    colors: Float32Array;
  } | null>(null);
  const themeRef = useRef<"dark" | "light">(roomTheme);
  const scrollRef = useRef<number>(scrollProgress);

  useEffect(() => {
    targetRef.current = generateSculpturePoints(sculpture);
  }, [sculpture]);

  useEffect(() => {
    themeRef.current = roomTheme;
  }, [roomTheme]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const darkBg = new THREE.Color("#0b0b0c");
    const lightBg = new THREE.Color("#f3f3f0");
    const currentBg = darkBg.clone();
    scene.background = currentBg;

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Architectural perspective room wireframe + circular plinth
    const roomGroup = new THREE.Group();
    const gridHelper = new THREE.GridHelper(18, 24, 0x323236, 0x1e1e22);
    gridHelper.position.y = -1.65;
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    roomGroup.add(gridHelper);

    const ceilGrid = new THREE.GridHelper(18, 18, 0x26262a, 0x19191d);
    ceilGrid.position.y = 3.2;
    const ceilMats = Array.isArray(ceilGrid.material)
      ? ceilGrid.material
      : [ceilGrid.material];
    ceilMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.2;
    });
    roomGroup.add(ceilGrid);

    // Circular exhibition plinth rings
    const plinthMat = new THREE.LineBasicMaterial({
      color: 0xece9e3,
      transparent: true,
      opacity: 0.25,
    });
    [1.65, 2.25].forEach((radius) => {
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 72; s++) {
        const a = (s / 72) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, -1.63, Math.sin(a) * radius));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      roomGroup.add(new THREE.Line(geo, plinthMat));
    });

    scene.add(roomGroup);

    // Point-cloud sculpture geometry
    const initial = generateSculpturePoints("monolith");
    targetRef.current = initial;

    const currentPos = new Float32Array(initial.positions);
    const currentCol = new Float32Array(initial.colors);

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(currentPos, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(currentCol, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      sizeAttenuation: true,
    });

    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    scene.add(pointsMesh);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smoothly interpolate exhibition room background (dark <-> light)
      const destBg = themeRef.current === "light" ? lightBg : darkBg;
      currentBg.lerp(destBg, 0.07);
      scene.background = currentBg;

      // Invert non-orange point lightness subtly when room is light
      const isLight = themeRef.current === "light";
      plinthMat.color.set(isLight ? 0x141414 : 0xece9e3);
      gridMats.forEach((m) => {
        if ("color" in m && m.color instanceof THREE.Color) {
          m.color.set(isLight ? 0xcfcac2 : 0x2e2e33);
        }
        m.opacity = isLight ? 0.35 : 0.28;
      });
      ceilMats.forEach((m) => {
        if ("color" in m && m.color instanceof THREE.Color) {
          m.color.set(isLight ? 0xdad6ce : 0x242428);
        }
        m.opacity = isLight ? 0.25 : 0.2;
      });

      // Morph point positions & colors smoothly
      const target = targetRef.current;
      if (target) {
        const posAttr = pointsGeo.getAttribute("position") as THREE.BufferAttribute;
        const colAttr = pointsGeo.getAttribute("color") as THREE.BufferAttribute;
        const posArr = posAttr.array as Float32Array;
        const colArr = colAttr.array as Float32Array;
        const tPos = target.positions;
        const tCol = target.colors;

        const lerpAmt = prefersReducedMotion ? 1 : 0.075;
        for (let i = 0; i < posArr.length; i++) {
          posArr[i] += (tPos[i] - posArr[i]) * lerpAmt;
        }
        for (let i = 0; i < colArr.length; i += 3) {
          const isOrange = tCol[i] > 0.9 && tCol[i + 1] < 0.5;
          const tr = isLight && !isOrange ? 0.1 : tCol[i];
          const tg = isLight && !isOrange ? 0.1 : tCol[i + 1];
          const tb = isLight && !isOrange ? 0.12 : tCol[i + 2];
          colArr[i] += (tr - colArr[i]) * 0.09;
          colArr[i + 1] += (tg - colArr[i + 1]) * 0.09;
          colArr[i + 2] += (tb - colArr[i + 2]) * 0.09;
        }
        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;
      }

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        pointsMesh.rotation.y =
          elapsed * 0.16 + scrollRef.current * Math.PI * 2 + pointer.x * 0.35;
        pointsMesh.rotation.x = pointer.y * 0.18;
        camera.position.x = pointer.x * 0.32;
        camera.position.y = 0.35 - pointer.y * 0.22;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      plinthMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-[100svh] w-screen pointer-events-none"
    />
  );
}
