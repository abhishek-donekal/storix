"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ─────────────────────────────────────────────
   Scroll-driven Three.js background scene.
   Phone model built from primitives + real
   product image textures. No external assets.
───────────────────────────────────────────── */

export function ScrollCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    /* ── Scene ── */
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080a0d, 0.08);

    /* ── Camera ── */
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    /* ── Lights ── */
    const ambient = new THREE.AmbientLight(0x1a2a4a, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe85d04, 2.5);   // warm orange key
    keyLight.position.set(3, 4, 3);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x1d6ef5, 4, 12);       // blue rim
    rimLight.position.set(-3, 1, 2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x4fc3f7, 1.5, 10);    // cool fill
    fillLight.position.set(0, -3, 3);
    scene.add(fillLight);

    /* ── Phone body geometry ── */
    const phoneW = 1.15, phoneH = 2.4, phoneD = 0.13;
    const bodyGeo = new THREE.BoxGeometry(phoneW, phoneH, phoneD, 1, 1, 1);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.6,
      roughness: 0.35,
    });

    /* Screen face — load real product image as texture */
    const loader = new THREE.TextureLoader();
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.1,
      roughness: 0.05,
      emissive: new THREE.Color(0x0a1628),
      emissiveIntensity: 0.4,
    });
    loader.load(
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_front.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        screenMat.map = tex;
        screenMat.emissiveMap = tex;
        screenMat.emissiveIntensity = 0.15;
        screenMat.needsUpdate = true;
      }
    );

    /* Back face */
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.5,
      roughness: 0.4,
    });
    loader.load(
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_back-1-800x1525.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        backMat.map = tex;
        backMat.needsUpdate = true;
      }
    );

    /* MaterialIndex order for BoxGeometry: +X, -X, +Y, -Y, +Z(front), -Z(back) */
    const phoneMats = [bodyMat, bodyMat, bodyMat, bodyMat, screenMat, backMat];
    const phone = new THREE.Mesh(bodyGeo, phoneMats);
    phone.castShadow = true;
    phone.receiveShadow = true;
    scene.add(phone);

    /* ── Bezel / frame ring ── */
    const bezelGeo = new THREE.BoxGeometry(phoneW + 0.04, phoneH + 0.04, phoneD + 0.01);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      metalness: 0.8,
      roughness: 0.25,
    });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.z = -0.005;
    phone.add(bezel);

    /* ── Camera bump (back) ── */
    const camBumpGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.06, 32);
    const camBumpMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, metalness: 0.9, roughness: 0.2 });
    const camBump = new THREE.Mesh(camBumpGeo, camBumpMat);
    camBump.rotation.x = Math.PI / 2;
    camBump.position.set(0.3, 0.7, -(phoneD / 2 + 0.03));
    phone.add(camBump);

    /* Lens ring */
    const lensGeo = new THREE.TorusGeometry(0.1, 0.015, 16, 32);
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x1d6ef5, emissive: new THREE.Color(0x1d6ef5), emissiveIntensity: 0.4, metalness: 0.9, roughness: 0.1 });
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.copy(camBump.position);
    lens.position.z -= 0.02;
    lens.rotation.x = Math.PI / 2;
    phone.add(lens);

    /* ── Particles ── */
    const PARTICLE_COUNT = 320;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 3.5 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      /* Alternate blue / orange particles */
      const t = Math.random();
      colors[i * 3]     = t < 0.6 ? 0.11 : 0.91;
      colors[i * 3 + 1] = t < 0.6 ? 0.43 : 0.36;
      colors[i * 3 + 2] = t < 0.6 ? 0.96 : 0.02;

      sizes[i] = Math.random() * 2.5 + 0.5;
    }

    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    partGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    partGeo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const partMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    /* ── Scroll state ── */
    let scrollProgress = 0; // 0 → 1

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ── Resize ── */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    /* ── RAF animate loop ── */
    let rafId: number;
    let lerpedScroll = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      /* Lerp scroll for buttery transitions */
      lerpedScroll += (scrollProgress - lerpedScroll) * 0.07;
      const s = lerpedScroll; // convenience alias 0→1

      /* ── Section keyframes driven by scroll ── */

      /* 0→0.25: intro — phone enters from slight below, faces forward */
      /* 0.25→0.5: tilt to show back face */
      /* 0.5→0.75: camera orbits left, dramatic tilt */
      /* 0.75→1: phone centers, strong glow, CTA mood */

      const rotY = Math.PI * (
        s < 0.25 ? THREE.MathUtils.lerp(0.15,  0,     s / 0.25) :
        s < 0.50 ? THREE.MathUtils.lerp(0,      Math.PI * 0.9, (s - 0.25) / 0.25) :
        s < 0.75 ? THREE.MathUtils.lerp(Math.PI * 0.9, Math.PI * 1.2, (s - 0.5) / 0.25) :
                   THREE.MathUtils.lerp(Math.PI * 1.2, Math.PI * 2,   (s - 0.75) / 0.25)
      );

      const rotX = THREE.MathUtils.lerp(-0.18, 0.08, s) + Math.sin(elapsed * 0.5) * 0.018;

      phone.rotation.y = rotY;
      phone.rotation.x = rotX;

      /* Subtle float */
      phone.position.y = Math.sin(elapsed * 0.7) * 0.06;

      /* Camera position */
      const camZ = THREE.MathUtils.lerp(6.5, 4.5, s);
      const camX = THREE.MathUtils.lerp(0, -0.6, Math.sin(s * Math.PI));
      camera.position.x += (camX - camera.position.x) * 0.05;
      camera.position.z += (camZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, 0);

      /* Lighting mood shifts with scroll */
      keyLight.intensity  = THREE.MathUtils.lerp(2.5, 4.0, s);
      keyLight.color.setHSL(
        THREE.MathUtils.lerp(0.06, 0.58, s), // orange → blue
        1,
        0.55
      );
      rimLight.intensity  = THREE.MathUtils.lerp(4.0, 7.0, s);
      rimLight.color.setHSL(
        THREE.MathUtils.lerp(0.58, 0.12, s), // blue → warm
        1,
        0.55
      );

      /* Particle rotation */
      particles.rotation.y = elapsed * 0.04 + s * 0.8;
      particles.rotation.x = elapsed * 0.02 + s * 0.3;
      partMat.opacity = THREE.MathUtils.lerp(0.5, 0.85, s);

      /* Lens glow pulses */
      lensMat.emissiveIntensity = 0.4 + Math.sin(elapsed * 2) * 0.2 + s * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
}
