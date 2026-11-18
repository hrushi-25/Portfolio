"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface SylvaCanvasProps {
  particleCount?: number;
  interactive?: boolean;
}

export default function SylvaCanvas({
  particleCount = 900,
  interactive = true,
}: SylvaCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // SCENE & RENDERER
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020a06, 0.028);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 4, 18);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x020a06, 0.85);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0x062817, 1.8);
    scene.add(ambientLight);

    const cursorLight = new THREE.PointLight(0x10b981, 5, 25);
    cursorLight.position.set(0, 4, 10);
    scene.add(cursorLight);

    const bioGlowLight = new THREE.PointLight(0x34d399, 3, 30);
    bioGlowLight.position.set(-8, -2, 5);
    scene.add(bioGlowLight);

    const goldAccentLight = new THREE.PointLight(0xa3e635, 2, 20);
    goldAccentLight.position.set(8, 6, 8);
    scene.add(goldAccentLight);

    // 1. LIVING BOTANICAL WAVE SURFACE (Terrain / Organic Mesh)
    const waveGeo = new THREE.PlaneGeometry(65, 45, 70, 50);
    waveGeo.rotateX(-Math.PI / 2.3);

    // Store base positions for organic oscillation
    const posAttr = waveGeo.attributes.position;
    const originalPositions = posAttr.array.slice();

    const waveMat = new THREE.MeshStandardMaterial({
      color: 0x052e18,
      emissive: 0x02190c,
      roughness: 0.65,
      metalness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.set(0, -6, 0);
    scene.add(waveMesh);

    // 2. SECOND COMPLEMENTARY SOLID WAVE FOR DEPTH
    const depthWaveMat = new THREE.MeshStandardMaterial({
      color: 0x03170b,
      roughness: 0.9,
      metalness: 0.1,
      transparent: true,
      opacity: 0.6,
    });
    const depthWaveMesh = new THREE.Mesh(waveGeo, depthWaveMat);
    depthWaveMesh.position.set(0, -6.1, 0);
    scene.add(depthWaveMesh);

    // 3. BIOLUMINESCENT SPORES & FIREFLIES (Points System)
    const sporeGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const basePositions: { x: number; y: number; z: number; speed: number; phase: number }[] = [];

    const sporeColors = [
      new THREE.Color(0x10b981), // Emerald
      new THREE.Color(0x34d399), // Mint
      new THREE.Color(0x6ee7b7), // Sage
      new THREE.Color(0xa7f3d0), // Pale bioluminescent
      new THREE.Color(0x84cc16), // Chartreuse green
    ];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 45;
      const y = (Math.random() - 0.3) * 22;
      const z = (Math.random() - 0.5) * 35;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const col = sporeColors[Math.floor(Math.random() * sporeColors.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      scales[i] = Math.random() * 2.5 + 0.5;

      basePositions.push({
        x,
        y,
        z,
        speed: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }

    sporeGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sporeGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle sprite using canvas texture for soft glow
    const getParticleTexture = () => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.3, "rgba(52, 211, 153, 0.9)");
        grad.addColorStop(0.7, "rgba(16, 185, 129, 0.3)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(c);
    };

    const sporeMat = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      map: getParticleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    });

    const sporePoints = new THREE.Points(sporeGeo, sporeMat);
    scene.add(sporePoints);

    // MOUSE & CURSOR INTERACTION
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = nx;
      mouse.targetY = ny;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // ANIMATION LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Animate cursor light
      cursorLight.position.x = mouse.x * 12;
      cursorLight.position.y = mouse.y * 8 + 3;

      // Orbit bioGlow light
      bioGlowLight.position.x = Math.sin(elapsedTime * 0.4) * 14;
      bioGlowLight.position.z = Math.cos(elapsedTime * 0.4) * 8 + 4;

      // Subtle camera sway with mouse
      camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.03;
      camera.position.y += (4 + mouse.y * 1.5 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      // Animate Living Botanical Wave Mesh (undulation harmonics)
      const currentPos = waveGeo.attributes.position;
      const arr = currentPos.array as Float32Array;
      const count = arr.length / 3;

      for (let i = 0; i < count; i++) {
        const ox = originalPositions[i * 3];
        const oy = originalPositions[i * 3 + 1];

        // Wave formula blending two harmonic frequencies + mouse ripple
        const distFromCenter = Math.sqrt(ox * ox + oy * oy);
        const wave1 = Math.sin(ox * 0.15 + elapsedTime * 0.9) * Math.cos(oy * 0.18 + elapsedTime * 0.7) * 2.2;
        const wave2 = Math.sin(distFromCenter * 0.2 - elapsedTime * 1.2) * 1.1;

        // Subtle mouse displacement
        const mouseDist = Math.hypot(ox - mouse.x * 15, oy - mouse.y * 10);
        const mouseWave = Math.max(0, 3 - mouseDist * 0.25) * 0.8;

        arr[i * 3 + 2] = wave1 + wave2 + mouseWave;
      }
      currentPos.needsUpdate = true;

      // Animate Spores / Fireflies
      const sporePosArr = sporeGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const base = basePositions[i];
        const idx = i * 3;

        // Floating upward drift with harmonic lateral sway
        const phaseTime = elapsedTime * base.speed + base.phase;
        sporePosArr[idx] = base.x + Math.sin(phaseTime) * 1.2 + mouse.x * 0.8;
        sporePosArr[idx + 1] = base.y + Math.cos(phaseTime * 0.8) * 0.8 + ((elapsedTime * base.speed * 0.4) % 15) - 4;
        sporePosArr[idx + 2] = base.z + Math.sin(phaseTime * 0.6) * 1.4;
      }
      sporeGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      // Dispose resources
      waveGeo.dispose();
      waveMat.dispose();
      depthWaveMat.dispose();
      sporeGeo.dispose();
      sporeMat.dispose();
      renderer.dispose();
    };
  }, [particleCount, interactive]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-auto overflow-hidden select-none -z-0"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Botanical ambient gradient overlays for cinematic framing */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030906] via-transparent to-[#030906]/60 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-60" 
           style={{ background: 'radial-gradient(circle at 50% 50%, transparent 40%, #020805 100%)' }} />
    </div>
  );
}
