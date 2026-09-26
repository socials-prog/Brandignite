// src/pages/Home.jsx
// ✅ Fix horizontal scroll on ALL screens (desktop + mobile)
// ✅ Popup opens LEFT on mobile, centered on desktop
// ✅ SEO added without react-helmet-async (React 19 safe)
// ✅ Homepage SEO improved: keywords, og:image, twitter:image, WebSite schema, semantic H1, SEO text block

import { NavLink } from "react-router-dom";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";

// ✅ Lazy-load below-fold sections so they do not enter the first JS work
const SectionPhilosophy = lazy(() => import("../components/SectionPhilosophy"));
const SectionWhoWeWorkWith = lazy(() => import("../components/SectionWhoWeWorkWith"));
const SectionHowWeWork = lazy(() => import("../components/SectionHowWeWork"));
const SectionImpactArc = lazy(() => import("../components/SectionImpactArc"));
const SectionSplitReveal = lazy(() => import("../components/SectionSplitReveal"));
const Footer = lazy(() => import("../components/Footer"));

// ✅ TinyPlanet may be visual-heavy, so load it only after hero is stable
const TinyPlanetFloat = lazy(() => import("../components/TinyPlanetFloat"));

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import fallingImg from "../assets/img/Screenshot_2025-12-19_185202-removebg-preview.png";
import owlImg from "../assets/img/aaxs-removebg-preview.png";

// ✅ Increase / decrease popup time here:
const POPUP_MS = 20000; // 20 seconds

// ✅ Reserve space for lazy-loaded sections to avoid CLS/layout jump
const SECTION_HEIGHTS = {
  philosophy: "560px",
  howWeWork: "620px",
  impact: "620px",
  who: "620px",
  split: "560px",
  footer: "360px",
};

function getOrbitY() {
  return typeof window !== "undefined" ? window.innerHeight * 0.5 : 420;
}

function useIsSmallScreen(breakpoint = 1024) {
  const [isSmall, setIsSmall] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const set = () => setIsSmall(!!mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, [breakpoint]);
  return isSmall;
}

/* =========================
   ✅ SEO (NO LIBRARY)
   ========================= */
