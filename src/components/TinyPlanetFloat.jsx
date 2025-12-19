import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Environment, OrbitControls, useGLTF } from "@react-three/drei";

function PlanetModel() {
  const { scene } = useGLTF("/img/tinyplanet-2829.glb");
  return (
    <primitive
      object={scene}
      scale={1.7}
      position={[0, -0.35, 0]} // ✅ push model DOWN so head doesn't touch top
    />
  );
}

export default function TinyPlanetFloat() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setShow(window.scrollY < 260);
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
className="pointer-events-none absolute -left-6 top-[58%] z-[9999] hidden -translate-y-1/2 md:block"
      style={{
        opacity: show ? 1 : 0,
        transform: show
          ? "translateY(-50%) translateX(0px)"
          : "translateY(-50%) translateX(-10px)",
        transition: "opacity 260ms ease, transform 260ms ease",
        willChange: "opacity, transform",
      }}
    >
      {/* ✅ Give MORE height so nothing clips */}
      <div className="h-[320px] w-[260px] sm:h-[360px] sm:w-[300px] overflow-visible">
        <Canvas
          camera={{ position: [0, 1.25, 3.4], fov: 45 }}
          style={{ overflow: "visible" }}
        >
          <ambientLight intensity={0.95} />
          <directionalLight position={[3, 4, 2]} intensity={1.2} />
          <Environment preset="city" />

          {/* ✅ Reduce floatIntensity so it doesn't bounce into top */}
          <Float speed={0.9} rotationIntensity={0.8} floatIntensity={0.25}>
            <PlanetModel />
          </Float>

          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>
    </div>
  );
}

useGLTF.preload("/img/tinyplanet-2829.glb");
