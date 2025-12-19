import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";

import SectionPhilosophy from "../components/SectionPhilosophy";
import SectionWhoWeWorkWith from "../components/SectionWhoWeWorkWith";
import SectionHowWeWork from "../components/SectionHowWeWork";

import TinyPlanetFloat from "../components/TinyPlanetFloat";
import SectionImpactArc from "../components/SectionImpactArc";
import SectionSplitReveal from "../components/SectionSplitReveal";
import Footer from "../components/Footer";
import { motion, useScroll, useTransform } from "framer-motion";
import fallingImg from "../assets/img/Screenshot_2025-12-19_185202-removebg-preview.png";



// 3D
import { Canvas } from "@react-three/fiber";
import { Float, Environment, OrbitControls, useGLTF } from "@react-three/drei";

function GLBModel() {
  const { scene } = useGLTF("/img/cute-skeleton-mage-character-2439.glb");
  return <primitive object={scene} scale={2.4} position={[0, -0.8, 0]} />;
}
useGLTF.preload("/img/cute-skeleton-mage-character-2439.glb");

function HeroModelToggle() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setShow(window.scrollY < 240);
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
      className="pointer-events-none absolute inset-x-0 bottom-[90px] z-[60] flex justify-center"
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

          <Float speed={1.0} rotationIntensity={0.35} floatIntensity={0.45}>
            <GLBModel />
          </Float>

          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>
    </div>
  );
}

function FallingBrandElement() {
  const { scrollYProgress } = useScroll();

  // Vertical fall
  const y = useTransform(scrollYProgress, [0, 0.6], [-135, 900]);

  // Slight drift to right
  const x = useTransform(scrollYProgress, [0, 0.6], [-150, 180]);

  // Gentle rotation
  const rotate = useTransform(scrollYProgress, [0, 0.6], [-18, 24]);

  // Fade slightly as it goes down
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.6], [1, 1, 0.25]);

  return (
    <motion.img
      src={fallingImg}
      alt="Brand accent"
      className="pointer-events-none fixed left-6 top-6 z-[55] w-[120px] sm:w-[160px] md:w-[180px]"
      style={{
        x,
        y,
        rotate,
        opacity,
        willChange: "transform",
      }}
    />
  );
}

export default function Home() {
  const titleRef = useRef(null);
  const [motion, setMotion] = useState({ s: 0.86, y: 26, r: -1.5 });

  useEffect(() => {
    let raf = 0;
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;

        const el = titleRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;

        const progress = clamp(1 - rect.top / (vh * 0.75), 0, 1);

        setMotion({
          s: 0.86 + progress * 0.28,
          y: 26 - progress * 26,
          r: -1.5 + progress * 1.5,
        });
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
        <main className="relative bg-white font-mont">
  <FallingBrandElement />

      {/* ✅ ONE GLOBAL BACKGROUND FOR ALL WHITE SECTIONS (continuity) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-60 top-[-140px] h-[760px] w-[760px] rounded-full bg-brand-violet/10 blur-[190px]" />
        <div className="absolute right-[-340px] top-[-220px] h-[820px] w-[820px] rounded-full bg-brand-magenta/10 blur-[210px]" />
        <div className="absolute left-[35%] top-[35%] h-[860px] w-[860px] rounded-full bg-brand-navy/10 blur-[220px]" />
      </div>

      {/* ================= HERO (black) ================= */}
      <section className="relative z-10 min-h-[130vh] overflow-visible bg-black text-white">
        {/* hero glow */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[120px]" />
          <div className="absolute right-[-220px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta blur-[140px]" />
          <div className="absolute left-[35%] top-[55%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[140px]" />
        </div>

        {/* angled shape */}
        <div
          className="pointer-events-none absolute left-[-8%] top-[42%] z-0 h-[520px] w-[820px] -translate-y-1/2 rotate-[-12deg] rounded-[48px] opacity-90"
          style={{
            background:
              "linear-gradient(135deg, rgba(194,24,139,0.95) 0%, rgba(94,53,177,0.65) 45%, rgba(0,78,146,0.9) 100%)",
            clipPath: "polygon(0% 65%, 74% 14%, 100% 34%, 26% 86%)",
          }}
        />

        <Container className="relative z-10 pt-24 pb-16">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            {/* LEFT */}
            <div className="lg:col-span-8">
              <Reveal delay={0}>
                <div className="mb-4 inline-flex items-center gap-2 text-xs tracking-wide text-white/70">
                  Founder-led • No shortcuts • Reputation-safe growth
                </div>
              </Reveal>

              <Reveal delay={90}>
                <h1
                  ref={titleRef}
                  className="mt-24 select-none text-[44px] font-bold leading-[0.92] tracking-tight sm:text-[76px] md:text-[92px] lg:text-[108px] xl:text-[132px]"
                  style={{
                    transform: `translateY(${motion.y}px) rotate(${motion.r}deg) scale(${motion.s})`,
                    transformOrigin: "left bottom",
                    transition: "transform 140ms ease-out",
                    willChange: "transform",
                  }}
                >
                  BRAND <span className="text-white">IGNITE</span>
                </h1>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-4 text-sm font-normal tracking-[0.22em] text-white/70 sm:text-base">
                  BRANDING &amp; GROWTH PARTNERS
                </div>
              </Reveal>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-4 lg:pb-6">
              <Reveal delay={240}>
                <p className="max-w-md text-sm leading-7 text-white/75 sm:text-base">
                  Brand-Ignite partners with founders and leadership teams to
                  build credibility, authority, and long-term growth — without
                  shortcuts, hype, or reputational risk.
                </p>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <NavLink
                    to="/solutions"
                    className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-bold text-black hover:opacity-90"
                  >
                    Explore More
                  </NavLink>

                  <NavLink
                    to="/contact"
                    className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-center text-sm font-bold text-white hover:bg-white/15"
                  >
                    Book a Call
                  </NavLink>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="h-[45vh]" />
        </Container>

        <HeroModelToggle />
        <TinyPlanetFloat />
      </section>

      {/* ✅ WHITE SECTIONS (transparent bg + overlap for continuity) */}
      <SectionPhilosophy />
      <SectionWhoWeWorkWith />
      <SectionHowWeWork />
      <SectionSplitReveal />

      <SectionImpactArc />
           <Footer />


    </main>
  );
}
