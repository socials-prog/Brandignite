// src/pages/Healthcare.jsx
// ✅ FULL-WIDTH page: NO max-w containers anywhere
// ✅ Fullscreen hero to the top (edge-to-edge)
// ✅ Editorial "Proof you can measure" title like your reference poster
// ✅ Keeps left-right balance + calm premium cards

import { useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

import Footer from "../components/Footer";

// ✅ Use ONLY images already in your project (replace filenames to match exactly)
import heroHealthcare from "../assets/img/5453666.jpg";
import doctorPatient from "../assets/img/doctor-patient.jpg";
import hospitalCorridor from "../assets/img/ff.jpg";
import healthcareTeam from "../assets/img/healthcare-team.jpg";
import glassAbstract from "../assets/img/abouthero.jpg";

// ✅ Replace with your purple “flow/bottle” image (center visual)
import bottleHero from "../assets/img/fly.png";

const BRAND = { a: "#004e92", b: "#591462ff", c: "#5d2219" };

/* ---------------- OVERLAY CONTROL PANEL ---------------- */
const OVERLAYS = {
  enabled: true,
  imageVeilOpacity: 0.1,
  sectionTintOpacity: 0.12,
  orbOpacity: 0.22,
  ribbonOpacity: 0.14,
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Chip({ children, active }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs tracking-wide",
        "border border-black/10 bg-white/80 backdrop-blur-xl",
        active ? "text-black" : "text-black/60"
      )}
    >
      {children}
    </span>
  );
}

function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="space-y-3">
      <p className="text-xs tracking-[0.22em] text-black/45">{kicker}</p>
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {desc ? <p className="text-base leading-relaxed text-black/65 md:text-lg">{desc}</p> : null}
    </div>
  );
}

function ImageVeil() {
  if (!OVERLAYS.enabled || OVERLAYS.imageVeilOpacity <= 0) return null;
  return (
    <div
      className="absolute inset-0"
      style={{ background: `rgba(246,247,251,${OVERLAYS.imageVeilOpacity})` }}
    />
  );
}

