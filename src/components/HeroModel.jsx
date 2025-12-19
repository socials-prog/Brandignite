import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Environment, OrbitControls, useGLTF } from "@react-three/drei";

function Model() {
  const { scene } = useGLTF("/img/cute-skeleton-mage-character-2439.glb");
  return <primitive object={scene} scale={2.4} position={[0, -0.8, 0]} />;
}

export default function HeroModel() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;

        // ✅ visible only near the top
        // change 220 to control when it vanishes
        setShow(window.scrollY < 220);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[90px] z-[9999] flex justify-center"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0px)" : "translateY(12px)",
        transition: "opacity 260ms ease, transform 260ms ease",
        willChange: "opacity, transform",
      }}
    >
      <div className="h-[320px] w-[560px] sm:h-[360px] sm:w-[680px]">
        <Canvas camera={{ position: [0, 1.4, 4], fov: 42 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 5, 2]} intensity={1.3} />
          <Environment preset="city" />

          {/* subtle float only, no zoom */}
          <Float speed={1.0} rotationIntensity={0.35} floatIntensity={0.45}>
            <Model />
          </Float>

          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>
    </div>
  );
}

useGLTF.preload("/img/cute-skeleton-mage-character-2439.glb");
