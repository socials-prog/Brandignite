// src/pages/Home.jsx
// ✅ Single OWL only (no duplicate)
// ✅ Orbit cluster CENTERED exactly (50% / 50%)
// ✅ Owl is LARGE and sits on top of orbit core
// ✅ When scroll reaches orbit level → owl fades out (and falling element fades out too)
// ✅ Safe clamp() sizing

import { NavLink } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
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
import owlImg from "../assets/img/owl.png";

/* =========================
   ✅ Shared: Orbit Level (center of hero)
   ========================= */
function getOrbitY() {
  // Orbit cluster is centered vertically in hero
  // Use viewport middle as orbit "level"
  return typeof window !== "undefined" ? window.innerHeight * 0.5 : 420;
}

/* =========================
   ✅ FALLING BRAND ELEMENT
   ========================= */
function FallingBrandElement() {
  const { scrollYProgress } = useScroll();
  const END = 0.12;

  // movement
  const y = useTransform(scrollYProgress, [0, END], [0, 520]);
  const x = useTransform(scrollYProgress, [0, END], [0, -170]);
  const rotate = useTransform(scrollYProgress, [0, END], [-14, 22]);
  const scale = useTransform(scrollYProgress, [0, END], [1, 0.92]);

  // fade exactly around orbit level
  const opacity = useTransform(scrollYProgress, (v) => {
    const t = Math.min(Math.max(v / END, 0), 1);
    const yNow = 520 * t;

    // Falling image starts at top-4 (~16px). We want it to fade near orbitY.
    const orbitY = getOrbitY();
    const targetY = orbitY - 80; // tweak: aligns with center core visually

    const startFade = targetY - 80;
    const endFade = targetY + 20;

    if (yNow < startFade) return 1;
    if (yNow > endFade) return 0;

    const p = (yNow - startFade) / (endFade - startFade);
    return 1 - p;
  });

  return (
    <motion.img
      src={fallingImg}
      alt="Brand accent"
      draggable={false}
      className="pointer-events-none fixed right-4 top-4 z-[90] drop-shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
      style={{
        x,
        y,
        rotate,
        opacity,
        scale,
        width: "clamp(92px, 10.5vw, 160px)",
        height: "auto",
        willChange: "transform, opacity",
      }}
    />
  );
}

/* =======================
   ✅ ORBIT (CENTER HERO)
   ======================= */
