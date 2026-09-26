// src/pages/Healthcare.jsx
// ✅ Desktop unchanged
// ✅ Principles orbit: responsive fixes for tablet + mobile
// ✅ SEO added (React 19 safe, NO react-helmet):
//    - title + meta description
//    - canonical
//    - OG + Twitter tags
//    - JSON-LD (ProfessionalService) for richer SEO

import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Footer from "../components/Footer";
import { NavLink } from "react-router-dom";

// ✅ Images (make sure these paths exist)
import heroHealthcare from "../assets/img/healthcare.jpg";
import doctorPatient from "../assets/img/doctor-patient.jpg";
import hospitalCorridor from "../assets/img/ff.jpg";
import glassAbstract from "../assets/img/swd.jpg";
import midScoreImage from "../assets/img/proof.png";
import bottleHero from "../assets/img/kl.png";
import bottleHero1 from "../assets/img/t.png";
// ✅ Video (make sure this path exists)
import heroVideo from "../assets/video/0_3d_Abstract_3840x2160.mp4";

// engagement images
import lifecycle1 from "../assets/img/strategy.jpg";
import lifecycle2 from "../assets/img/3D illustrations __ Behance.jpg";
import lifecycle3 from "../assets/img/commertial.png";
import lifecycle4 from "../assets/img/download (8).jpg";

/* =========================================================
   ✅ SEO HELPERS (NO LIBRARY)
========================================================= */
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

function setJsonLd(id, data) {
  if (typeof document === "undefined") return;
  const scriptId = `jsonld-${id}`;
  let script = document.getElementById(scriptId);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = scriptId;
    document.head.appendChild(script);
  }
  script.text = JSON.stringify(data);
}

/* =========================================================
   ✅ BRAND
========================================================= */
const BRAND = {
  a: "#8B5CF6",
  b: "#8657deff",
  c: "#8B5CF6",
  d: "#243d2dff",
};

/* ---------------- OVERLAY CONTROL PANEL ---------------- */
const OVERLAYS = {
  enabled: true,
  imageVeilOpacity: 0.08,
  sectionTintOpacity: 0.16,
  orbOpacity: 0.28,
  ribbonOpacity: 0.18,
  gridOpacity: 0.08,
  sparklesOpacity: 0.22,
};

/* ✅ Popup time (increase here) */
const POPUP_MS = 20000; // 20 seconds

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** ✅ Prevent "Target ref is defined but not hydrated" */
function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/* =========================================================
   ✅ SECTION POPUP (RIGHT CORNER)
========================================================= */
function HealthcarePopup({ open, onClose }) {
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
          className="fixed inset-0 z-[999999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
        >
          {/* ✅ Backdrop (click anywhere to close) */}
          <button
            aria-label="Close popup"
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
            style={{ backdropFilter: "blur(6px)" }}
          />

          {/* ✅ Right-corner container */}
          <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 flex justify-end">
            <motion.div
              initial={{
                opacity: 0,
                x: 40,
                y: 10,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: 40,
                y: 10,
                scale: 0.98,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative w-full sm:w-[420px] max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12] text-white shadow-[0_40px_140px_rgba(0,0,0,0.85)]"
              style={{ maxHeight: "calc(100vh - 32px)" }}
              // ✅ prevent backdrop click when clicking inside card
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="h-[3px] w-full"
                style={{
                  background: `linear-gradient(90deg, ${BRAND.a} 0%, ${BRAND.b} 55%, ${BRAND.c} 100%)`,
                }}
              />

              <div className="max-h-[calc(100vh-80px)] overflow-y-auto p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs tracking-[0.22em] text-white/70">BRAND-IGNITE · HEALTHCARE</div>

                    <h3 className="mt-2 text-2xl font-bold leading-tight">Let’s connect.</h3>

                    <p className="mt-2 text-sm leading-6 text-white/75">
                      Want a healthcare-safe branding plan? Share your specialty + goal — we’ll suggest a clear next step
                      (ethical, doctor-first, trust-led).
                    </p>
                  </div>

                  <button
                    onClick={onClose}
                    className="shrink-0 rounded-xl p-2 text-white/80 hover:bg-white/10 hover:text-white"
                    aria-label="Close"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <NavLink
                    to="/contact"
                    onClick={onClose}
                    className="rounded-2xl bg-white px-5 py-3 text-center text-sm font-extrabold text-black hover:opacity-90"
                  >
                    Connect with us
                  </NavLink>

                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-center text-sm font-bold text-white hover:bg-white/10"
                  >
                    Dismiss
                  </button>
                </div>

                <div className="mt-5 text-xs text-white/55">
                  Auto-closes in {Math.round(POPUP_MS / 1000)} seconds • Press{" "}
                  <span className="text-white/80">Esc</span> to close
                </div>
              </div>

              <div
                className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full blur-[90px]"
                style={{ background: `${BRAND.b}40` }}
              />
              <div
                className="pointer-events-none absolute -left-24 -bottom-28 h-72 w-72 rounded-full blur-[90px]"
                style={{ background: `${BRAND.a}40` }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   ✅ Text disappear → reappear (loop)
========================================================= */
function DisappearReappearText({
  lines = [],
  className = "",
  lineClassName = "",
  showFor = 2.2,
  hideFor = 0.7,
  stagger = 0.08,
}) {
  const cycle = showFor + hideFor;

  return (
    <div className={className}>
      {lines.map((t, i) => (
        <motion.div
          key={`${t}-${i}`}
          className={lineClassName}
          initial={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          animate={{
            opacity: [1, 1, 0, 0, 1],
            y: [0, 0, -6, -6, 0],
            filter: ["blur(0px)", "blur(0px)", "blur(8px)", "blur(8px)", "blur(0px)"],
          }}
          transition={{
            duration: cycle,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, showFor / cycle, (showFor + hideFor * 0.35) / cycle, (showFor + hideFor) / cycle, 1],
            delay: i * stagger,
          }}
        >
          {t}
        </motion.div>
      ))}
    </div>
  );
}

/* =========================================================
   ✅ Extra visual layers (colorful but subtle)
========================================================= */
function Sparkles({ count = 26 }) {
  if (!OVERLAYS.enabled || OVERLAYS.sparklesOpacity <= 0) return null;

  const dots = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const left = (i * 37) % 100;
      const top = (i * 23) % 100;
      const size = 2 + ((i * 13) % 4);
      const delay = (i % 8) * 0.25;
      const dur = 3.6 + (i % 6) * 0.55;
      const colors = [BRAND.a, BRAND.b, BRAND.c, BRAND.d];
      const color = colors[i % colors.length];
      return { left, top, size, delay, dur, color };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0">
      {dots.map((d, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: d.color,
            opacity: OVERLAYS.sparklesOpacity,
            filter: "blur(0.2px)",
            boxShadow: `0 0 18px ${d.color}66`,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [OVERLAYS.sparklesOpacity * 0.55, OVERLAYS.sparklesOpacity, OVERLAYS.sparklesOpacity * 0.55],
          }}
          transition={{
            duration: d.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: d.delay,
          }}
        />
      ))}
    </div>
  );
}

