// BrandIgniteAbout.jsx
// ✅ Full updated file
// ✅ FIXES (this update):
//    1) BrandIgnite -> Brand-Ignite (hyphen) everywhere in this file
//    2) "Brand-Ignite is the branding and marketing arm..." is now ONE line
//    3) Rewrote the "defining moments" line

import Footer from "../components/Footer";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

/* ---------------- Animations ---------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
};

const slideL = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const slideR = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const revealLine = {
  hidden: { scaleX: 0, opacity: 0, originX: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

/* Folding / Unfolding line-by-line */
const foldContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const foldLine = {
  hidden: { opacity: 0, rotateX: 85, y: 10 },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ---------------- Shared UI ---------------- */
const FloatingCard = ({ className = "", img, alt, label, sub }) => (
  <div className={`rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden ${className}`}>
    <div className="relative">
      <img src={img} alt={alt} className="h-40 w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/70 to-transparent" />
    </div>
    <div className="p-5">
      <p className="text-sm font-semibold text-slate-900">{label}</p>
      <p className="mt-1 text-sm text-slate-600">{sub}</p>
    </div>
  </div>
);

/* ---------------- TOP HERO ---------------- */
function AboutTopHero() {
  const heroImg = new URL("../assets/img/hoe6.jpg", import.meta.url).href;

  const linesTop = ["ABOUT BRAND-IGNITE"];
  const linesMain = ["WHERE BRANDS", "FIND THEIR EDGE"];

  // ✅ requested edits here
  const linesSub = [
    "Brand-Ignite is the branding and marketing arm of The Business House, built to help businesses shape identity, sharpen perception, and accelerate growth.",
    "Built to help businesses shape identity, sharpen perception, and accelerate growth.",
    "We partner with brands at defining moments — when direction matters more than noise.",
  ];

  return (
    <header className="relative min-h-[78vh] md:min-h-[88vh] bg-black text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Brand-Ignite About Hero"
          className="h-full w-full object-cover object-center opacity-[0.85]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_40%,rgba(255,255,255,0.10),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8 pt-20 md:pt-24">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <motion.div variants={foldContainer} initial="hidden" animate="show" className="mb-4" style={{ perspective: 900 }}>
              {linesTop.map((t) => (
                <motion.div key={t} variants={foldLine} className="overflow-hidden">
                  <div className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-white/80" />
                    <p className="text-xs font-semibold tracking-[0.35em] text-white/70 uppercase">{t}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={foldContainer} initial="hidden" animate="show" style={{ perspective: 1100 }}>
              {linesMain.map((t) => (
                <motion.div key={t} variants={foldLine} className="overflow-hidden">
                  <h1 className="text-[46px] sm:text-[64px] md:text-[86px] lg:text-[104px] font-semibold leading-[0.9] tracking-tight">
                    {t}
                  </h1>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeIn} initial="hidden" animate="show" className="mt-8 flex items-center gap-4">
              <div className="relative h-12 w-12 rounded-full border border-white/20">
                <div className="absolute inset-2 rounded-full border border-white/10" />
                <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
              </div>
              <div className="h-[1px] w-32 bg-white/20" />
              <p className="text-xs tracking-[0.32em] text-white/55 uppercase">Branding • Marketing • Growth</p>
            </motion.div>
          </div>

          <div className="md:col-span-4 md:pb-2">
            <motion.div variants={foldContainer} initial="hidden" animate="show" style={{ perspective: 900 }} className="max-w-md">
              {linesSub.map((t, idx) => (
                <motion.p key={`${t}-${idx}`} variants={foldLine} className="text-sm leading-7 text-white/75">
                  {t}
                </motion.p>
              ))}
            </motion.div>
          </div>
        </div>
        <div className="h-14 md:h-20" />
      </div>
    </header>
  );
}

/* ---------------- Cinematic Title (fly.png) ---------------- */
function CinematicTitle({ lines = ["Brands Are", "Business Assets"] }) {
  const bg = new URL("../assets/img/fly.png", import.meta.url).href;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
      <div className="absolute inset-0">
        <img src={bg} alt="Title background" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,255,255,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,transparent_10%,rgba(0,0,0,0.55)_55%,rgba(0,0,0,0.78)_100%)]" />
      </div>

      <div className="relative px-7 py-10 md:px-10 md:py-12">
        <motion.div
          variants={foldContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          style={{ perspective: 900 }}
          className="inline-flex items-center gap-2"
        >
          <motion.div variants={foldLine} className="overflow-hidden">
            <span className="h-2 w-2 rounded-full bg-white/80 inline-block" />
          </motion.div>
          <motion.p variants={foldLine} className="text-xs font-semibold tracking-[0.35em] text-white/70 uppercase">
            Point of View
          </motion.p>
        </motion.div>

        <motion.div
          variants={foldContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.55 }}
          style={{ perspective: 1100 }}
          className="mt-4"
        >
          {lines.map((t) => (
            <motion.div key={t} variants={foldLine} className="overflow-hidden">
              <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-[0.92] tracking-tight">
                {t}
              </h2>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={revealLine}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.7 }}
          className="mt-6 h-[2px] w-44 bg-white/70"
        />
      </div>

      <div className="relative h-2" />
    </div>
  );
}

/* ---------------- Creative Lens (image ref) ---------------- */
function CreativeLensHeroSection() {
  const bg = new URL("../assets/img/Screenshot_2025-12-24_135559-removebg-preview.png", import.meta.url).href;
  const titleLines = ["Insight-Led.", "Not Trend-Led."];

  return (
    <section className="relative py-14 md:py-18">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_35px_120px_rgba(0,0,0,0.55)]">
          <div className="absolute inset-0">
            <div
              className="absolute right-[-10%] top-[-8%] h-[120%] w-[70%] opacity-[0.92]"
              style={{
                backgroundImage: `url(${bg})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right center",
                backgroundSize: "contain",
                filter: "contrast(1.05) saturate(1.08)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(79, 18, 91, 0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(34, 30, 42, 0.18),transparent_60%)]" />
          </div>

          <div className="relative p-7 md:p-10">
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <motion.div variants={foldContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} style={{ perspective: 900 }} className="inline-flex items-center gap-2">
                  <motion.span variants={foldLine} className="h-2 w-2 rounded-full bg-white/80" />
                  <motion.p variants={foldLine} className="text-xs font-semibold tracking-[0.35em] text-white/65 uppercase">
                    Creative Lens
                  </motion.p>
                </motion.div>

                <motion.div variants={foldContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} style={{ perspective: 1100 }} className="mt-4">
                  {titleLines.map((t) => (
                    <motion.div key={t} variants={foldLine} className="overflow-hidden">
                      <h2 className="text-white text-[34px] sm:text-[44px] md:text-[52px] font-semibold leading-[0.92] tracking-tight">{t}</h2>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mt-5 max-w-xl text-[15px] leading-7 text-white/70">
                  We don’t chase what’s loud. We build what lasts. Our thinking is grounded in market understanding,
                  audience behavior, and business reality — translated into creative that feels both distinctive and disciplined.
                </motion.p>
              </div>

              <div className="md:col-span-5">
                <div className="relative h-[360px] md:h-[420px]">
                  <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="absolute right-0 top-8 w-[78%] rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
                    <p className="text-xs font-semibold text-white/80">Audience Behavior</p>
                    <p className="mt-1 text-xs text-white/60">Built on patterns, not preferences.</p>
                  </motion.div>

                  <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="absolute left-2 top-[44%] w-[72%] rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
                    <p className="text-xs font-semibold text-white/80">Market Understanding</p>
                    <p className="mt-1 text-xs text-white/60">Reality-checked positioning.</p>
                  </motion.div>

                  <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="absolute right-6 bottom-6 w-[64%] rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
                    <p className="text-xs font-semibold text-white/80">Distinctive Craft</p>
                    <p className="mt-1 text-xs text-white/60">Discipline in every detail.</p>
                  </motion.div>

                  <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
                  <div className="absolute right-10 bottom-10 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[1px] w-full bg-white/10" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ecosystem Video Section ---------------- */
function EcosystemVideoSection() {
  const videoSrc = new URL("../assets/video/0_City_Buildings_3840x2160.mov", import.meta.url).href;
  const titleLines = ["BUILT INSIDE", "THE BUSINESS HOUSE"];

  return (
    <section className="relative py-14 md:py-18">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_35px_120px_rgba(0,0,0,0.55)]">
          <div className="absolute inset-0">
            <video className="h-full w-full object-cover object-center opacity-[0.72]" src={videoSrc} autoPlay loop muted playsInline preload="metadata" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_35%,rgba(255,255,255,0.10),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(52, 11, 102, 0.16),transparent_60%)]" />
          </div>

          <div className="relative p-7 md:p-10">
            <div className="grid items-end gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <motion.div variants={foldContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} style={{ perspective: 1100 }}>
                  <motion.div variants={foldLine} className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-white/80" />
                    <p className="text-xs font-semibold tracking-[0.35em] text-white/65 uppercase">Ecosystem</p>
                  </motion.div>

                  <div className="mt-4">
                    {titleLines.map((t) => (
                      <motion.div key={t} variants={foldLine} className="overflow-hidden">
                        <h2 className="text-white font-semibold leading-[0.9] tracking-tight text-[40px] sm:text-[56px] md:text-[68px] lg:text-[78px]">{t}</h2>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div variants={fadeIn} className="mt-2">
                    <p className="text-[12px] tracking-[0.32em] text-white/55 uppercase">Strategy at the core • Transformation-ready • Built to scale</p>
                  </motion.div>
                </motion.div>
              </div>

              <div className="md:col-span-5">
                <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur px-6 py-6 shadow-[0_18px_70px_rgba(0,0,0,0.45)]">
                  <p className="text-sm font-semibold text-white/90">Strategy at the Core</p>

                  <p className="mt-3 text-[14px] leading-7 text-white/70">
                    As part of The Business House ecosystem, Brand-Ignite operates with a deep understanding of business strategy,
                    transformation, and scale. This allows us to design brands that align with operations, leadership vision, and long-term growth —
                    not just surface-level aesthetics.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="relative h-[1px] w-full bg-white/10" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- FIXED: BrandsInMotionOrbit ---------------- */
function BrandsInMotionOrbit() {
  const earth = new URL("../assets/img/3d.png", import.meta.url).href;

  const points = useMemo(
    () => [
      { title: "Scaling or repositioning", sub: "Brands entering a new phase of growth." },
      { title: "Launching new verticals or markets", sub: "Expansion that needs clarity." },
      { title: "Seeking clarity in crowded spaces", sub: "Differentiate with discipline." },
      { title: "Ready to move from presence to performance", sub: "Turn visibility into outcomes." },
    ],
    []
  );

  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % points.length), 2400);
    return () => clearInterval(t);
  }, [points.length]);

  const gradientBar = {
    background:
      "linear-gradient(90deg, rgba(83, 17, 114, 1) 0%, rgba(94,53,177,1) 45%, rgba(0,78,146,1) 100%)",
  };

  /* ✅ Orbit box measure */
  const orbitRef = useRef(null);
  const [box, setBox] = useState({ w: 720, h: 720 });

  useEffect(() => {
    if (!orbitRef.current) return;
    const el = orbitRef.current;

    const measure = () => {
      const r = el.getBoundingClientRect();
      setBox({ w: Math.max(1, r.width), h: Math.max(1, r.height) });
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();

    return () => ro.disconnect();
  }, []);

  const EARTH_SHIFT_X = -34;
  const EARTH_SHIFT_Y = -42;

  const CARD_W = 260;
  const CARD_H = 104;

  const CARD_GAP = 34;
  const CARDS_SHIFT_Y = -46;

  const cx = box.w / 2;
  const cy = box.h / 2;

  const baseR = Math.min(box.w, box.h) * 0.48;

  const startDeg = -78;
  const endDeg = 78;

  const positions = useMemo(() => {
    const n = points.length;

    const arcSpanRad = ((endDeg - startDeg) * Math.PI) / 180;
    const approxStepRad = n > 1 ? arcSpanRad / (n - 1) : 0;

    const minRequired = CARD_H + CARD_GAP;
    const approxVerticalPerStep = baseR * Math.abs(Math.sin(approxStepRad));
    const R = approxVerticalPerStep < minRequired ? baseR * 1.22 : baseR;

    return points.map((_, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const deg = startDeg + (endDeg - startDeg) * t;
      const rad = (deg * Math.PI) / 180;

      const x = cx + Math.cos(rad) * R;
      const y = cy + Math.sin(rad) * R + CARDS_SHIFT_Y;

      return { leftPx: x, topPx: y };
    });
  }, [points, cx, cy, baseR, CARD_H, CARD_GAP, startDeg, endDeg, CARDS_SHIFT_Y]);

  const EARTH_W = "clamp(320px, 26vw, 360px)";
  const EARTH_H = "clamp(320px, 26vw, 360px)";

  const titleWords = ["BRANDS", "IN", "MOTION"];
  const wordWrap = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } } };
  const wordAnim = {
    hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-14 md:py-18">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-120px] h-[520px] w-[520px] rounded-full bg-violet-500/10 blur-[110px]" />
        <div className="absolute right-[-180px] top-[8%] h-[620px] w-[620px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
        <div className="absolute left-[35%] bottom-[-220px] h-[640px] w-[640px] rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(15,23,42,0.06),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-900/70" />
              <p className="text-xs font-semibold tracking-widest text-slate-600 uppercase">Who Brand-Ignite Is For</p>
            </motion.div>

            <motion.div variants={wordWrap} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.45 }} className="mt-5">
              {titleWords.map((w) => (
                <motion.div key={w} variants={wordAnim} className="overflow-hidden">
                  <h2
                    className="text-[56px] sm:text-[72px] md:text-[86px] font-extrabold leading-[0.92] tracking-tight"
                    style={{
                      ...gradientBar,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      textShadow: "0 18px 55px rgba(2,6,23,0.10)",
                    }}
                  >
                    {w}
                  </h2>
                </motion.div>
              ))}
            </motion.div>

            <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mt-5 max-w-md text-[15px] leading-7 text-slate-600">
              We partner with organizations that are ready to move from presence to performance. If growth is your goal, brand becomes the lever.
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mt-6 flex flex-wrap gap-2">
              {["Scaling", "Repositioning", "Expansion", "Performance"].map((t) => (
                <span key={t} className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex justify-center">
              <div ref={orbitRef} className="relative aspect-square w-full max-w-[720px]" style={{ overflow: "visible" }}>
                <div className="absolute inset-0 rounded-full border border-slate-500/55" />
                <div className="absolute inset-[8%] rounded-full border border-slate-500/48" />
                <div className="absolute inset-[18%] rounded-full border border-slate-500/40" />
                <div className="absolute inset-[28%] rounded-full border border-slate-500/32" />

                <div className="absolute inset-0 z-[50] flex items-center justify-center pointer-events-none">
                  <motion.div
                    style={{
                      transform: `translate(${EARTH_SHIFT_X}px, ${EARTH_SHIFT_Y}px)`,
                      transformStyle: "preserve-3d",
                    }}
                    animate={{ rotateY: 360, y: [0, -6, 0] }}
                    transition={{
                      rotateY: { duration: 18, repeat: Infinity, ease: "linear" },
                      y: { duration: 5.6, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <div className="absolute inset-[-70px] rounded-full bg-[radial-gradient(circle,rgba(89, 17, 122, 0.14),transparent_60%)] blur-2xl" />
                    <div className="absolute inset-[-90px] rounded-full bg-[radial-gradient(circle,rgba(94,53,177,0.12),transparent_62%)] blur-3xl" />

                    <img
                      src={earth}
                      alt="3D"
                      draggable={false}
                      className="relative z-[60] select-none object-contain"
                      style={{
                        width: "clamp(320px, 26vw, 360px)",
                        height: "clamp(320px, 26vw, 360px)",
                        filter: "drop-shadow(0 32px 90px rgba(2,6,23,0.22))",
                      }}
                    />
                  </motion.div>
                </div>

                {points.map((p, i) => {
                  const isActive = i === active;

                  return (
                    <motion.div
                      key={p.title}
                      className="absolute z-[6]"
                      style={{
                        left: `${positions[i]?.leftPx || 0}px`,
                        top: `${positions[i]?.topPx || 0}px`,
                        transform: "translate(-50%, -50%)",
                        width: `${CARD_W}px`,
                        pointerEvents: "none",
                      }}
                      initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        scale: isActive ? 1.06 : 1,
                      }}
                      transition={{
                        opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                        y: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                        scale: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                      }}
                    >
                      <div
                        className="rounded-2xl border bg-white/92 px-5 py-4 backdrop-blur"
                        style={{
                          borderColor: isActive ? "rgba(94,53,177,0.60)" : "rgba(148,163,184,0.45)",
                          boxShadow: isActive
                            ? "0 26px 80px rgba(2,6,23,0.16), 0 0 0 1px rgba(94,53,177,0.26) inset"
                            : "0 18px 55px rgba(2,6,23,0.12), 0 0 0 1px rgba(148,163,184,0.22) inset",
                        }}
                      >
                        <p className="text-[13px] font-extrabold leading-5 text-slate-900">{p.title}</p>
                        <p className="mt-2 text-[12px] leading-5 text-slate-600">{p.sub}</p>

                        <motion.div
                          className="mt-3 h-[2px] w-16 rounded-full"
                          style={gradientBar}
                          animate={{ opacity: isActive ? 0.95 : 0.35, width: isActive ? 92 : 64 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PAGE ---------------- */
export default function BrandIgniteAbout() {
  const imgs = {
    strategy: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
    growth: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      <AboutTopHero />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-slate-200/40 blur-3xl" />
        <div className="absolute top-48 -right-32 h-96 w-96 rounded-full bg-slate-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-slate-200/25 blur-3xl" />
      </div>

      {/* SECTION: Brands Are Business Assets */}
      <section className="relative py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <CinematicTitle lines={["Brands Are", "Business Assets"]} />
              <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mt-6 text-[15px] leading-7 text-slate-600">
                According to us, a brand isn’t a logo or a campaign. It is how a business is  chosen, remembered, and trusted — long after the first interaction.
                We initiate the point where strategy meets storytelling, ensuring every brand earns its place.
              </motion.p>
            </div>

            <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative">
              <div className="relative h-[340px] md:h-[380px]">
                <div className="absolute inset-0 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <img src={imgs.strategy} alt="Strategy planning" className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-white/80 via-white/10 to-transparent" />
                <div className="absolute left-5 bottom-5">
                  <div className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm">
                    <p className="text-sm font-semibold">Strategy meets storytelling</p>
                    <p className="text-sm text-slate-600">Every move earns its place</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: What we're known for */}
      <section className="relative py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mb-7">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-900/70" />
              <p className="text-xs font-semibold tracking-widest text-slate-600 uppercase">What We’re Known For</p>
            </div>
            <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">Branding With Meaning. Marketing With Momentum.</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-600 max-w-3xl">Every engagement is designed to create momentum — not just attention.</p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Brand Architecture & Positioning",
                desc: "Clarify what you stand for — and why it matters.",
                img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
              },
              {
                title: "Visual Identity Systems",
                desc: "Design consistency that scales across touchpoints.",
                img: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=1600&q=80",
              },
              {
                title: "Strategic Marketing & Campaign Design",
                desc: "Precision planning built for outcomes.",
                img: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80",
              },
              {
                title: "Content & Digital Brand Presence",
                desc: "Make your message coherent everywhere.",
                img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
              },
              {
                title: "Go-To-Market & Growth Enablement",
                desc: "Turn clarity into launch-ready momentum.",
                img: imgs.growth,
              },
              {
                title: "Momentum, not noise",
                desc: "Strong brands move deliberately — then win repeatedly.",
                img: "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=1600&q=80",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                variants={i % 2 === 0 ? slideL : slideR}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                className="rounded-3xl border border-slate-200 bg-white/80 shadow-sm overflow-hidden"
              >
                <div className="relative">
                  <img src={card.img} alt={card.title} className="h-40 w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/85 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-base font-semibold text-slate-900">{card.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CreativeLensHeroSection />
      <EcosystemVideoSection />
      <BrandsInMotionOrbit />

      <footer className="relative pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white/80 shadow-sm overflow-hidden">
            <div className="grid gap-8 md:grid-cols-12 p-7 md:p-10">
              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="md:col-span-7">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-slate-900/70" />
<p className="text-xs font-semibold tracking-widest text-slate-600 uppercase">
  The Brand-Ignite Standard
</p>
                </div>

                <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">No Hype. Only Impact.</h2>

                <div className="mt-4 space-y-2 text-[15px] leading-7 text-slate-600">
                  <p>We bring clarity where there’s confusion.</p>
                  <p>Focus where there’s fragmentation.</p>
                  <p>Consistency where brands tend to drift.</p>
                  <p className="pt-2">Because strong brands aren’t built loudly — they’re built deliberately.</p>
                </div>
              </motion.div>

              <motion.div variants={slideR} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="md:col-span-5">
                <div className="relative h-full min-h-[220px] rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
                    alt="Team collaboration"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/25 to-transparent" />
                  <div className="absolute left-6 bottom-6 right-6">
                    <div className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm">
                      <p className="text-sm font-semibold text-slate-900">Deliberate brand-building</p>
                      <p className="mt-1 text-sm text-slate-600">Clarity → Focus → Consistency</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">Brand-Ignite • The Business House</div>
        </div>
      </footer>

      <Footer />
    </div>
  );
}
