import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

interface DeckSculptureProps {
  progress?: MotionValue<number>;
  animate?: boolean;
}

export function DeckSculpture({
  progress,
  animate = true,
}: DeckSculptureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let frameId = 0;
    let baseScale = 1;
    let pivot: THREE.Group | null = null;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 7.1);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);

    scene.add(new THREE.HemisphereLight(0xf7f4e9, 0x222718, 2.25));

    const keyLight = new THREE.DirectionalLight(0xfff9e9, 3.2);
    keyLight.position.set(3.5, 5, 6);
    scene.add(keyLight);

    const limeLight = new THREE.PointLight(0xd9f65a, 14, 11, 2);
    limeLight.position.set(-3.2, -1.2, 2.2);
    scene.add(limeLight);

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const unsubscribe = progress?.on("change", value => {
      progressRef.current = value;
    });

    new GLTFLoader().load(
      "/models/decksy-human-figure-editorial.glb",
      gltf => {
        if (disposed) return;
        const model = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());
        const longestSide = Math.max(size.x, size.y, size.z, 0.001);
        model.position.sub(center);

        pivot = new THREE.Group();
        pivot.add(model);
        baseScale = 2.8 / longestSide;
        pivot.scale.setScalar(baseScale);
        scene.add(pivot);
        setLoaded(true);
      },
      undefined,
      () => {
        if (!disposed) setLoaded(false);
      }
    );

    const render = () => {
      if (disposed) return;
      if (pivot) {
        const amount = animate ? Math.max(0, Math.min(1, progressRef.current)) : 0;
        const reveal = animate ? Math.sin(Math.PI * amount) : 0;
        pivot.rotation.y = animate ? -0.42 + amount * Math.PI * 2.8 : -0.36;
        pivot.rotation.x = 0.12 + (animate ? Math.sin(amount * Math.PI * 2) * 0.17 : 0);
        pivot.rotation.z = animate ? Math.sin(amount * Math.PI * 2) * 0.055 : 0;
        pivot.position.y = animate ? Math.sin(amount * Math.PI * 3) * 0.14 : 0;
        pivot.position.z = reveal * 0.24;
        pivot.scale.setScalar(baseScale * (1 + reveal * 0.08));
      }
      renderer.render(scene, camera);
      if (animate) frameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      disposed = true;
      unsubscribe?.();
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach(material => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [animate, progress]);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div
        className={`absolute left-1/2 top-1/2 h-[74%] w-[58%] min-w-[180px] max-w-[360px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${loaded ? "opacity-0" : "opacity-100"}`}
      >
        <div className="absolute left-1/2 top-[2%] h-[19%] w-[20%] -translate-x-1/2 rounded-full border border-white/20 bg-[#f3f0e5]/70 shadow-[0_0_45px_rgba(217,246,90,0.16)]" />
        <div className="absolute left-1/2 top-[20%] h-[7%] w-[11%] -translate-x-1/2 rounded-sm bg-[#f3f0e5]/65" />
        <div className="absolute left-1/2 top-[25%] h-[34%] w-[30%] -translate-x-1/2 rounded-[40%_40%_22%_22%] border border-white/20 bg-[#4e5a3b]/85 shadow-[0_22px_60px_-30px_rgba(0,0,0,0.8)]" />
        <div className="absolute left-[6%] top-[29%] h-[9%] w-[88%] rounded-full bg-[#f3f0e5]/75 shadow-[0_0_30px_rgba(217,246,90,0.12)]" />
        <div className="absolute left-[32%] top-[55%] h-[42%] w-[13%] rounded-full bg-[#f3f0e5]/75" />
        <div className="absolute right-[32%] top-[55%] h-[42%] w-[13%] rounded-full bg-[#f3f0e5]/75" />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