function setMetaTag(attr, key, content) {
  if (typeof document === "undefined") return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  if (typeof document === "undefined") return;
  let link = document.querySelector(`link[rel="canonical"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertJsonLd(id, dataObj) {
  if (typeof document === "undefined") return;
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(dataObj);
}

/* =========================
   ✅ POPUP (AUTO CLOSE)
   ========================= */
function PracticePopup({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="
            fixed inset-0 z-[999999]
            pointer-events-none
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="false"
          role="dialog"
        >
          {/* ✅ Corner Popup Card */}
          <motion.div
            className="
              pointer-events-auto
              fixed right-4 bottom-4
              w-[92vw] max-w-[360px]
              overflow-hidden rounded-2xl
              border border-white/10 bg-[#0b0b12] text-white
              shadow-[0_30px_120px_rgba(0,0,0,0.75)]
            "
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div
              className="h-[3px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, #004e92 0%, #932370 55%, #5d2219 100%)",
              }}
            />

            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] tracking-[0.22em] text-white/70">
                    BRAND-IGNITE
                  </div>
                  <div className="mt-1 text-base font-extrabold leading-tight">
                    Let’s connect.
                  </div>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    Want to see how we work in practice? Tell us what you’re building — we’ll share
                    a clear next step.
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="shrink-0 rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 6l12 12M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="mt-3 flex gap-2">
                <NavLink
                  to="/contact"
                  onClick={onClose}
                  className="flex-1 rounded-xl bg-white px-4 py-2 text-center text-xs font-extrabold text-black hover:opacity-90"
                >
                  Connect
                </NavLink>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                >
                  Dismiss
                </button>
              </div>

              <div className="mt-2 text-[10px] text-white/55">
                Auto-closes in {Math.round(POPUP_MS / 1000)}s • Press{" "}
                <span className="text-white/80">Esc</span>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#932370]/25 blur-[80px]" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#004e92]/20 blur-[80px]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================
   ✅ FALLING BRAND ELEMENT (DESKTOP ONLY)
   ========================= */
function FallingBrandElement() {
  const { scrollYProgress } = useScroll();
  const END = 0.12;

  const y = useTransform(scrollYProgress, [0, END], [0, 520]);
  const x = useTransform(scrollYProgress, [0, END], [0, -170]);
  const rotate = useTransform(scrollYProgress, [0, END], [-14, 22]);
  const scale = useTransform(scrollYProgress, [0, END], [1, 0.92]);

  const opacity = useTransform(scrollYProgress, (v) => {
    const t = Math.min(Math.max(v / END, 0), 1);
    const yNow = 520 * t;

    const orbitY = getOrbitY();
    const targetY = orbitY - 80;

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
      width="160"
      height="160"
      decoding="async"
      fetchpriority="low"
      draggable={false}
      className="
        pointer-events-none fixed right-3 top-3
        drop-shadow-[0_30px_70px_rgba(0,0,0,0.35)]
        sm:right-4 sm:top-4
        z-[90]
      "
      style={{
        x,
        y,
        rotate,
        opacity,
        scale,
        width: "clamp(72px, 14vw, 160px)",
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

    const orbitY = typeof window !== "undefined" ? window.innerHeight * 0.62 : 520;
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
      className="
        pointer-events-none absolute left-1/2 z-[18]
        -translate-x-1/2 -translate-y-1/2
        top-[92%] sm:top-[84%] lg:top-[62%]
        translate-y-6 sm:translate-y-10 lg:translate-y-0
        max-sm:top-[70%]
        max-sm:translate-y-0
        max-sm:scale-[0.94]
      "
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute inset-0 rounded-full blur-[60px]"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.28), transparent 65%)",
        }}
      />

      <div className="relative isolate h-[300px] w-[300px] sm:h-[420px] sm:w-[420px]">
        <motion.div
          className="absolute left-1/2 top-1/2 z-[9999] grid place-items-center"
          style={{
            opacity: owlOpacity,
            scale: owlScale,
            x: "-50%",
            y: "-50%",
            willChange: "transform, opacity",
          }}
        >
          <div
            className="relative grid place-items-center rounded-full"
            style={{
              width: "clamp(150px, 22vw, 230px)",
              height: "clamp(150px, 22vw, 230px)",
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
                width="155"
                height="155"
                decoding="async"
                draggable={false}
                style={{
                  width: "clamp(92px, 14vw, 155px)",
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

        {/* RINGS */}
        <div
          className="ring ring1"
          style={{
            ["--dur"]: `${MASTER}s`,
            ["--r"]: "clamp(110px, 26vw, 140px)",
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

        <div
          className="ring ring2"
          style={{
            ["--dur"]: `${MASTER * 1.5}s`,
            ["--r"]: "clamp(160px, 38vw, 200px)",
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
        .ring{ position:absolute; inset:0; transform-style: preserve-3d; will-change: transform; animation-delay: var(--delay); z-index:1; }
        .ring1{ animation: spin var(--dur) linear infinite; }
        .ring2{ animation: spinReverse var(--dur) linear infinite; transform: translateZ(-120px); z-index:0; }
        .stroke{ position:absolute; inset:0; border-radius:999px; }
        .stroke1{ border:1px solid rgba(255,255,255,0.14); }
        .stroke2{ border:1px solid rgba(255,255,255,0.08); }
        .slot{ --a: calc((360deg / var(--n)) * var(--i)); position:absolute; top:50%; left:50%; transform: rotate(var(--a)) translateX(var(--r)) rotate(calc(-1 * var(--a))); }
        .chipWrap{ display:inline-block; backface-visibility:hidden; will-change: transform; }
        .counter1{ animation: counterSpin var(--dur) linear infinite; }
        .counter2{ animation: counterSpinReverse var(--dur) linear infinite; }
        .chip{
          display:inline-flex; align-items:center; padding:6px 10px; border-radius:999px;
          font-size:11px; font-weight:600; letter-spacing:.02em; backdrop-filter: blur(10px);
          box-shadow: 0 18px 40px rgba(0,0,0,0.55); transform: translateZ(20px); white-space: nowrap;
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

function LazyBlock({ children }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

function SectionReserve({ children, minHeight, innerRef }) {
  return (
    <div
      ref={innerRef}
      className="py-2 sm:py-4"
      style={{
        minHeight,
        contentVisibility: "auto",
        containIntrinsicSize: minHeight,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const titleRef = useRef(null);

  const [popupOpen, setPopupOpen] = useState(false);

  const practiceTriggerRef = useRef(null);
  const autoCloseTimerRef = useRef(null);
  const dismissedWhileInViewRef = useRef(false);

  const isSmall = useIsSmallScreen(1024);
  const [loadBelowFold, setLoadBelowFold] = useState(false);
  const [loadTinyPlanet, setLoadTinyPlanet] = useState(false);

  // ✅ Delay below-fold JS until after initial load or user interaction.
  // This helps mobile PageSpeed because sections below hero do not compete with first paint.
  useEffect(() => {
    if (typeof window === "undefined") return;

    let belowFoldTimer = 0;
    let tinyPlanetTimer = 0;

    const loadSections = () => {
      setLoadBelowFold(true);
      if (!isSmall) setLoadTinyPlanet(true);
    };

    const scheduleLoad = () => {
      belowFoldTimer = window.setTimeout(() => setLoadBelowFold(true), 1600);
      tinyPlanetTimer = window.setTimeout(() => {
        if (!isSmall) setLoadTinyPlanet(true);
      }, 2600);
    };

    if (document.readyState === "complete") {
      scheduleLoad();
    } else {
      window.addEventListener("load", scheduleLoad, { once: true });
    }

    window.addEventListener("scroll", loadSections, { once: true, passive: true });
    window.addEventListener("click", loadSections, { once: true });
    window.addEventListener("touchstart", loadSections, { once: true, passive: true });

    return () => {
      window.clearTimeout(belowFoldTimer);
      window.clearTimeout(tinyPlanetTimer);
      window.removeEventListener("load", scheduleLoad);
      window.removeEventListener("scroll", loadSections);
      window.removeEventListener("click", loadSections);
      window.removeEventListener("touchstart", loadSections);
    };
  }, [isSmall]);

  // ✅ ALWAYS open Home at top (fix mobile opening mid-page)
  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const t1 = requestAnimationFrame(() => window.scrollTo(0, 0));
    const t2 = setTimeout(() => window.scrollTo(0, 0), 60);

    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(t2);
    };
  }, []);

  // ✅ GLOBAL horizontal overflow kill (fixes desktop scroll too)
  useEffect(() => {
    if (typeof document === "undefined") return;

    const html = document.documentElement;
    const body = document.body;

    const prevHtml = html.style.overflowX;
    const prevBody = body.style.overflowX;

    html.style.overflowX = "hidden";
    body.style.overflowX = "hidden";

    return () => {
      html.style.overflowX = prevHtml;
      body.style.overflowX = prevBody;
    };
  }, []);

  // ✅ SEO without library (Homepage)
  useEffect(() => {
    const title = "Brand-Ignite | Branding & Growth Partners";
    const desc =
      "Brand-Ignite partners with founders and leadership teams to build credibility, authority, and long-term growth — without shortcuts, hype, or reputational risk.";
    const url = "https://brand-ignite.com/";

    // ✅ Use your OG banner here (1408×736 is OK)
    const OG_IMAGE = "https://brand-ignite.com/og-image.jpg";

    document.title = title;

    // Standard
    setMetaTag("name", "description", desc);
    setMetaTag(
      "name",
      "keywords",
      "branding agency, brand strategy, growth partner, startup branding, healthcare branding, digital branding, branding agency india, branding agency bangalore"
    );

    // Open Graph
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:image", OG_IMAGE);

    // ✅ Add site name (helps Google display “Brand-Ignite”)
    setMetaTag("property", "og:site_name", "Brand-Ignite");

    // Twitter
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", desc);
    setMetaTag("name", "twitter:image", OG_IMAGE);

    // Canonical
    setCanonical(url);

    // ✅ WebSite JSON-LD (NO SearchAction → stops ?q= discovery)
    upsertJsonLd("jsonld-website", {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Brand-Ignite",
      alternateName: [
        "Brand Ignite",
        "Brand Ignite Agency",
        "Brand-Ignite Branding & Growth Partners",
      ],
      url,
    });

    return () => {
      const el = document.getElementById("jsonld-website");
      if (el) el.remove();
    };
  }, []);

  const closePopup = () => {
    dismissedWhileInViewRef.current = true;
    setPopupOpen(false);
  };

  const openPopup = () => {
    if (dismissedWhileInViewRef.current) return;
    setPopupOpen(true);
  };

  // ✅ Hero title kept visually stable to reduce CLS.
  // Scroll animations are kept on decorative elements only, not on the main H1 layout.

  // ✅ Auto close after POPUP_MS whenever popup opens
  useEffect(() => {
    if (!popupOpen) {
      if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
      return;
    }

    if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);

    autoCloseTimerRef.current = setTimeout(() => {
      setPopupOpen(false);
    }, POPUP_MS);

    return () => {
      if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    };
  }, [popupOpen]);

  // ✅ Show popup when section enters view (scroll down AND up)
  useEffect(() => {
    const el = practiceTriggerRef.current;
    if (!el || typeof window === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          openPopup();
        } else {
          dismissedWhileInViewRef.current = false;
          setPopupOpen(false);

          if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
          autoCloseTimerRef.current = null;
        }
      },
      { root: null, threshold: 0.18, rootMargin: "-30% 0px -30% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="relative bg-white font-mont overflow-x-hidden" style={{ overflowX: "clip" }}>
      <PracticePopup open={popupOpen} onClose={closePopup} />

      {/* ✅ Speed fix: do not load mobile GLB/model-viewer on first screen.
          Keeping only the lighter image element on desktop avoids extra mobile JS/network work. */}
      {!isSmall && <FallingBrandElement />}

      {/* ✅ SEO-only text block (helps Google index SPAs) */}
      <section className="sr-only">
        <h2>Branding & Growth Partner</h2>
        <p>
          Brand-Ignite is a branding and growth partner for founders, leadership teams, and
          healthcare brands. We help build trust, credibility, authority, and long-term growth
          through brand strategy, design systems, content, and performance marketing.
        </p>
      </section>

      {/* ✅ Background glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-60 top-[-140px] h-[760px] w-[760px] rounded-full bg-brand-violet/10 blur-[190px]" />
        <div className="absolute right-[-340px] top-[-220px] h-[820px] w-[820px] rounded-full bg-brand-magenta/10 blur-[210px]" />
        <div className="absolute left-[35%] top-[35%] h-[860px] w-[860px] rounded-full bg-brand-navy/10 blur-[220px]" />
      </div>

      {/* ✅ HERO */}
      <section className="relative z-[5] min-h-[100vh] overflow-hidden overflow-x-hidden bg-black text-white">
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

        <OrbitCluster />

        <Container className="relative z-10 pt-16 pb-10 sm:pt-24 sm:pb-16">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal delay={0}>
                <div className="mb-4 inline-flex items-center gap-2 text-xs tracking-wide text-white/70">
                  Founder-led • No shortcuts • Reputation-safe growth
                </div>
              </Reveal>

              <Reveal delay={90}>
                <motion.h1
                  ref={titleRef}
                  className="mt-12 select-none font-bold leading-[0.92] tracking-tight
                             text-[44px] sm:text-[76px] md:text-[92px] lg:text-[108px] xl:text-[132px]"
                  initial={isSmall ? { opacity: 0, y: 18 } : false}
                  animate={isSmall ? { opacity: 1, y: 0 } : false}
                  transition={
                    isSmall ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] } : undefined
                  }
                  style={{
                    transform: "none",
                    transformOrigin: "left bottom",
                  }}
                >
                  BRAND <span className="text-white">IGNITE</span>
                  <span className="sr-only">
                    {" "}
                    – Branding and Growth Partner for Founders and Healthcare Brands
                  </span>
                </motion.h1>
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
                  <span>
                    Brand-Ignite partners with founders and leadership teams to build credibility,
                    authority, and long-term growth —
                  </span>{" "}
                  <span className="block sm:inline">
                    without shortcuts, hype, or reputational risk.
                  </span>
                </p>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <NavLink
                    to="/contact"
                    className="
                      rounded-2xl border border-white/20 bg-white/15
                      px-6 py-4 sm:py-3
                      text-center text-sm font-extrabold text-white
                      backdrop-blur hover:bg-white/20
                    "
                  >
                    Book a Call
                  </NavLink>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="h-[34vh] sm:h-[45vh]" />
        </Container>

        
      </section>

      {/* ✅ Keep all sections, but reserve their height before lazy code loads.
          This avoids the large CLS jump while still improving initial load. */}
      <SectionReserve minHeight={SECTION_HEIGHTS.philosophy}>
        {loadBelowFold && (
          <LazyBlock>
            <SectionPhilosophy />
          </LazyBlock>
        )}
      </SectionReserve>

      <SectionReserve minHeight={SECTION_HEIGHTS.howWeWork} innerRef={practiceTriggerRef}>
        {loadBelowFold && (
          <LazyBlock>
            <SectionHowWeWork />
          </LazyBlock>
        )}
      </SectionReserve>

      <SectionReserve minHeight={SECTION_HEIGHTS.impact}>
        {loadBelowFold && (
          <LazyBlock>
            <SectionImpactArc />
          </LazyBlock>
        )}
      </SectionReserve>

      <SectionReserve minHeight={SECTION_HEIGHTS.who}>
        {loadBelowFold && (
          <LazyBlock>
            <SectionWhoWeWorkWith />
          </LazyBlock>
        )}
      </SectionReserve>

      <SectionReserve minHeight={SECTION_HEIGHTS.split}>
        {loadBelowFold && (
          <LazyBlock>
            <SectionSplitReveal />
          </LazyBlock>
        )}
      </SectionReserve>

      <SectionReserve minHeight={SECTION_HEIGHTS.footer}>
        {loadBelowFold && (
          <LazyBlock>
            <Footer />
          </LazyBlock>
        )}
      </SectionReserve>
    </main>
  );
}
