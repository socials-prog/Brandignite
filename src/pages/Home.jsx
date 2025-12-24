// src/pages/Home.jsx
// ✅ Skeleton removed (no 3D model / no Canvas / no GLB)
// ✅ Falling element FIXED: visible + real “falling down” movement + safe across screen sizes
// ✅ Careful with dimensions: uses clamp() so it never gets too huge / too small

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

/* =========================
   ✅ FALLING BRAND ELEMENT
   - visible, actually falls
   - stays inside viewport
   - fades after it falls
   ========================= */
function FallingBrandElement() {
  const { scrollYProgress } = useScroll();

  // Animate only in the early part of the page scroll
  const END = 0.12;
const y = useTransform(scrollYProgress, [0, END], [0, 20]);


  // Slight drift left (premium)
  const x = useTransform(scrollYProgress, [0, END], [0, -160]);

  // Premium rotation
  const rotate = useTransform(scrollYProgress, [0, END], [-14, 22]);

  // Fade out AFTER it has clearly fallen (don’t vanish instantly)
  const opacity = useTransform(scrollYProgress, [0, END * 0.75, END], [1, 1, 0]);

  // Slight depth shrink
  const scale = useTransform(scrollYProgress, [0, END], [1, 0.92]);

  return (
    <motion.img
      src={fallingImg}
      alt="Brand accent"
      className="pointer-events-none fixed right-4 top-4 z-[90] drop-shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
      style={{
        x,
        y,
        rotate,
        opacity,
        scale,
        width: "clamp(84px, 10vw, 150px)", // ✅ safe on all screens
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
  const ring1 = ["Branding", "Marketing", "Strategy", "Content"];
  const ring2 = ["Design", "Web", "Growth", "Performance"];

  const MASTER = 42; // seconds

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[78%] -translate-x-1/2 -translate-y-1/2 z-[18]"
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute inset-0 rounded-full blur-[60px]"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.28), transparent 65%)",
        }}
      />

      <div className="relative h-[340px] w-[340px]">
        {/* CORE */}
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="h-[92px] w-[92px] rounded-full border border-white/18 bg-white/6 backdrop-blur grid place-items-center"
            style={{
              boxShadow: "0 40px 120px rgba(0,0,0,0.65), inset 0 0 22px rgba(255,255,255,0.07)",
            }}
          >
            <div className="text-center">
              <div className="text-[10px] tracking-[0.28em] text-white/60">CORE</div>
              <div className="mt-1 text-sm font-semibold text-white">Brand-Ignite</div>
            </div>
          </div>
        </div>

        {/* RING 1 */}
        <div
          className="ring ring1"
          style={{
            ["--dur"]: `${MASTER}s`,
            ["--r"]: "120px",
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
            ["--r"]: "170px",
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
        }
        .ring1{ animation: spin var(--dur) linear infinite; }
        .ring2{ animation: spinReverse var(--dur) linear infinite; transform: translateZ(-120px); }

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

        .chipWrap{
          display:inline-block;
          backface-visibility:hidden;
          will-change: transform;
          animation-delay: var(--delay);
        }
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
        .chip1{
          color:rgba(255,255,255,0.88);
          background:rgba(255,255,255,0.07);
          border:1px solid rgba(255,255,255,0.16);
        }
        .chip2{
          color:rgba(255,255,255,0.72);
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.12);
        }

        @keyframes spin{
          from{ transform: rotate(var(--start)); }
          to{ transform: rotate(calc(var(--start) + 360deg)); }
        }
        @keyframes spinReverse{
          from{ transform: translateZ(-120px) rotate(calc(var(--start) + 360deg)); }
          to{ transform: translateZ(-120px) rotate(var(--start)); }
        }

        @keyframes counterSpin{
          from{ transform: rotate(calc(-1 * var(--start))); }
          to{ transform: rotate(calc(-1 * var(--start) - 360deg)); }
        }
        @keyframes counterSpinReverse{
          from{ transform: rotate(calc(-1 * var(--start))); }
          to{ transform: rotate(calc(-1 * var(--start) + 360deg)); }
        }

        @media (prefers-reduced-motion: reduce){
          .ring1,.ring2,.counter1,.counter2{ animation:none }
        }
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
      {/* ✅ visible falling element */}
      <FallingBrandElement />

      {/* ✅ ONE GLOBAL BACKGROUND FOR ALL WHITE SECTIONS */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-60 top-[-140px] h-[760px] w-[760px] rounded-full bg-brand-violet/10 blur-[190px]" />
        <div className="absolute right-[-340px] top-[-220px] h-[820px] w-[820px] rounded-full bg-brand-magenta/10 blur-[210px]" />
        <div className="absolute left-[35%] top-[35%] h-[860px] w-[860px] rounded-full bg-brand-navy/10 blur-[220px]" />
      </div>

      {/* ================= HERO (black) ================= */}
      <section className="relative z-[5] min-h-[100vh] overflow-hidden bg-black text-white">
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

        {/* ✅ ORBIT CENTER */}
        <OrbitCluster />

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

            {/* RIGHT */}
            <div className="lg:col-span-4 lg:pb-6">
              <Reveal delay={240}>
                <p className="max-w-md text-sm leading-7 text-white/75 sm:text-base">
                  Brand-Ignite partners with founders and leadership teams to build
                  credibility, authority, and long-term growth — without shortcuts,
                  hype, or reputational risk.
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

        {/* ✅ keep your other hero effects */}
        <TinyPlanetFloat />
      </section>

      {/* ✅ WHITE SECTIONS */}
      <SectionPhilosophy />
      <SectionWhoWeWorkWith />
      <SectionHowWeWork />
      <SectionSplitReveal />
      <SectionImpactArc />
      <Footer />
    </main>
  );
}
