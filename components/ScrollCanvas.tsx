"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ScrollCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    /* ── Renderer ── */
    const W = window.innerWidth;
    const H = window.innerHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
    camera.position.set(0, 0, 7);

    /* ══════════════════════════════════
       LIGHTS — cranked way up
    ══════════════════════════════════ */
    scene.add(new THREE.AmbientLight(0x1a2a5a, 1.2));

    const keyLight = new THREE.DirectionalLight(0xff6a00, 8);
    keyLight.position.set(4, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x1d6ef5, 20, 18);
    rimLight.position.set(-4, 1, 3);
    scene.add(rimLight);

    const topLight = new THREE.PointLight(0x00cfff, 12, 12);
    topLight.position.set(0, 5, 2);
    scene.add(topLight);

    const backLight = new THREE.PointLight(0xff4400, 10, 10);
    backLight.position.set(3, -2, -3);
    scene.add(backLight);

    /* ══════════════════════════════════
       PHONE MESH
       Positioned right-of-center so it's
       visible beside the content column
    ══════════════════════════════════ */
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(2.4, 0, 0); // right half of viewport
    scene.add(phoneGroup);

    /* Body */
    const bodyGeo = new THREE.BoxGeometry(1.3, 2.7, 0.14);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c1c,
      metalness: 0.85,
      roughness: 0.2,
      emissive: new THREE.Color(0x050510),
      emissiveIntensity: 1,
    });

    /* Screen texture */
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x080818,
      metalness: 0.1,
      roughness: 0.05,
      emissive: new THREE.Color(0x0a1840),
      emissiveIntensity: 2,
    });
    const loader = new THREE.TextureLoader();
    loader.crossOrigin = "anonymous";
    loader.load(
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_front.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        screenMat.map = tex;
        screenMat.emissiveMap = tex;
        screenMat.emissiveIntensity = 0.6;
        screenMat.needsUpdate = true;
      }
    );

    /* Back texture */
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x121212,
      metalness: 0.8,
      roughness: 0.25,
    });
    loader.load(
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_back-1-800x1525.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        backMat.map = tex;
        backMat.needsUpdate = true;
      }
    );

    /* +X, -X, +Y, -Y, +Z(screen/front), -Z(back) */
    const phone = new THREE.Mesh(bodyGeo, [bodyMat, bodyMat, bodyMat, bodyMat, screenMat, backMat]);
    phone.castShadow = true;
    phoneGroup.add(phone);

    /* Metallic bezel ring */
    const bezelGeo = new THREE.BoxGeometry(1.36, 2.76, 0.12);
    const bezelMat = new THREE.MeshStandardMaterial({ color: 0x2e2e2e, metalness: 0.95, roughness: 0.15 });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.z = -0.01;
    phoneGroup.add(bezel);

    /* Camera module bump */
    const bumpGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.07, 32);
    const bumpMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.95, roughness: 0.1 });
    const bump = new THREE.Mesh(bumpGeo, bumpMat);
    bump.rotation.x = Math.PI / 2;
    bump.position.set(0.33, 0.82, -0.1);
    phoneGroup.add(bump);

    /* Glowing lens ring */
    const lensRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.018, 16, 64),
      new THREE.MeshStandardMaterial({
        color: 0x1d6ef5,
        emissive: new THREE.Color(0x1d6ef5),
        emissiveIntensity: 5,
        metalness: 0.9,
        roughness: 0.05,
      })
    );
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.copy(bump.position);
    lensRing.position.z -= 0.01;
    phoneGroup.add(lensRing);

    /* ══════════════════════════════════
       GLOW HALO — sprite behind phone
    ══════════════════════════════════ */
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = glowCanvas.height = 256;
    const ctx = glowCanvas.getContext("2d")!;
    const grd = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0,   "rgba(29,110,245,0.55)");
    grd.addColorStop(0.4, "rgba(29,110,245,0.18)");
    grd.addColorStop(1,   "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);

    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 8),
      new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.position.z = -0.5;
    phoneGroup.add(halo);

    /* Orange glow on key-light side */
    const glowCanvas2 = document.createElement("canvas");
    glowCanvas2.width = glowCanvas2.height = 256;
    const ctx2 = glowCanvas2.getContext("2d")!;
    const grd2 = ctx2.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd2.addColorStop(0,   "rgba(232,93,4,0.45)");
    grd2.addColorStop(0.5, "rgba(232,93,4,0.10)");
    grd2.addColorStop(1,   "rgba(0,0,0,0)");
    ctx2.fillStyle = grd2;
    ctx2.fillRect(0, 0, 256, 256);
    const halo2 = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 6),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(glowCanvas2),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo2.position.set(1.2, -0.5, -0.6);
    phoneGroup.add(halo2);

    /* ══════════════════════════════════
       PARTICLES
    ══════════════════════════════════ */
    const COUNT = 500;
    const pos   = new Float32Array(COUNT * 3);
    const col   = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      /* Spread across full viewport width */
      pos[i * 3]     = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;

      const t = Math.random();
      if (t < 0.5) {
        col[i*3]=0.11; col[i*3+1]=0.43; col[i*3+2]=0.96; // blue
      } else if (t < 0.8) {
        col[i*3]=0.91; col[i*3+1]=0.36; col[i*3+2]=0.02; // orange
      } else {
        col[i*3]=1;    col[i*3+1]=1;    col[i*3+2]=1;     // white
      }
    }

    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    partGeo.setAttribute("color",    new THREE.BufferAttribute(col, 3));

    const partMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(partGeo, partMat));

    /* ══════════════════════════════════
       FLOATING RINGS (decorative)
    ══════════════════════════════════ */
    const rings: THREE.Mesh[] = [];
    [[0, 0, -1, 2.5, 0.03], [0.5, 0.3, -1.5, 1.8, 0.025], [-0.3, -0.4, -2, 3.2, 0.02]].forEach(
      ([x, y, z, r, t]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, t, 16, 80),
          new THREE.MeshBasicMaterial({
            color: 0x1d6ef5,
            transparent: true,
            opacity: 0.18,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        ring.position.set(x, y, z);
        scene.add(ring);
        rings.push(ring);
      }
    );

    /* ── Scroll ── */
    let scrollProgress = 0;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ── Resize ── */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    /* ── RAF loop ── */
    let rafId: number;
    let lerped = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      lerped += (scrollProgress - lerped) * 0.07;
      const s = lerped;

      /* Phone rotation — clear keyframed spin */
      phone.rotation.y = THREE.MathUtils.lerp(-0.3, Math.PI * 2, s);
      phone.rotation.x = Math.sin(t * 0.6) * 0.05 + THREE.MathUtils.lerp(0.1, -0.1, s);

      /* Gentle float */
      phoneGroup.position.y = Math.sin(t * 0.8) * 0.12;

      /* Phone drifts left as user scrolls (parallax) */
      phoneGroup.position.x = THREE.MathUtils.lerp(2.4, 0.8, s);

      /* Camera */
      camera.position.z = THREE.MathUtils.lerp(7, 5.5, s);
      camera.position.x = THREE.MathUtils.lerp(0, -0.4, s);
      camera.lookAt(THREE.MathUtils.lerp(1.5, 0, s), 0, 0);

      /* Light mood shift */
      keyLight.color.setHSL(THREE.MathUtils.lerp(0.07, 0.58, s), 1, 0.55);
      keyLight.intensity  = THREE.MathUtils.lerp(8, 12, s);
      rimLight.color.setHSL(THREE.MathUtils.lerp(0.58, 0.1, s), 1, 0.6);
      rimLight.intensity  = THREE.MathUtils.lerp(20, 30, s);

      /* Halo pulse */
      const pulse = 1 + Math.sin(t * 1.8) * 0.12;
      halo.scale.set(pulse, pulse, 1);
      halo2.material.opacity = 0.85 + Math.sin(t * 2.2) * 0.15;

      /* Lens glow */
      (lensRing.material as THREE.MeshStandardMaterial).emissiveIntensity =
        4 + Math.sin(t * 3) * 1.5 + s * 3;

      /* Rings spin */
      rings.forEach((r, i) => {
        r.rotation.x = t * (0.15 + i * 0.05);
        r.rotation.y = t * (0.1 + i * 0.04);
        (r.material as THREE.MeshBasicMaterial).opacity = 0.12 + Math.sin(t + i) * 0.06 + s * 0.08;
      });

      /* Particles drift */
      partGeo.attributes.position.array.forEach((_, i) => {
        if (i % 3 === 1) {
          (partGeo.attributes.position.array as Float32Array)[i] += 0.001;
          if ((partGeo.attributes.position.array as Float32Array)[i] > 7)
            (partGeo.attributes.position.array as Float32Array)[i] = -7;
        }
      });
      partGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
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