function GlowEdge() {
  if (!OVERLAYS.enabled) return null;
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(60% 45% at 50% 0%, ${BRAND.a}33 0%, transparent 62%),
             radial-gradient(55% 55% at 0% 30%, ${BRAND.c}22 0%, transparent 62%),
             radial-gradient(55% 55% at 100% 35%, ${BRAND.b}22 0%, transparent 62%)`,
          opacity: 0.9,
        }}
      />
    </div>
  );
}

function SectionTint() {
  if (!OVERLAYS.enabled || OVERLAYS.sectionTintOpacity <= 0) return null;
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(50% 50% at 18% 22%, ${BRAND.a}28 0%, transparent 60%),
                     radial-gradient(50% 50% at 84% 24%, ${BRAND.b}26 0%, transparent 62%),
                     radial-gradient(50% 50% at 58% 82%, ${BRAND.c}24 0%, transparent 64%),
                     linear-gradient(180deg, rgba(246,247,251,0.6) 0%, rgba(246,247,251,0) 60%)`,
        opacity: OVERLAYS.sectionTintOpacity,
      }}
    />
  );
}

/* =========================================================
   TRUST — Chat/Capsule bubble card UI
========================================================= */
function TrustBubbleCard({ title, desc }) {
  return (
    <div
      className="relative rounded-[26px] px-6 py-5"
      style={{
        background: "linear-gradient(135deg, #12061f 0%, #1c0b33 60%, #000000 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 22px 60px rgba(0,0,0,0.55)",
      }}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-[2px] w-16 rounded-full" style={{ background: "#6d28d9" }} />
        <span className="text-[11px] font-medium tracking-wide text-white/70"></span>
      </div>

      <p className="text-[15px] font-semibold text-white">{title}</p>
      <p className="mt-2 text-[13.5px] leading-6 text-white/70">{desc}</p>
    </div>
  );
}

function TrustTravelCard({ p, item, index }) {
  const cornerFrom = (corner) => {
    switch (corner) {
      case "tl":
        return { x: -760, y: -420 };
      case "tr":
        return { x: 760, y: -420 };
      case "bl":
        return { x: -760, y: 420 };
      case "br":
      default:
        return { x: 760, y: 420 };
    }
  };

  const from = cornerFrom(item.from);

  const x = useTransform(p, [0, 1], [from.x, item.toX]);
  const y = useTransform(p, [0, 1], [from.y, item.toY]);
  const opacity = useTransform(p, [0, 0.22, 1], [0, 1, 1]);
  const scale = useTransform(p, [0, 1], [0.94, 1]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-auto"
      style={{
        translateX: "-50%",
        translateY: "-50%",
        x,
        y,
        opacity,
        scale,
        width: item.w,
        zIndex: 20 + index,
      }}
    >
      <motion.div animate={{ y: [0, -9, 0] }} transition={{ duration: 5.1 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}>
        <TrustBubbleCard title={item.title} desc={item.desc} />
      </motion.div>
    </motion.div>
  );
}

function TrustScrollCards({ points, sectionRef }) {
  const mounted = useMounted();

  const { scrollYProgress } = useScroll(
    mounted ? { target: sectionRef, offset: ["start 0.85", "end 0.45"] } : { offset: ["start 0.85", "end 0.45"] }
  );

  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 20, mass: 0.35 });

  return (
    <>
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {points.map((it, idx) => (
          <TrustTravelCard key={it.title} p={p} item={it} index={idx} />
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:hidden">
        {points.map((c, idx) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.06 }}
          >
            <TrustBubbleCard title={c.title} desc={c.desc} />
          </motion.div>
        ))}
      </div>
    </>
  );
}

