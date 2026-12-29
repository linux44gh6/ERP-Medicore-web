"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function MedicalMoleculeCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Clean clinical studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const tealFill = new THREE.DirectionalLight(0x0f9d8a, 1.5);
    tealFill.position.set(-5, 2, 4);
    scene.add(tealFill);

    const navyRim = new THREE.DirectionalLight(0x142d4e, 1.1);
    navyRim.position.set(2, -5, -3);
    scene.add(navyRim);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // === MAIN HERO 3D MEDICINE CAPSULE ===
    const capsuleGroup = new THREE.Group();
    capsuleGroup.rotation.z = -Math.PI * 0.19;
    capsuleGroup.rotation.x = Math.PI * 0.08;
    rootGroup.add(capsuleGroup);

    const capRadius = 0.78;
    const cylHeight = 1.05;

    // Top Half — MedCore Teal glossy shell
    const topMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f9d8a,
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        emissive: 0x0b7d6e,
        emissiveIntensity: 0.15,
      })
    );
    const topCylGeo = track(new THREE.CylinderGeometry(capRadius, capRadius, cylHeight, 48));
    const topCyl = new THREE.Mesh(topCylGeo, topMat);
    topCyl.position.y = cylHeight * 0.5;
    capsuleGroup.add(topCyl);

    const topDomeGeo = track(
      new THREE.SphereGeometry(capRadius, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5)
    );
    const topDome = new THREE.Mesh(topDomeGeo, topMat);
    topDome.position.y = cylHeight;
    capsuleGroup.add(topDome);

    // Bottom Half — Crisp Pearl White glossy shell (slightly translucent to hint granules)
    const bottomMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xf8fafc,
        roughness: 0.18,
        metalness: 0.04,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 0.9,
      })
    );
    const botCylGeo = track(
      new THREE.CylinderGeometry(capRadius * 0.97, capRadius * 0.97, cylHeight, 48)
    );
    const botCyl = new THREE.Mesh(botCylGeo, bottomMat);
    botCyl.position.y = -cylHeight * 0.5;
    capsuleGroup.add(botCyl);

    const botDomeGeo = track(
      new THREE.SphereGeometry(
        capRadius * 0.97,
        48,
        32,
        0,
        Math.PI * 2,
        Math.PI * 0.5,
        Math.PI * 0.5
      )
    );
    const botDome = new THREE.Mesh(botDomeGeo, bottomMat);
    botDome.position.y = -cylHeight;
    capsuleGroup.add(botDome);

    // Subtle Center Locking Band
    const seamGeo = track(new THREE.TorusGeometry(capRadius + 0.008, 0.032, 16, 64));
    const seamMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x142d4e,
        roughness: 0.28,
        metalness: 0.35,
      })
    );
    const seamRing = new THREE.Mesh(seamGeo, seamMat);
    seamRing.rotation.x = Math.PI * 0.5;
    capsuleGroup.add(seamRing);

    // Tiny micro-granules inside lower capsule chamber
    const granuleGeo = track(new THREE.SphereGeometry(0.11, 14, 14));
    const granuleTealMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0f9d8a,
        roughness: 0.25,
        emissive: 0x0b7d6e,
        emissiveIntensity: 0.22,
      })
    );
    const granuleWhiteMat = track(
      new THREE.MeshStandardMaterial({ color: 0x99f6e4, roughness: 0.3 })
    );
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 * 1.7;
      const rad = 0.18 + (i % 3) * 0.16;
      const g = new THREE.Mesh(granuleGeo, i % 2 === 0 ? granuleTealMat : granuleWhiteMat);
      g.position.set(
        Math.cos(a) * rad,
        -0.25 - (i / 14) * 1.12,
        Math.sin(a) * rad
      );
      capsuleGroup.add(g);
    }

    // === HOLOGRAPHIC VERIFICATION SCAN RING ===
    const scanRingGeo = track(new THREE.TorusGeometry(1.42, 0.028, 16, 96));
    const scanRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x14d4ba,
        transparent: true,
        opacity: 0.9,
      })
    );
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    scanRing.rotation.x = Math.PI * 0.5;
    rootGroup.add(scanRing);

    const scanGlowGeo = track(new THREE.TorusGeometry(1.42, 0.085, 16, 96));
    const scanGlowMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x0f9d8a,
        transparent: true,
        opacity: 0.2,
      })
    );
    const scanGlow = new THREE.Mesh(scanGlowGeo, scanGlowMat);
    scanGlow.rotation.x = Math.PI * 0.5;
    rootGroup.add(scanGlow);

    // Subtle diagonal navy orbital rings
    const orbitGeo1 = track(new THREE.TorusGeometry(2.35, 0.014, 12, 100));
    const orbitMat1 = track(
      new THREE.MeshBasicMaterial({
        color: 0x142d4e,
        transparent: true,
        opacity: 0.2,
      })
    );
    const orbit1 = new THREE.Mesh(orbitGeo1, orbitMat1);
    orbit1.rotation.x = Math.PI * 0.36;
    orbit1.rotation.y = Math.PI * 0.14;
    rootGroup.add(orbit1);

    const orbitGeo2 = track(new THREE.TorusGeometry(2.68, 0.012, 12, 100));
    const orbitMat2 = track(
      new THREE.MeshBasicMaterial({
        color: 0x0f9d8a,
        transparent: true,
        opacity: 0.28,
      })
    );
    const orbit2 = new THREE.Mesh(orbitGeo2, orbitMat2);
    orbit2.rotation.x = -Math.PI * 0.32;
    orbit2.rotation.y = -Math.PI * 0.22;
    rootGroup.add(orbit2);

    // === FLOATING SECONDARY TABLETS (ROUND SCORED PILLS) ===
    const pillGeo = track(new THREE.CylinderGeometry(0.32, 0.32, 0.13, 32));
    const scoreGeo = track(new THREE.BoxGeometry(0.56, 0.025, 0.04));
    const pillWhiteMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.22,
        clearcoat: 0.8,
      })
    );
    const pillTealMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f9d8a,
        roughness: 0.2,
        clearcoat: 0.9,
      })
    );
    const scoreMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x142d4e,
        transparent: true,
        opacity: 0.3,
      })
    );

    const makeTablet = (teal: boolean, scale: number) => {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(pillGeo, teal ? pillTealMat : pillWhiteMat);
      grp.add(body);
      const line = new THREE.Mesh(scoreGeo, scoreMat);
      line.position.y = 0.068;
      grp.add(line);
      grp.scale.setScalar(scale);
      return grp;
    };

    const tablets = [
      { mesh: makeTablet(false, 1.05), basePos: new THREE.Vector3(-2.0, 0.95, 0.55), speed: 1.2, offset: 0 },
      { mesh: makeTablet(true, 0.85), basePos: new THREE.Vector3(2.05, -0.75, 0.4), speed: 1.4, offset: 1.6 },
      { mesh: makeTablet(false, 0.78), basePos: new THREE.Vector3(1.85, 1.25, -0.6), speed: 1.1, offset: 3.1 },
      { mesh: makeTablet(true, 0.68), basePos: new THREE.Vector3(-1.75, -1.15, -0.35), speed: 1.35, offset: 4.5 },
    ];
    tablets.forEach((tb) => {
      tb.mesh.position.copy(tb.basePos);
      rootGroup.add(tb.mesh);
    });

    // === 3D FLOATING MEDICAL CROSS (+) ===
    const crossGroup = new THREE.Group();
    const barGeo = track(new THREE.BoxGeometry(0.16, 0.52, 0.14));
    const crossMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f9d8a,
        roughness: 0.2,
        clearcoat: 0.9,
        emissive: 0x0b7d6e,
        emissiveIntensity: 0.22,
      })
    );
    const vBar = new THREE.Mesh(barGeo, crossMat);
    const hBar = new THREE.Mesh(barGeo, crossMat);
    hBar.rotation.z = Math.PI * 0.5;
    crossGroup.add(vBar, hBar);
    crossGroup.position.set(-1.35, 1.55, 0.9);
    crossGroup.scale.setScalar(0.85);
    rootGroup.add(crossGroup);

    // Subtle floating cross 2 (Navy)
    const crossGroup2 = new THREE.Group();
    const crossNavyMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x142d4e,
        roughness: 0.3,
        clearcoat: 0.7,
      })
    );
    const vBar2 = new THREE.Mesh(barGeo, crossNavyMat);
    const hBar2 = new THREE.Mesh(barGeo, crossNavyMat);
    hBar2.rotation.z = Math.PI * 0.5;
    crossGroup2.add(vBar2, hBar2);
    crossGroup2.position.set(1.55, -1.45, 0.7);
    crossGroup2.scale.setScalar(0.55);
    rootGroup.add(crossGroup2);

    // Subtle ambient healing particles
    const particleCount = 64;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particlesGeo = track(new THREE.BufferGeometry());
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particlesMat = track(
      new THREE.PointsMaterial({
        color: 0x0f9d8a,
        size: 0.045,
        transparent: true,
        opacity: 0.5,
      })
    );
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetX = ny * 0.22;
      targetY = nx * 0.32;
    };
    window.addEventListener("mousemove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle float & spin of main medicine capsule
        capsuleGroup.position.y = Math.sin(t * 1.45) * 0.16;
        capsuleGroup.rotation.y = t * 0.55;
        capsuleGroup.rotation.z = -Math.PI * 0.19 + Math.sin(t * 0.9) * 0.05;

        // Holographic verification ring sweeping up and down the capsule
        const scanY = Math.sin(t * 1.8) * 1.65;
        scanRing.position.y = scanY;
        scanGlow.position.y = scanY;
        const pulseScale = 0.94 + Math.cos(t * 1.8) * 0.07;
        scanRing.scale.set(pulseScale, pulseScale, 1);
        scanGlow.scale.set(pulseScale, pulseScale, 1);

        // Orbit rings gentle drift
        orbit1.rotation.z = t * 0.18;
        orbit2.rotation.z = -t * 0.14;

        // Floating tablets
        tablets.forEach((tb) => {
          tb.mesh.position.y = tb.basePos.y + Math.sin(t * tb.speed + tb.offset) * 0.22;
          tb.mesh.rotation.x = t * 0.55 + tb.offset;
          tb.mesh.rotation.z = t * 0.35 + tb.offset;
        });

        // Floating medical crosses
        crossGroup.position.y = 1.55 + Math.sin(t * 1.5 + 0.8) * 0.14;
        crossGroup.rotation.y = t * 0.65;
        crossGroup2.position.y = -1.45 + Math.sin(t * 1.3 + 2.4) * 0.12;
        crossGroup2.rotation.y = -t * 0.55;

        particles.rotation.y = t * 0.05;
      }

      // Smooth mouse parallax
      rootGroup.rotation.x += (targetX - rootGroup.rotation.x) * 0.05;
      rootGroup.rotation.y += (targetY - rootGroup.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      disposables.forEach((d) => d.dispose());
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[300px] w-full sm:h-[360px] lg:h-[400px]"
      aria-label="3D Medicine Capsule Verification Animation"
    />
  );
}