function SectionTint() {
  if (!OVERLAYS.enabled || OVERLAYS.sectionTintOpacity <= 0) return null;
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(50% 50% at 20% 20%, ${BRAND.a}22 0%, transparent 60%),
                     radial-gradient(50% 50% at 80% 25%, ${BRAND.b}22 0%, transparent 62%),
                     radial-gradient(50% 50% at 55% 80%, ${BRAND.c}22 0%, transparent 64%)`,
        opacity: OVERLAYS.sectionTintOpacity,
      }}
    />
  );
}

function Orbs() {
  if (!OVERLAYS.enabled || OVERLAYS.orbOpacity <= 0) return null;
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className="absolute left-[6%] top-[18%] h-[340px] w-[340px] rounded-full blur-3xl"
        style={{ background: BRAND.a, opacity: OVERLAYS.orbOpacity }}
      />
      <div
        className="absolute right-[8%] top-[12%] h-[300px] w-[300px] rounded-full blur-3xl"
        style={{ background: BRAND.b, opacity: OVERLAYS.orbOpacity * 0.9 }}
      />
      <div
        className="absolute left-[40%] bottom-[10%] h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: BRAND.c, opacity: OVERLAYS.orbOpacity * 0.8 }}
      />
    </div>
  );
}

function GradientRibbons() {
  if (!OVERLAYS.enabled || OVERLAYS.ribbonOpacity <= 0) return null;
  return (
    <div className="pointer-events-none absolute inset-0">
      <motion.div
        className="absolute -left-[14%] top-[10%] h-[260px] w-[680px] rotate-[-10deg] blur-2xl"
        animate={{
          x: [0, 40, 0],
          opacity: [OVERLAYS.ribbonOpacity * 0.7, OVERLAYS.ribbonOpacity, OVERLAYS.ribbonOpacity * 0.7],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }}
      />
      <motion.div
        className="absolute -right-[16%] bottom-[8%] h-[240px] w-[720px] rotate-[12deg] blur-2xl"
        animate={{
          x: [0, -45, 0],
          opacity: [OVERLAYS.ribbonOpacity * 0.65, OVERLAYS.ribbonOpacity, OVERLAYS.ribbonOpacity * 0.65],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `linear-gradient(90deg, ${BRAND.c}, ${BRAND.b}, ${BRAND.a})` }}
      />
    </div>
  );
}

/* =========================================================
   PRINCIPLES ORBIT (SAFE: no hooks inside loops)
========================================================= */
function OrbitPrinciples({ principles, BRAND, glassAbstract }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // orbit geometry
  const radiusX = 280;
  const centerYOffset = 70;

  return (
    <section id="principles" className="relative w-full px-6 py-16 md:px-12 md:py-24">
      <div className="absolute inset-0 -z-10">
        <img src={glassAbstract} alt="Abstract background" className="h-full w-full object-cover opacity-[0.85]" />
      </div>

      <div className="grid w-full gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative h-[600px] w-full overflow-hidden rounded-[32px] border border-black/10 bg-white/40 backdrop-blur-2xl">
            <div className="absolute left-6 top-6 text-xs tracking-wide text-black/50">
              Hover to pause · Click a card to focus
            </div>

            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: BRAND.a, opacity: 0.1 }}
            />

            <div
              className="absolute inset-0"
              style={{
                animation: paused ? "none" : "orbitSpin 12s linear infinite",
                transformOrigin: "50% 50%",
              }}
            >
              {principles.map((p, i) => {
                const total = principles.length;
                const angle = (360 / total) * i;
                const isActive = active === i;

                // place on circle; keep upright; push orbit down a bit
                const transform = `translate(-50%, -50%) rotate(${angle}deg) translate(${radiusX}px, 0px) rotate(${-angle}deg) translate(0px, ${centerYOffset}px)`;

                return (
                  <motion.button
                    key={p.k}
                    type="button"
                    onClick={() => setActive(i)}
                    className="absolute left-1/2 top-1/2 w-[340px] text-left"
                    style={{ transform, opacity: isActive ? 1 : 0.78 }}
                    whileHover={{ y: -6, scale: isActive ? 1.04 : 1.03 }}
                    transition={{ type: "spring", stiffness: 180, damping: 16 }}
                  >
                    <div
                      className={cn(
                        "rounded-[26px] border p-6 backdrop-blur-2xl",
                        isActive ? "border-black/25 bg-white/85" : "border-black/10 bg-white/55"
                      )}
                    >
                      <div
                        className="mb-3 h-[2px] w-20 rounded-full"
                        style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }}
                      />
                      <p className="text-sm font-semibold text-black">{p.k}</p>
                      <p className="mt-2 text-sm leading-relaxed text-black/65">{p.v}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <style>{`
              @keyframes orbitSpin {
                from { transform: rotate(0deg); }
                to   { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        </div>

        <div className="md:col-span-4 md:flex md:justify-end">
          <div className="w-full md:max-w-[360px]">
            <div className="rounded-[32px] border border-black/10 bg-white/70 p-8 backdrop-blur-2xl">
              <p className="text-xs tracking-[0.22em] text-black/45">HEALTHCARE PRINCIPLES</p>

              <h2 className="mt-4 text-[48px] font-semibold leading-[0.9] tracking-tight md:text-[60px]">
                <span className="block" style={{ color: BRAND.b }}>Ethics</span>
                <span className="block" style={{ color: BRAND.b }}>are</span>
                <span className="block" style={{ color: BRAND.b }}>the</span>
                <span className="block" style={{ color: BRAND.b }}>framework</span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-black/65">
                In healthcare branding, ethics aren’t guidelines — they are the structure that holds trust together.
              </p>

              <div className="mt-6 h-[2px] w-full rounded-full" style={{ background: BRAND.b, opacity: 0.35 }} />
            </div>

            <div className="mt-4 rounded-[26px] border border-black/10 bg-white/80 p-6 backdrop-blur-2xl">
              <p className="text-sm font-semibold text-black">{principles[active]?.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-black/65">{principles[active]?.v}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Poster-style Editorial Scorecards
========================================================= */
function ScoreCardEditorial({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.18, ease: "easeOut" }} className="group">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative w-full text-left rounded-[24px] border border-black/10 bg-white/65",
          "shadow-[0_12px_30px_rgba(0,0,0,0.06)] backdrop-blur-sm",
          "px-7 py-7 transition-colors duration-200"
        )}
      >
        <span
          className={cn(
            "absolute left-7 top-0 h-[2px] w-20 rounded-full opacity-0 transition-opacity duration-200",
            "group-hover:opacity-60"
          )}
          style={{ background: BRAND.b }}
        />

        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-6 text-black">{item.title}</p>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-black/45">
              {item.metric}
            </p>
          </div>

          <div className="mt-1 flex shrink-0 items-center">
            <div className="relative h-9 w-9 rounded-full border border-black/10 bg-white/70 transition-all duration-200">
              <div
                className={cn(
                  "absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                  "opacity-40 transition-opacity duration-200",
                  open ? "opacity-70" : "group-hover:opacity-55"
                )}
                style={{ background: BRAND.b }}
              />
            </div>
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="mt-4 max-w-[60ch] text-[14px] leading-7 text-black/60">{item.detail}</p>
          <div className="mt-5 h-[1px] w-full bg-black/8" />
          <div className="mt-3 h-[2px] w-24 rounded-full" style={{ background: BRAND.b, opacity: 0.45 }} />
        </motion.div>

        {!open && <div className="mt-5 h-[1px] w-full bg-black/6" />}
      </button>
    </motion.div>
  );
}