function TrustDesignedSection({ BRAND, imageSrc, points }) {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} id="trust" className="relative w-full overflow-hidden bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="relative mx-auto w-full max-w-[1480px]">
        <p className="text-xs tracking-[0.28em] text-black/40">BRAND-IGNITE · HEALTHCARE BRANDING</p>

        <div className="mx-auto mt-10 max-w-[980px] text-center">
          <p className="text-[12px] font-medium tracking-[0.28em] text-black/40">TRUST SYSTEM</p>

          <h2 className="mt-4 text-balance text-[46px] font-semibold leading-[0.95] tracking-tight md:text-[92px]">
            <span   
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }}
            >
              Brand
            </span>{" "}
            <span className="text-black">is designed.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[72ch] text-base leading-relaxed text-black/65 md:text-lg">
            We design the system so reputation compounds across every touchpoint — with clarity, consistency, and patient-safe ethics.
          </p>
        </div>

        <div className="relative mx-auto mt-16 md:mt-20">
          <div className="relative mx-auto flex min-h-[560px] items-center justify-center pt-16 md:min-h-[620px] md:pt-24">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
              style={{ background: BRAND.b, opacity: 0.08 }}
            />

            <motion.div className="relative z-10" animate={{ y: [0, -14, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}>
              <motion.img
                src={imageSrc}
                alt="Trust visual"
                draggable={false}
                className="select-none object-contain"
                style={{
                  width: "clamp(240px, 30vw, 520px)",
                  height: "clamp(240px, 30vw, 520px)",
                  filter: "drop-shadow(0 28px 80px rgba(0,0,0,0.18)) saturate(1.05)",
                  opacity: 0.98,
                }}
              />
            </motion.div>

            <TrustScrollCards points={points} sectionRef={sectionRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ✅ PRINCIPLES ORBIT — RESPONSIVE FIX
========================================================= */
function OrbitPrinciples({ principles, BRAND, glassAbstract }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // ✅ mobile carousel helper
  const [userInteracting, setUserInteracting] = useState(false);
  const touchRef = useRef({ x: 0, y: 0 });

  const stageRef = useRef(null);

  const GAP_DESKTOP = 64;
  const GAP_TABLET = 48;

  const SHIFT_DESKTOP = { x: -160, y: -60 };
  const SHIFT_TABLET = { x: -95, y: -35 };

  const [geom, setGeom] = useState({
    w: 0,
    h: 0,
    cardW: 320,
    cardH: 170,
    rx: 280,
    ry: 190,
    isTablet: false,
    isMobile: false,
    shiftX: SHIFT_DESKTOP.x,
    shiftY: SHIFT_DESKTOP.y,
    gap: GAP_DESKTOP,
  });

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const compute = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;

      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;

      const gap = isTablet ? GAP_TABLET : GAP_DESKTOP;
      const shiftX = isTablet ? SHIFT_TABLET.x : SHIFT_DESKTOP.x;
      const shiftY = isTablet ? SHIFT_TABLET.y : SHIFT_DESKTOP.y;

      const cardW = isTablet ? Math.min(280, Math.max(220, w * 0.44)) : Math.min(320, Math.max(240, w * 0.44));
      const cardH = isTablet ? 158 : 170;

      const safeX = w / 2 - cardW / 2 - 26 - Math.abs(shiftX);
      const safeY = h / 2 - cardH / 2 - 26 - Math.abs(shiftY);

      const N = Math.max(3, principles.length);

      const minRx = ((cardW + gap) * N) / (2 * Math.PI);
      const minRy = ((cardH + gap * 0.55) * N) / (2 * Math.PI);

      const rxCap = isTablet ? 320 : 380;
      const ryCap = isTablet ? 220 : 260;

      const rx = Math.max(minRx, Math.min(rxCap, safeX));
      const ry = Math.max(minRy, Math.min(ryCap, safeY));

      setGeom({ w, h, cardW, cardH, rx, ry, isTablet, isMobile, shiftX, shiftY, gap });
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [principles.length]);

  useEffect(() => {
    if (geom.isMobile) return;
    if (paused) return;
    const id = setInterval(() => setActive((v) => (v + 1) % principles.length), 2200);
    return () => clearInterval(id);
  }, [paused, principles.length, geom.isMobile]);

  useEffect(() => {
    if (!geom.isMobile) return;
    if (paused) return;
    if (userInteracting) return;
    const id = setInterval(() => setActive((v) => (v + 1) % principles.length), 2400);
    return () => clearInterval(id);
  }, [paused, principles.length, geom.isMobile, userInteracting]);

  const positions = useMemo(() => {
    const total = principles.length;
    return principles.map((_, i) => {
      const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
      const x = Math.cos(angle) * geom.rx + geom.shiftX;
      const y = Math.sin(angle) * geom.ry + geom.shiftY;
      return { x, y };
    });
  }, [principles, geom.rx, geom.ry, geom.shiftX, geom.shiftY]);

  const goNext = () => setActive((a) => (a + 1) % principles.length);
  const goPrev = () => setActive((a) => (a - 1 + principles.length) % principles.length);

  const onTouchStart = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    setUserInteracting(true);
    touchRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    const t = e.changedTouches?.[0];
    if (!t) {
      setUserInteracting(false);
      return;
    }
    const dx = t.clientX - touchRef.current.x;
    const dy = t.clientY - touchRef.current.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
    window.setTimeout(() => setUserInteracting(false), 260);
  };

  return (
    <section id="principles" className="relative w-full px-6 py-16 md:px-12 md:py-24">
      <div className="absolute inset-0 -z-10">
        <img src={glassAbstract} alt="Abstract background" className="h-full w-full object-cover opacity-[0.92]" style={{ filter: "saturate(1.15) contrast(1.05)" }} />
        <GlowEdge />
      </div>

      <div className="grid w-full gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div
            ref={stageRef}
            className={cn("relative w-full overflow-hidden rounded-[32px] border border-white/25 bg-white/10 backdrop-blur-2xl", "hidden md:block")}
            style={{
              height: geom.isTablet ? 520 : 600,
              boxShadow: `0 30px 90px rgba(0,0,0,0.18)`,
            }}
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: BRAND.a, opacity: 0.16 }} />

            <div className="absolute inset-0">
              {principles.map((p, i) => {
                const isActive = active === i;
                const pos = positions[i];

                return (
                  <motion.button
                    key={p.k}
                    type="button"
                    onClick={() => setActive(i)}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-left"
                    style={{ width: geom.cardW, zIndex: isActive ? 30 : 10 }}
                    animate={{
                      x: pos.x,
                      y: pos.y + (isActive ? -10 : 0),
                      scale: isActive ? 1.06 : 0.95,
                      opacity: isActive ? 1 : 0.62,
                    }}
                    transition={{ type: "spring", stiffness: 180, damping: 18 }}
                    whileHover={{ scale: isActive ? 1.07 : 0.99, opacity: 1, y: pos.y - 10 }}
                  >
                    <div className={cn("rounded-[26px] border p-6 backdrop-blur-2xl transition-shadow", isActive ? "border-white/40 bg-white/20" : "border-white/20 bg-white/10")} style={{ boxShadow: isActive ? `0 26px 80px rgba(0,0,0,0.22)` : `0 14px 44px rgba(0,0,0,0.14)` }}>
                      <div className="mb-3 h-[2px] w-20 rounded-full" style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }} />
                      <p className="text-sm font-semibold text-white">{p.k}</p>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">{p.v}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="md:hidden">
            <div
              className="relative overflow-hidden rounded-[32px] border border-white/25 bg-white/10 p-5 backdrop-blur-2xl"
              style={{ boxShadow: `0 24px 70px rgba(0,0,0,0.22)` }}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full blur-[90px]" style={{ background: `${BRAND.b}55` }} />
              <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full blur-[90px]" style={{ background: `${BRAND.a}55` }} />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(12px)" }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="rounded-[26px] border border-white/25 bg-white/10 p-6" style={{ boxShadow: `0 18px 60px rgba(0,0,0,0.18)` }}>
                    <div className="mb-3 h-[2px] w-20 rounded-full" style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }} />
                    <p className="text-sm font-semibold text-white">{principles[active]?.k}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{principles[active]?.v}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-[11px] text-white/55">Swipe • Auto rotates</div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={goPrev} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
                    Prev
                  </button>
                  <button type="button" onClick={goNext} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
                    Next
                  </button>
                </div>
              </div>

              <div className="mt-4 flex justify-center gap-2">
                {principles.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    className="h-2.5 w-2.5 rounded-full border border-white/25"
                    style={{
                      background: i === active ? BRAND.b : "rgba(255,255,255,0.10)",
                      boxShadow: i === active ? `0 0 18px ${BRAND.b}88` : "none",
                    }}
                    aria-label={`Go to principle ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 md:flex md:justify-end">
          <div className="w-full md:max-w-[360px]">
            <div className="rounded-[32px] border border-white/25 bg-white/10 p-8 backdrop-blur-2xl">
              <p className="text-xs tracking-[0.22em] text-white/70">HEALTHCARE PRINCIPLES</p>

              <h2 className="mt-4 text-[48px] font-semibold leading-[0.9] tracking-tight md:text-[60px]">
                <span className="block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b})` }}>
                  Healthcare
                </span>
                <span className="block text-white">are</span>
                <span className="block text-white">the</span>
                <span className="block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${BRAND.b}, ${BRAND.c})` }}>
                  framework
                </span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-white">
                In healthcare branding, ethics aren’t guidelines — they are the structure that holds trust together.
              </p>

              <div className="mt-6 h-[2px] w-full rounded-full" style={{ background: BRAND.b, opacity: 0.45 }} />
            </div>

            <div className="mt-4 rounded-[26px] border border-white/20 bg-white/10 p-6 backdrop-blur-2xl">
              <p className="text-sm font-semibold text-white">{principles[active]?.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{principles[active]?.v}</p>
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
          "relative w-full text-left rounded-[24px] border border-white/15 bg-white/8",
          "shadow-[0_18px_44px_rgba(0,0,0,0.20)] backdrop-blur-2xl",
          "px-7 py-7 transition-colors duration-200"
        )}
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.06) 100%)",
        }}
      >
        <span
          className={cn("absolute left-7 top-0 h-[2px] w-20 rounded-full opacity-0 transition-opacity duration-200", "group-hover:opacity-80")}
          style={{ background: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }}
        />

        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-6 text-white">{item.title}</p>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">{item.metric}</p>
          </div>

          <div className="mt-1 flex shrink-0 items-center">
            <div className="relative h-9 w-9 rounded-full border border-white/15 bg-white/10 transition-all duration-200">
              <div
                className={cn(
                  "absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                  "opacity-40 transition-opacity duration-200",
                  open ? "opacity-90" : "group-hover:opacity-75"
                )}
                style={{ background: BRAND.b, boxShadow: `0 0 22px ${BRAND.b}88` }}
              />
            </div>
          </div>
        </div>

        <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.2, ease: "easeOut" }} className="overflow-hidden">
          <p className="mt-4 max-w-[60ch] text-[14px] leading-7 text-white/75">{item.detail}</p>
          <div className="mt-5 h-[1px] w-full bg-white/10" />
          <div className="mt-3 h-[2px] w-24 rounded-full" style={{ background: BRAND.b, opacity: 0.6 }} />
        </motion.div>

        {!open && <div className="mt-5 h-[1px] w-full bg-white/10" />}
      </button>
    </motion.div>
  );
}