function OrbitCluster() {
  const ring1 = useMemo(() => ["Branding", "Marketing", "Strategy", "Content"], []);
  const ring2 = useMemo(() => ["Design", "Web", "Growth", "Performance"], []);
  const MASTER = 42;

  const { scrollYProgress } = useScroll();
  const END = 0.12;

  const owlOpacity = useTransform(scrollYProgress, (v) => {
    const t = Math.min(Math.max(v / END, 0), 1);
    const yNow = 520 * t;

    const orbitY = typeof window !== "undefined" ? window.innerHeight * 0.62 : 520; // ✅ match new down position
    const targetY = orbitY - 80;

    const startFade = targetY - 55;
    const endFade = targetY + 10;

    if (yNow < startFade) return 1;
    if (yNow > endFade) return 0;

    const p = (yNow - startFade) / (endFade - startFade);
    return 1 - p;
  });

  const owlScale = useTransform(scrollYProgress, (v) => {
    const t = Math.min(Math.max(v / END, 0), 1);
    return 1 + Math.sin(t * Math.PI) * 0.03;
  });

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[92%] -translate-x-1/2 -translate-y-1/2 z-[18]"
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute inset-0 rounded-full blur-[60px]"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.28), transparent 65%)",
        }}
      />

      <div className="relative isolate h-[360px] w-[360px] sm:h-[420px] sm:w-[420px]">
        {/* ✅ CENTER CORE + OWL (NOW PERFECTLY CENTERED) */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-[9999] grid place-items-center"
          style={{
            opacity: owlOpacity,
            scale: owlScale,
            x: "-50%",   // ✅ correct centering with framer
            y: "-50%",   // ✅ correct centering with framer
            willChange: "transform, opacity",
          }}
        >
          <div
            className="relative grid place-items-center rounded-full"
            style={{
              width: "clamp(170px, 16vw, 230px)",
              height: "clamp(170px, 16vw, 230px)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.20)",
              backdropFilter: "blur(12px)",
              boxShadow:
                "0 55px 150px rgba(0,0,0,0.75), inset 0 0 30px rgba(255,255,255,0.10)",
            }}
          >
            <div
              className="absolute inset-[-12px] rounded-full"
              style={{
                border: "1px solid rgba(255,255,255,0.14)",
                animation: "pulseRing 2.2s ease-in-out infinite",
              }}
            />

            <div className="absolute inset-0 rounded-full" style={{ overflow: "hidden" }}>
              <div
                className="absolute inset-[-30%]"
                style={{
                  background:
                    "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.18) 45%, transparent 60%)",
                  transform: "translateX(-40%) rotate(12deg)",
                  animation: "shimmerSweep 2.6s ease-in-out infinite",
                  opacity: 0.8,
                }}
              />
            </div>

            <div
              className="grid place-items-center rounded-full"
              style={{
                width: "84%",
                height: "84%",
                background:
                  "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.18), rgba(255,255,255,0.06) 45%, rgba(255,255,255,0) 75%)",
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <img
                src={owlImg}
                alt="Brand Owl"
                draggable={false}
                style={{
                  width: "clamp(105px, 9.5vw, 155px)",
                  height: "auto",
                  display: "block",
                  filter:
                    "brightness(1.55) contrast(1.25) drop-shadow(0 22px 70px rgba(0,0,0,0.9)) drop-shadow(0 0 18px rgba(255,255,255,0.18))",
                }}
              />
            </div>
          </div>

          <style>{`
            @keyframes shimmerSweep {
              0%   { transform: translateX(-55%) rotate(12deg); opacity: .0; }
              25%  { opacity: .65; }
              50%  { transform: translateX(25%) rotate(12deg); opacity: .85; }
              100% { transform: translateX(65%) rotate(12deg); opacity: .0; }
            }
            @keyframes pulseRing {
              0%   { transform: scale(1); opacity: .35; }
              50%  { transform: scale(1.04); opacity: .55; }
              100% { transform: scale(1); opacity: .35; }
            }
          `}</style>
        </motion.div>

        {/* RING 1 */}
        <div
          className="ring ring1"
          style={{
            ["--dur"]: `${MASTER}s`,
            ["--r"]: "140px",
            ["--start"]: "-32deg",
            ["--delay"]: `-${MASTER * 0.18}s`,
          }}
        >
          <div className="stroke stroke1" />
          {ring1.map((t, i) => (
            <div key={t} className="slot" style={{ ["--i"]: i, ["--n"]: ring1.length }}>
              <span className="chipWrap counter1">
                <span className="chip chip1">{t}</span>
              </span>
            </div>
          ))}
        </div>

        {/* RING 2 */}
        <div
          className="ring ring2"
          style={{
            ["--dur"]: `${MASTER * 1.5}s`,
            ["--r"]: "200px",
            ["--start"]: "12deg",
            ["--delay"]: `-${MASTER * 0.55}s`,
          }}
        >
          <div className="stroke stroke2" />
          {ring2.map((t, i) => (
            <div key={t} className="slot" style={{ ["--i"]: i, ["--n"]: ring2.length }}>
              <span className="chipWrap counter2">
                <span className="chip chip2">{t}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .ring{
          position:absolute;
          inset:0;
          transform-style: preserve-3d;
          will-change: transform;
          animation-delay: var(--delay);
          z-index: 1;
        }
        .ring1{ animation: spin var(--dur) linear infinite; }
        .ring2{
          animation: spinReverse var(--dur) linear infinite;
          transform: translateZ(-120px);
          z-index: 0;
        }

        .stroke{ position:absolute; inset:0; border-radius:999px; }
        .stroke1{ border:1px solid rgba(255,255,255,0.14); }
        .stroke2{ border:1px solid rgba(255,255,255,0.08); }

        .slot{
          --a: calc((360deg / var(--n)) * var(--i));
          position:absolute;
          top:50%;
          left:50%;
          transform: rotate(var(--a)) translateX(var(--r)) rotate(calc(-1 * var(--a)));
        }

        .chipWrap{ display:inline-block; backface-visibility:hidden; will-change: transform; }
        .counter1{ animation: counterSpin var(--dur) linear infinite; }
        .counter2{ animation: counterSpinReverse var(--dur) linear infinite; }

        .chip{
          display:inline-flex;
          align-items:center;
          padding:6px 10px;
          border-radius:999px;
          font-size:11px;
          font-weight:600;
          letter-spacing:.02em;
          backdrop-filter: blur(10px);
          box-shadow: 0 18px 40px rgba(0,0,0,0.55);
          transform: translateZ(20px);
          white-space: nowrap;
        }
        .chip1{ color:rgba(255,255,255,0.88); background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.16); }
        .chip2{ color:rgba(255,255,255,0.72); background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); }

        @keyframes spin{ from{ transform: rotate(var(--start)); } to{ transform: rotate(calc(var(--start) + 360deg)); } }
        @keyframes spinReverse{
          from{ transform: translateZ(-120px) rotate(calc(var(--start) + 360deg)); }
          to{ transform: translateZ(-120px) rotate(var(--start)); }
        }
        @keyframes counterSpin{ from{ transform: rotate(calc(-1 * var(--start))); } to{ transform: rotate(calc(-1 * var(--start) - 360deg)); } }
        @keyframes counterSpinReverse{ from{ transform: rotate(calc(-1 * var(--start))); } to{ transform: rotate(calc(-1 * var(--start) + 360deg)); } }
      `}</style>
    </div>
  );
}

export default function Home() {
  const titleRef = useRef(null);
  const [motionState, setMotionState] = useState({ s: 0.86, y: 26, r: -1.5 });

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

        setMotionState({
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

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-60 top-[-140px] h-[760px] w-[760px] rounded-full bg-brand-violet/10 blur-[190px]" />
        <div className="absolute right-[-340px] top-[-220px] h-[820px] w-[820px] rounded-full bg-brand-magenta/10 blur-[210px]" />
        <div className="absolute left-[35%] top-[35%] h-[860px] w-[860px] rounded-full bg-brand-navy/10 blur-[220px]" />
      </div>

      <section className="relative z-[5] min-h-[100vh] overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[120px]" />
          <div className="absolute right-[-220px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta blur-[140px]" />
          <div className="absolute left-[35%] top-[55%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[140px]" />
        </div>

        <div
          className="pointer-events-none absolute left-[-8%] top-[42%] z-0 h-[520px] w-[820px] -translate-y-1/2 rotate-[-12deg] rounded-[48px] opacity-90"
          style={{
            background:
              "linear-gradient(135deg, rgba(194,24,139,0.95) 0%, rgba(94,53,177,0.65) 45%, rgba(0,78,146,0.9) 100%)",
            clipPath: "polygon(0% 65%, 74% 14%, 100% 34%, 26% 86%)",
          }}
        />

        {/* ✅ Orbit CENTER */}
        <OrbitCluster />

        <Container className="relative z-10 pt-24 pb-16">
          <div className="grid items-end gap-10 lg:grid-cols-12">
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
                    transform: `translateY(${motionState.y}px) rotate(${motionState.r}deg) scale(${motionState.s})`,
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

            <div className="lg:col-span-4 lg:pb-6">
              <Reveal delay={240}>
                <p className="max-w-md text-sm leading-7 text-white/75 sm:text-base">
                  Brand-Ignite partners with founders and leadership teams to build credibility,
                  authority, and long-term growth — without shortcuts, hype, or reputational risk.
                </p>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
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

        <TinyPlanetFloat />
      </section>

      <SectionPhilosophy />
      <SectionWhoWeWorkWith />
      <SectionHowWeWork />
      <SectionSplitReveal />
      <SectionImpactArc />
      <Footer />
    </main>
  );
}