function ProofPosterSection({ items, imageSrc }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const flowY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const flowRotate = useTransform(scrollYProgress, [0, 1], [-7, 7]);
  const flowScale = useTransform(scrollYProgress, [0, 1], [0.99, 1.02]);
  const titleShift = useTransform(scrollYProgress, [0, 1], [0, -10]);

  const left = items.slice(0, 2);
  const right = items.slice(2);

  return (
    <section
      ref={ref}
      id="scorecard"
      className="relative w-full overflow-hidden px-6 py-20 md:px-12 md:py-28"
      style={{ backgroundColor: "#F7F2EA" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E\")",
          backgroundSize: "240px 240px",
        }}
      />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-160px] h-[560px] w-[560px] rounded-full bg-black/[0.03] blur-[120px]" />
        <div className="absolute right-[-200px] bottom-[-220px] h-[680px] w-[680px] rounded-full bg-black/[0.03] blur-[140px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1480px]">
        <div className="relative min-h-[240px] md:min-h-[280px]">
          <div className="flex items-center justify-between gap-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-black/45">
              BRAND-IGNITE · HEALTHCARE BRANDING
            </p>
            <p className="hidden sm:block text-[11px] font-semibold uppercase tracking-[0.34em] text-black/45">
              IMPACT SCORECARD
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-12">
            <div className="md:col-span-3">
              <div className="inline-block rounded-xl border border-black/10 bg-white/60 px-4 py-3">
                <p className="text-[11px] font-semibold text-black/70">Designed for clarity</p>
                <p className="mt-1 text-[11px] leading-5 text-black/55">
                  Trust signals that are easy to scan, easy to explain.
                </p>
              </div>
            </div>

            <div className="md:col-span-3 md:col-start-10 md:text-right">
              <div className="inline-block rounded-xl border border-black/10 bg-white/60 px-4 py-3">
                <p className="text-[11px] font-semibold text-black/70">Minimal interaction</p>
                <p className="mt-1 text-[11px] leading-5 text-black/55">Hover to preview. Click to focus.</p>
              </div>
            </div>
          </div>

          <div className="relative mt-6">
            <div className="pointer-events-none absolute -left-2 -top-10 select-none text-[84px] font-extrabold leading-none tracking-tight text-black/10 md:-top-16 md:text-[140px]">
              PROOF
            </div>

            <motion.h2
              style={{ y: titleShift }}
className="relative z-10 text-balance text-[56px] font-extrabold leading-[0.86] tracking-tight md:text-[104px]"
style={{ color: BRAND.b }}
            >
              Proof
              <span className="block">you can measure</span>
            </motion.h2>

            <div className="mt-5 h-[2px] w-28 rounded-full" style={{ background: BRAND.b, opacity: 0.55 }} />

            <p className="mt-4 max-w-[66ch] text-[15px] leading-7 text-black/60">
              Clear signals that reflect trust, authority, and consistency — designed for healthcare decisions,
              not vanity metrics.
            </p>
          </div>

          {/* Desktop visual */}
          <div className="pointer-events-none absolute right-[2%] top-[10%] hidden lg:block">
            <motion.div style={{ y: flowY, rotate: flowRotate, scale: flowScale }} className="relative">
              <div
                className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
                style={{ background: BRAND.b, opacity: 0.1 }}
              />
              {!!imageSrc && (
                <img
                  src={imageSrc}
                  alt="Purple flow"
                  className="block select-none object-contain"
                  draggable={false}
                  style={{
                    width: "clamp(240px, 22vw, 360px)",
                    height: "clamp(240px, 22vw, 360px)",
                    opacity: 0.95,
                    filter: "drop-shadow(0 26px 80px rgba(0,0,0,0.16))",
                  }}
                />
              )}
            </motion.div>
          </div>
        </div>

        <div className="relative mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="space-y-6">{left.map((it) => <ScoreCardEditorial key={it.title} item={it} />)}</div>
          </div>

          {/* Mobile visual */}
          <div className="lg:hidden">
            <div className="relative mx-auto flex items-center justify-center">
              <motion.div style={{ y: flowY, rotate: flowRotate, scale: flowScale }} className="pointer-events-none relative">
                <div
                  className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
                  style={{ background: BRAND.b, opacity: 0.12 }}
                />
                {!!imageSrc && (
                  <img
                    src={imageSrc}
                    alt="Purple flow"
                    className="block select-none object-contain"
                    draggable={false}
                    style={{
                      width: "min(86vw, 420px)",
                      height: "min(86vw, 420px)",
                      opacity: 0.95,
                      filter: "drop-shadow(0 22px 70px rgba(0,0,0,0.16))",
                    }}
                  />
                )}
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-6">{right.map((it) => <ScoreCardEditorial key={it.title} item={it} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */
export default function Healthcare() {
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.3 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(heroProg, [0, 1], [0, 120]);
  const heroContentY = useTransform(heroProg, [0, 1], [0, 50]);

  const principles = useMemo(
    () => [
      { k: "Doctor-first credibility", v: "Doctor authority leads. Brand supports clarity and consistency." },
      { k: "Patient-safe communication", v: "Helpful, clear communication that respects patient context." },
      { k: "Ethical messaging", v: "Trust-building storytelling without hype or manipulative framing." },
      { k: "No fear-based marketing", v: "No anxiety triggers. No urgency pressure tactics." },
      { k: "No guaranteed patient promises", v: "Healthcare outcomes aren’t marketing claims — credibility is earned." },
    ],
    []
  );

  const scorecard = useMemo(
    () => [
      {
        title: "Search credibility",
        metric: "Discoverability + authority",
        detail:
          "How consistently your hospital appears with expertise signals, clarity, and trust markers across search and content surfaces.",
      },
      {
        title: "Patient enquiry quality",
        metric: "Relevance + readiness",
        detail:
          "Not more enquiries — better enquiries. People who understand what you do and come with realistic expectations.",
      },
      {
        title: "Doctor visibility",
        metric: "Leadership presence",
        detail:
          "A doctor-led narrative that strengthens confidence: expertise, approachability, and consistent public presence.",
      },
      {
        title: "Reputation consistency",
        metric: "Message + experience alignment",
        detail:
          "Same story everywhere — website, socials, listings — so trust compounds rather than resets every touchpoint.",
      },
    ],
    []
  );

  const engageRef = useRef(null);
  const { scrollYProgress: engageProg } = useScroll({ target: engageRef, offset: ["start 0.75", "end 0.25"] });
  const [activeEngage, setActiveEngage] = useState(0);

  useMotionValueEvent(engageProg, "change", (v) => {
    const idx = Math.min(3, Math.max(0, Math.floor(v * 4)));
    setActiveEngage(idx);
  });

  const engageSteps = useMemo(
    () => [
      { t: "Strategic horizon", s: "18 months", d: "Credibility compounds. We design trust that builds over time." },
      { t: "Commercial commitment", s: "6-month retainers", d: "Enough runway to create consistency and authority." },
      { t: "Quarterly impact reviews", s: "every 90 days", d: "Review, refine, and prove progress in measurable ways." },
      { t: "Renewals earned", s: "through progress", d: "We don’t lock you in. We earn the next phase by outcomes." },
    ],
    []
  );

  return (
    <div ref={pageRef} className="min-h-screen w-full bg-[#f6f7fb] text-[#111]">
      {/* TOP PROGRESS LINE */}
      <div className="pointer-events-none fixed left-0 top-0 z-[80] h-[2px] w-full bg-black/10">
        <motion.div style={{ scaleX: progress, transformOrigin: "0% 50%" }} className="h-full w-full">
          <div className="h-full w-full" style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }} />
        </motion.div>
      </div>

      <div className="pointer-events-none fixed inset-0 z-0">
        <SectionTint />
      </div>

      <main className="relative z-10 w-full">
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-screen w-full overflow-hidden">
          <motion.div style={{ y: heroImgY }} className="absolute inset-0">
            <img src={heroHealthcare} alt="Healthcare hero" className="h-full w-full object-cover" />
          </motion.div>

          <ImageVeil />
          <Orbs />
          <GradientRibbons />

          <motion.div style={{ y: heroContentY }} className="relative flex min-h-screen w-full items-center px-6 pt-20 md:px-12">
            <div className="grid w-full gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-7">
                <div className="mb-4 flex flex-wrap gap-2">
                  <Chip active>Brand-Ignite</Chip>
                  <Chip>Healthcare Branding</Chip>
                  <Chip>Trust-led Growth</Chip>
                </div>

                <div className="rounded-[28px] border border-black/10 bg-white/80 p-7 backdrop-blur-2xl md:p-10">
                  <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                    Trust-led healthcare branding,
                    <span className="block">
                      built for{" "}
                      <span className="relative inline-block">
                        <span
                          className="absolute -inset-2 -z-10 rounded-2xl blur-xl"
                          style={{
                            background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})`,
                            opacity: 0.18,
                          }}
                        />
                        hospitals
                      </span>
                      .
                    </span>
                  </h1>

                  <p className="mt-4 text-base leading-relaxed text-black/65 md:text-lg">
                    Healthcare requires trust, ethics, and patient confidence. We work with hospitals as long-term reputation
                    and visibility partners.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <motion.a
                      href="#trust"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium"
                    >
                      Explore the approach <span className="opacity-60">→</span>
                    </motion.a>

                    <motion.a
                      href="#scorecard"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm font-medium backdrop-blur-xl"
                    >
                      Proof you can measure <span className="opacity-60">↗</span>
                    </motion.a>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="relative h-[420px] w-full overflow-hidden rounded-[28px] border border-black/10 bg-white/75 backdrop-blur-2xl md:h-[560px]">
                  <motion.div
                    className="absolute left-0 top-0 h-full w-[58%] overflow-hidden"
                    whileHover={{ width: "64%" }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    style={{ clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)" }}
                  >
                    <img src={doctorPatient} alt="Doctor + patient" className="h-full w-full object-cover" />
                  </motion.div>

                  <motion.div
                    className="absolute right-0 top-0 h-full w-[52%] overflow-hidden"
                    whileHover={{ width: "58%" }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    style={{ clipPath: "polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
                  >
                    <img src={hospitalCorridor} alt="Hospital corridor" className="h-full w-full object-cover" />
                  </motion.div>

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    <Chip active>Doctor-first credibility</Chip>
                    <Chip>Patient-safe communication</Chip>
                    <Chip>Ethical messaging</Chip>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* TRUST */}
        <section id="trust" className="relative w-full px-6 py-20 md:px-12 md:py-28 overflow-hidden">
          <SectionTint />
          <div className="relative w-full">
            <p className="text-xs tracking-[0.28em] text-black/45">BRAND-IGNITE · HEALTHCARE BRANDING</p>

            <div className="mt-4 grid w-full gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-7">
                <h2 className="text-balance text-[44px] font-semibold leading-[0.92] tracking-tight md:text-[84px]">
                  <span className="block" style={{ color: BRAND.b }}>Trust</span>
                  <span className="block text-black">is designed.</span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-black/65 md:text-lg">
                  Healthcare requires trust, ethics, and patient confidence. We work with hospitals as long-term reputation
                  and visibility partners — without fear-based marketing or unrealistic promises.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  <Chip>Doctor-first credibility</Chip>
                  <Chip>Patient-safe communication</Chip>
                  <Chip>Ethical messaging</Chip>
                  <Chip>No fear-based marketing</Chip>
                  <Chip>No guaranteed patient promises</Chip>
                </div>
              </div>

              <div className="md:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="relative overflow-hidden rounded-[32px] border border-black/10 bg-white/60 backdrop-blur-2xl"
                >
                  <img src={healthcareTeam} alt="Healthcare team" className="h-[520px] w-full object-cover md:h-[620px]" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <OrbitPrinciples principles={principles} BRAND={BRAND} glassAbstract={glassAbstract} />

        {/* SCORECARD */}
        <ProofPosterSection items={scorecard} imageSrc={bottleHero} />

        {/* ENGAGEMENT */}
        <section ref={engageRef} id="engagement" className="relative w-full px-6 py-16 md:px-12 md:py-20">
          <div className="grid w-full gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <div className="rounded-[28px] border border-black/10 bg-white/80 p-8 backdrop-blur-2xl md:p-10">
                <SectionTitle
                  kicker="ENGAGEMENT MODEL"
                  title="Designed to earn renewals."
                  desc="Strategic horizon: 18 months. Commercial commitment: 6-month retainers. Quarterly impact reviews. Renewals earned through progress."
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-white/75 backdrop-blur-2xl">
                <img src={glassAbstract} alt="Abstract glass" className="h-[180px] w-full object-cover md:h-[200px]" />

                <div className="relative p-6 md:p-8">
                  <div className="absolute left-8 top-8 bottom-8 w-[2px] bg-black/10" />
                  <div className="space-y-3">
                    {engageSteps.map((st, idx) => {
                      const active = idx === activeEngage;
                      return (
                        <motion.button
                          key={st.t}
                          type="button"
                          onClick={() => setActiveEngage(idx)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.99 }}
                          transition={{ type: "spring", stiffness: 150, damping: 18 }}
                          className={cn(
                            "relative w-full rounded-[22px] border p-6 pl-14 text-left transition",
                            active ? "border-black/20 bg-white" : "border-black/10 bg-white/75 hover:border-black/15"
                          )}
                        >
                          <div className="absolute left-[26px] top-7">
                            <div className={cn("h-4 w-4 rounded-full", active ? "bg-black" : "bg-black/30")} />
                          </div>

                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-semibold">{st.t}</p>
                              <p className="mt-1 text-2xl font-semibold tracking-tight">{st.s}</p>
                            </div>
                            <span className={cn("text-xs tracking-[0.18em]", active ? "text-black/60" : "text-black/40")}>
                              {active ? "ACTIVE" : "FOCUS"}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-black/65">{st.d}</p>

                          <div
                            className={cn("mt-4 h-[2px] w-full rounded-full opacity-30 transition", active && "opacity-100")}
                            style={{ background: BRAND.b, opacity: active ? 0.35 : 0.2 }}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
