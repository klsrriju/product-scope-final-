import React, { useRef, useEffect } from "react";
import * as THREE from "three";

export default function Orb({ phase = "startup", className = "" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let scene, renderer, camera, sphere, parent, pLight, sLight, ambient, hemi;
    let rafId;
    let isDestroyed = false;

    function resize() {
      if (!renderer || !camera || !mount) return;
      const width = mount.clientWidth || 400;
      const height = mount.clientHeight || 400;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    const initTimeout = setTimeout(() => {
      if (isDestroyed) return;

      scene = new THREE.Scene();
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(window.devicePixelRatio || 1);
      renderer.setSize(mount.clientWidth || 400, mount.clientHeight || 400);
      renderer.outputEncoding = THREE.sRGBEncoding;
      mount.appendChild(renderer.domElement);

      camera = new THREE.PerspectiveCamera(45, (mount.clientWidth || 400) / (mount.clientHeight || 400), 0.1, 100);
      camera.position.z = 2.6;

      // Sphere
      const geometry = new THREE.SphereGeometry(0.9, 64, 64);
      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.35,
        metalness: 0.05,
        emissiveIntensity: 0.2,
      });
      sphere = new THREE.Mesh(geometry, material);
      scene.add(sphere);

      // Lights (colored to match phases)
      const primaryColor = phase === "hackathon" ? 0xff1744 : 0x6d5dfb;
      const secondaryColor = phase === "hackathon" ? 0xff8a3d : 0x00c2ff;

      pLight = new THREE.PointLight(primaryColor, 1.3, 10);
      pLight.position.set(2.2, 1.5, 2.5);
      scene.add(pLight);

      sLight = new THREE.PointLight(secondaryColor, 0.9, 10);
      sLight.position.set(-1.8, -1.2, 2.0);
      scene.add(sLight);

      ambient = new THREE.AmbientLight(0x101010, 1.0);
      scene.add(ambient);

      // subtle rim using hemisphere light
      hemi = new THREE.HemisphereLight(0xffffff, 0x080820, 0.05);
      scene.add(hemi);

      // Postioning helper
      parent = new THREE.Object3D();
      parent.add(sphere);
      scene.add(parent);

      const start = Date.now();
      function animate() {
        if (isDestroyed) return;
        const t = (Date.now() - start) * 0.001;
        // slow rotations
        parent.rotation.y = t * 0.2;
        parent.rotation.x = Math.sin(t * 0.3) * 0.06;
        // light subtle orbits
        pLight.position.x = Math.cos(t * 0.6) * 2.2;
        pLight.position.y = Math.sin(t * 0.5) * 1.6;
        sLight.position.x = Math.sin(t * 0.4) * -1.8;
        sLight.position.y = Math.cos(t * 0.55) * -1.2;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      }

      resize();
      animate();
    }, 20);

    window.addEventListener("resize", resize);

    return () => {
      isDestroyed = true;
      clearTimeout(initTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      
      // Defer the heavy WebGL unmount disposal to avoid blocking React routing transitions
      setTimeout(() => {
        try {
          if (renderer && renderer.domElement && mount) {
            mount.removeChild(renderer.domElement);
          }
        } catch (e) {
          // ignore
        }
        if (scene) {
          scene.traverse((o) => {
            if (o.geometry) o.geometry.dispose();
            if (o.material) {
              if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
              else o.material.dispose();
            }
          });
        }
        if (renderer) renderer.dispose();
      }, 0);
    };
  }, [phase]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ width: "100%", height: "100%", minHeight: 200 }}
      data-testid="orb-container"
    />
  );
}