function ProofPosterSection({ items, imageSrc, midImageSrc }) {
  const mounted = useMounted();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll(mounted ? { target: ref, offset: ["start end", "end start"] } : { offset: ["start end", "end start"] });

  const flowY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const flowRotate = useTransform(scrollYProgress, [0, 1], [-7, 7]);
  const flowScale = useTransform(scrollYProgress, [0, 1], [0.99, 1.02]);
  const titleShift = useTransform(scrollYProgress, [0, 1], [0, -10]);

  const left = items.slice(0, 2);
  const right = items.slice(2);

  return (
    <section ref={ref} id="scorecard" className="relative w-full overflow-hidden px-6 py-20 md:px-12 md:py-28" style={{ backgroundColor: "#040b0eff" }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(900px 600px at 10% 18%, ${BRAND.a}18 0%, transparent 60%),
            radial-gradient(900px 600px at 90% 22%, ${BRAND.b}1a 0%, transparent 62%),
            radial-gradient(900px 700px at 50% 92%, ${BRAND.c}14 0%, transparent 64%),
            linear-gradient(180deg, rgba(4,11,14,1) 0%, rgba(15,6,26,1) 60%, rgba(4,11,14,1) 100%)
          `,
        }}
      />
      <Sparkles count={22} />

      <div className="relative mx-auto w-full max-w-[1480px]">
        <div className="relative min-h-[240px] md:min-h-[280px]">
          <div className="flex items-center justify-between gap-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-white/65">BRAND-IGNITE · HEALTHCARE BRANDING</p>
          </div>

          <div className="relative mt-6">
            <div className="pointer-events-none absolute -left-2 -top-10 select-none text-[84px] font-extrabold leading-none tracking-tight text-white/10 md:-top-16 md:text-[140px]">PROOF</div>

            <motion.h2 style={{ y: titleShift }} className="relative z-10 text-balance text-[56px] font-bold leading-[0.86] tracking-tight md:text-[104px]">
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${BRAND.a}, ${BRAND.b}, ${BRAND.c})` }}>
                Proof
              </span>
              <span className="block text-white">you can measure</span>
            </motion.h2>

            <div className="mt-5 h-[2px] w-28 rounded-full" style={{ background: BRAND.b, opacity: 0.65 }} />

            <p className="mt-4 max-w-[66ch] text-[15px] leading-7 text-white/70">
              Clear signals that reflect trust, authority, and consistency — designed for healthcare decisions, not vanity metrics.
            </p>
          </div>
        </div>

        <div className="relative mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="space-y-6">{left.map((it) => <ScoreCardEditorial key={it.title} item={it} />)}</div>
          </div>

          <div className="hidden lg:block lg:col-span-4">
            <div className="relative flex h-full items-center justify-center">
              <motion.div style={{ y: flowY, rotate: flowRotate, scale: flowScale }} className="pointer-events-none relative">
                <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]" style={{ background: BRAND.b, opacity: 0.18 }} />
                {!!midImageSrc && (
                  <img
                    src={midImageSrc}
                    alt="Center visual"
                    className="select-none object-contain"
                    draggable={false}
                    style={{
                      width: "clamp(260px, 22vw, 420px)",
                      height: "clamp(260px, 22vw, 420px)",
                      opacity: 0.98,
                      filter: "drop-shadow(0 24px 90px rgba(0,0,0,0.30)) saturate(1.12)",
                    }}
                  />
                )}
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="space-y-6">{right.map((it) => <ScoreCardEditorial key={it.title} item={it} />)}</div>
          </div>
        </div>

        {!!imageSrc && (
          <div className="pointer-events-none absolute right-[2%] top-[10%] hidden lg:block">
            <motion.div style={{ y: flowY, rotate: flowRotate, scale: flowScale }} className="relative">
              <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]" style={{ background: BRAND.a, opacity: 0.12 }} />
              <img
                src={imageSrc}
                alt="Purple flow"
                className="block select-none object-contain"
                draggable={false}
                style={{
                  width: "clamp(240px, 22vw, 360px)",
                  height: "clamp(240px, 22vw, 360px)",
                  opacity: 0.94,
                  filter: "drop-shadow(0 30px 100px rgba(0,0,0,0.32)) saturate(1.10)",
                }}
              />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   ✅ ENGAGEMENT — Glow Glass NFT-style card
========================================================= */
function GlowGlassCard({ title, desc, tag = "", imageSrc, accent = BRAND.a, active = false, onClick, index = 0 }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="group relative w-full text-left"
      initial={false}
      whileHover={{ y: -12, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      animate={{ y: active ? -14 : 0, scale: active ? 1.03 : 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="pointer-events-none absolute -inset-8 rounded-[34px] blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(closest-side, ${accent}55 0%, transparent 62%)` }} />

      <div
        className="relative rounded-[30px] p-[1.6px]"
        style={{
          background: `
            radial-gradient(140% 120% at 50% 0%, ${accent}aa 0%, transparent 56%),
            linear-gradient(135deg, ${accent}bb 0%, rgba(255,255,255,0.08) 45%, ${accent}77 100%)
          `,
          boxShadow: active ? `0 34px 140px ${accent}33, 0 18px 70px rgba(0,0,0,0.55)` : `0 18px 70px rgba(0,0,0,0.55)`,
        }}
      >
        <div
          className="relative overflow-hidden rounded-[28px] px-8 pb-8 pt-8"
          style={{
            background:
              "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 35%, rgba(0,0,0,0.35) 100%), linear-gradient(180deg, rgba(18,6,31,0.92) 0%, rgba(7,2,16,0.97) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 p-6">
            <div className="h-full w-full rounded-[22px]" style={{ border: "1px solid rgba(255,255,255,0.12)", boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.04), inset 0 0 46px ${accent}22` }} />
          </div>

          <div className="pointer-events-none absolute -top-24 left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-full blur-3xl opacity-60" style={{ background: `${accent}55` }} />

          <motion.div className="relative z-10 flex justify-center pt-4" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.8 + index * 0.25, repeat: Infinity, ease: "easeInOut" }}>
            <div className="relative">
              <div className="absolute -inset-7 rounded-full blur-2xl opacity-70" style={{ background: `${accent}33` }} />
              <img src={imageSrc} alt={title} draggable={false} className="relative h-[150px] w-[150px] select-none object-contain" style={{ filter: "drop-shadow(0 22px 70px rgba(0,0,0,0.55)) saturate(1.12)" }} />
            </div>
          </motion.div>

          <div className="relative z-10 mt-6 text-center">
            <p className="text-[18px] font-semibold text-white/90">{title}</p>

            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-white/10" />
              <span className="h-[2px] w-20 rounded-full" style={{ background: accent, opacity: 0.85 }} />
              <span className="h-[2px] w-10 rounded-full bg-white/10" />
            </div>

            <p className="mx-auto mt-4 max-w-[40ch] text-[12.5px] leading-6 text-white/65">{desc}</p>
            <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/55">{tag}</p>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function EngagementGlowSection({ cards }) {
  const [active, setActive] = useState(1);
  const pauseRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (pauseRef.current) return;
      setActive((v) => (v + 1) % cards.length);
    }, 2400);
    return () => clearInterval(id);
  }, [cards.length]);

  return (
    <section id="engagement" className="relative w-full overflow-hidden px-6 py-20 md:px-12 md:py-28" style={{ backgroundColor: "#868095ff" }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(900px 640px at 12% 22%, rgba(212, 206, 228, 0.22) 0%, transparent 60%),
            radial-gradient(900px 640px at 88% 26%, rgba(86, 16, 177, 0.18) 0%, transparent 62%),
            radial-gradient(900px 740px at 50% 92%, rgba(183, 80, 165, 0.14) 0%, transparent 64%),
            linear-gradient(180deg, rgba(11, 3, 30, 1) 0%, rgba(166, 162, 173, 1) 52%, rgba(21, 8, 52, 1) 100%)
          `,
        }}
      />
      <Sparkles count={18} />

      <div className="relative mx-auto w-full max-w-[1480px]">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-white/60">BRAND-IGNITE · DELIVERY</p>
          <h2 className="mt-4 text-balance text-[36px] font-semibold tracking-tight text-white md:text-[58px]">Engagement Model</h2>
          <p className="mx-auto mt-4 max-w-[72ch] text-[15px] leading-7 text-white/70">
            A structured partnership — built for consistency, ethical storytelling, and compounding trust over time.
          </p>
        </div>

        <div className="mt-14" onMouseEnter={() => (pauseRef.current = true)} onMouseLeave={() => (pauseRef.current = false)}>
          {/* ✅ CARD ALIGNMENT FIX:
              - center each card within its grid cell
              - prevent weird left/right stretch at large widths
          */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:items-end justify-items-center">
            {cards.map((c, idx) => {
              const isActive = idx === active;
              const liftClass = idx === 1 ? "lg:-translate-y-4" : idx === 2 ? "lg:-translate-y-8" : "";

              return (
                <div
                  key={c.title}
                  className={cn("w-full max-w-[360px]", liftClass)}
                >
                  <GlowGlassCard
                    index={idx}
                    title={c.title}
                    desc={c.desc}
                    tag={c.tag}
                    imageSrc={c.img}
                    accent={c.accent}
                    active={isActive}
                    onClick={() => {
                      pauseRef.current = true;
                      setActive(idx);
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-center gap-2">
            {cards.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  pauseRef.current = true;
                  setActive(i);
                }}
                className="h-2.5 w-2.5 rounded-full border border-white/25"
                style={{
                  background: i === active ? BRAND.b : "rgba(255,255,255,0.10)",
                  boxShadow: i === active ? `0 0 18px ${BRAND.b}88` : "none",
                }}
                aria-label={`Go to engagement card ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ✅ HERO (UPDATED)
========================================================= */
function SupportingInnovatorsHero({ heroRef, heroProg, heroContentY }) {
  const heroVid = heroVideo;

  const imgY = useTransform(heroProg, [0, 1], [0, 24]);
  const imgScale = useTransform(heroProg, [0, 1], [1.0, 1.04]);

  return (
    <section ref={heroRef} className="relative isolate w-full overflow-hidden bg-[#05010f]">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-0 top-0 h-full w-full"
          style={{
            background: `
              radial-gradient(1100px 900px at 0% 0%,
                rgba(94,53,177,0.78) 0%,
                rgba(139,92,246,0.55) 26%,
                rgba(30,10,60,0.92) 52%,
                rgba(5,1,15,1) 78%
              )
            `,
          }}
        />
        <div className="absolute inset-0 opacity-[0.16]" style={{ background: "radial-gradient(circle at 12% 18%, rgba(255,255,255,0.10), transparent 62%)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05010f]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1480px] items-stretch gap-10 px-6 pt-20 md:px-12 lg:grid-cols-12">
        <motion.div style={{ y: heroContentY }} className="lg:col-span-6 flex items-center relative">
          <div className="relative w-full">
            <div className="pointer-events-none absolute -left-24 -top-14 h-[420px] w-[420px] rounded-full blur-3xl" style={{ background: BRAND.b, opacity: 0.12 }} />
            <div className="pointer-events-none absolute -left-10 top-32 h-[300px] w-[300px] rounded-full blur-3xl" style={{ background: BRAND.a, opacity: 0.09 }} />

            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full" style={{ background: BRAND.b }} />
              <p className="text-xs font-semibold tracking-[0.22em] text-white/70 uppercase">Brand-Ignite · Healthcare</p>
            </div>

            <div className="mt-6">
              <DisappearReappearText
                lines={["Where Healthcare Meets", "Strategic Branding"]}
                className="text-[44px] leading-[0.95] tracking-tight font-extrabold text-white md:text-[72px]"
                showFor={2.6}
                hideFor={0.85}
                stagger={0.12}
              />
            </div>

            <div className="mt-5">
              <DisappearReappearText
                lines={["Trust-led branding that scales hospitals with ethics —", "clarity, consistency, and doctor-first authority."]}
                className="max-w-[56ch] text-[15px] leading-7 text-white/70"
                showFor={3.0}
                hideFor={0.75}
                stagger={0.1}
              />
            </div>

            <div className="pointer-events-none absolute left-0 top-1/2 -z-10 -translate-y-1/2 select-none">
              <div className="text-[64px] md:text-[110px] font-extrabold leading-none" style={{ color: "rgba(255,255,255,0.06)", letterSpacing: "-0.06em" }}>
                Brand-Ignite
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-6 flex items-center">
          <motion.div
            style={{ y: imgY, scale: imgScale }}
            className="relative ml-auto w-full max-w-[640px] overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
          >
            <video
              className="h-[520px] w-full object-cover md:h-[620px]"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroHealthcare}
              style={{ filter: "saturate(1.12) contrast(1.08)" }}
            >
              <source src={heroVid} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(600px 420px at 20% 30%, rgba(134,87,222,0.22) 0%, transparent 60%), radial-gradient(600px 420px at 80% 30%, rgba(139,92,246,0.14) 0%, transparent 62%)",
              }}
            />
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-b from-transparent to-[#05010f]" />
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */
export default function Healthcare() {
  const mounted = useMounted();

  // ✅ SEO (React 19 safe) — edit these 3 if your domain/paths differ
  useEffect(() => {
    const title = "Healthcare Branding & Marketing | Brand-Ignite (Ethical, Trust-Led)";
    const desc =
      "Brand-Ignite helps hospitals, clinics and doctors build trust-led healthcare brands — doctor-first credibility, patient-safe communication, ethical messaging, and consistent growth systems.";
    const url = "https://brand-ignite.com/industries/healthcare";

    document.title = title;

    setMetaTag("name", "description", desc);

    // Canonical
    setCanonical(url);

    // Open Graph
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", url);

    // Twitter
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", desc);

    // JSON-LD (ProfessionalService) — safe default
    setJsonLd("healthcare", {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Brand-Ignite",
      url,
      serviceType: ["Healthcare Branding", "Healthcare Marketing", "Hospital Branding", "Clinic Branding"],
      areaServed: "IN",
      description: desc,
      brand: {
        "@type": "Brand",
        name: "Brand-Ignite",
      },
      sameAs: [],
    });
  }, []);

  const pageRef = useRef(null);
  const heroRef = useRef(null);

  // ✅ Popup state + section trigger
  const [popupOpen, setPopupOpen] = useState(false);
  const popupTriggerRef = useRef(null);
  const autoCloseTimerRef = useRef(null);
  const dismissedWhileInViewRef = useRef(false);

  const closePopup = () => {
    dismissedWhileInViewRef.current = true;
    setPopupOpen(false);
  };

  const openPopup = () => {
    if (dismissedWhileInViewRef.current) return;
    setPopupOpen(true);
  };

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

  useEffect(() => {
    const el = popupTriggerRef.current;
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

  const { scrollYProgress } = useScroll(
    mounted ? { target: pageRef, offset: ["start start", "end end"] } : { offset: ["start start", "end end"] }
  );
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.3 });

  const { scrollYProgress: heroProg } = useScroll(
    mounted ? { target: heroRef, offset: ["start start", "end start"] } : { offset: ["start start", "end start"] }
  );
  const heroContentY = useTransform(heroProg, [0, 1], [0, 28]);

  const principles = useMemo(
    () => [
      { k: "Doctor-first credibility", v: "Doctor authority leads. Brand supports clarity and consistency." },
      { k: "Patient-safe communication", v: "Helpful, clear communication that respects patient context." },
      { k: "Ethical messaging", v: "Trust-building storytelling without hype or manipulative framing." },
      { k: "No fear-based marketing", v: "No anxiety triggers. No urgency pressure tactics." },
      { k: "Credibility over claims", v: "Healthcare outcomes aren’t marketing claims — credibility is earned." },
    ],
    []
  );

  const trustPoints = useMemo(
    () => [
      { title: "Doctor-led authority", desc: "Your expertise stays in front. Our strategy supports clarity, not noise.", w: 520, toX: -20, toY: -190, from: "tl" },
      { title: "Consistency across touchpoints", desc: "Same line of messaging across brand assets, so trust compounds.", w: 560, toX: 520, toY: -70, from: "tr" },
      { title: "Patient-safe language", desc: "Clear, respectful communication that matches patient context.", w: 520, toX: -370, toY: 150, from: "bl" },
      { title: "Ethics over hype", desc: "Communication rooted in responsibility, accuracy, and patient trust.", w: 560, toX: 520, toY: 190, from: "br" },
    ],
    []
  );

  const scorecard = useMemo(
    () => [
      { title: "Search credibility", metric: "Discoverability + authority", detail: "How consistently your hospital appears with expertise signals, clarity, and trust markers across search and content surfaces." },
      { title: "Patient enquiry quality", metric: "Relevance + readiness", detail: "Not more enquiries — better enquiries. People who understand what you do and come with realistic expectations." },
      { title: "Doctor visibility", metric: "Leadership presence", detail: "A doctor-led narrative that strengthens confidence: expertise, approachability, and consistent public presence." },
      { title: "Reputation consistency", metric: "Message + experience alignment", detail: "Same story everywhere — website, socials, listings — so trust compounds rather than resets every touchpoint." },
    ],
    []
  );

  const engagementCards = useMemo(
    () => [
      { title: "Strategic Horizon", desc: "A clear 18-month framework that aligns brand, growth, and trust outcomes.", img: lifecycle1, accent: BRAND.a, tag: "" },
      { title: "Commercial Commitment", desc: "A 6-month retainer built for consistency — not random bursts of activity.", img: lifecycle3, accent: BRAND.b, tag: "" },
      { title: "Quarterly Impact Reviews", desc: "Structured checkpoints to measure progress and refine the next execution sprint.", img: lifecycle2, accent: BRAND.c, tag: "" },
      { title: "Renewals Earned", desc: "Continuation is based on outcomes, clarity improvements, and compounding trust signals.", img: lifecycle4, accent: BRAND.b, tag: "" },
    ],
    []
  );

  return (
    <div ref={pageRef} className="relative min-h-screen w-full bg-[#f6f7fb] text-[#111]">
      <HealthcarePopup open={popupOpen} onClose={closePopup} />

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
        <SupportingInnovatorsHero heroRef={heroRef} heroProg={heroProg} heroContentY={heroContentY} />

        {/* Trigger near mid-scroll: TRUST section */}
        <div ref={popupTriggerRef}>
          <TrustDesignedSection BRAND={BRAND} imageSrc={bottleHero1} points={trustPoints} />
        </div>

        {/* ✅ FIXED RESPONSIVE ORBIT */}
        <OrbitPrinciples principles={principles} BRAND={BRAND} glassAbstract={glassAbstract} />

        <ProofPosterSection items={scorecard} imageSrc={bottleHero} midImageSrc={midScoreImage} />
        <EngagementGlowSection cards={engagementCards} />

        <Footer />
      </main>
    </div>
  );
}
