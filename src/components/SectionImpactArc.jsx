import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "./Container";
import portalImg from "../assets/img/Abstract.jpg";
import { Rocket, Flame, TrendingUp } from "lucide-react";

/* =========================
   utils
========================= */
function mod(n, m) {
  return ((n % m) + m) % m;
}

function shortestDiff(i, active, len) {
  let d = i - active;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

function isMobileNow() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches;
}

function getDesktopCfg() {
  if (typeof window === "undefined") {
    return {
      cardW: 420,
      sideScale: 0.82,
      sideOpacity: 0.4,
      sideY: 28,
      centerY: 0,
      xOffset: 35,
      sideRotate: 6,
    };
  }

  const w = window.innerWidth;

  if (w < 1100) {
    return {
      cardW: 320,
      sideScale: 0.78,
      sideOpacity: 0.3,
      sideY: 20,
      centerY: 0,
      xOffset: 175,
      sideRotate: 5,
    };
  }

  if (w < 1280) {
    return {
      cardW: 360,
      sideScale: 0.8,
      sideOpacity: 0.34,
      sideY: 24,
      centerY: 0,
      xOffset: 205,
      sideRotate: 5,
    };
  }

  return {
    cardW: 420,
    sideScale: 0.82,
    sideOpacity: 0.4,
    sideY: 28,
    centerY: 0,
    xOffset: 235,
    sideRotate: 6,
  };
}

/* =========================
   particles
========================= */
function Particles({ count = 28 }) {
  const reduce = useReducedMotion();

  const dots = useMemo(() => {
    const colors = [
      "rgba(216,180,254,0.55)",
      "rgba(167,139,250,0.55)",
      "rgba(124,58,237,0.55)",
      "rgba(179,136,255,0.55)",
    ];

    return Array.from({ length: count }).map((_, i) => {
      const left = (i * 37) % 100;
      const top = (i * 23) % 100;
      const size = 2 + ((i * 11) % 4);
      const dur = 4.5 + (i % 6) * 0.75;
      const delay = (i % 10) * 0.22;
      const color = colors[i % colors.length];
      const blur = size <= 2 ? 0.2 : 0.6;
      return { left, top, size, dur, delay, color, blur };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]">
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
            filter: `blur(${d.blur}px)`,
            boxShadow: `0 0 18px ${d.color}`,
            opacity: 0.35,
          }}
          animate={
            reduce
              ? { opacity: 0.28 }
              : {
                  y: [0, -14, 0],
                  opacity: [0.22, 0.55, 0.22],
                  scale: [1, 1.15, 1],
                }
          }
          transition={
            reduce
              ? { duration: 0.01 }
              : {
                  duration: d.dur,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: d.delay,
                }
          }
        />
      ))}

      {!reduce && (
        <>
          <motion.div
            className="absolute -left-24 top-20 h-72 w-72 rounded-full blur-[90px]"
            style={{ background: "rgba(179,136,255,0.14)" }}
            animate={{
              y: [0, -18, 0],
              x: [0, 10, 0],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-24 bottom-10 h-80 w-80 rounded-full blur-[100px]"
            style={{ background: "rgba(124,58,237,0.12)" }}
            animate={{
              y: [0, 16, 0],
              x: [0, -12, 0],
              opacity: [0.25, 0.5, 0.25],
            }}
            transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  );
}

/* =========================
   word-by-word title
========================= */
function WordByWordTitle({ text, className = "", highlight = false, delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: delay + i * 0.08 }}
          className={`inline-block ${
            highlight
              ? "bg-clip-text text-transparent bg-gradient-to-r from-[#D8B4FE] via-[#A78BFA] to-[#7C3AED]"
              : ""
          }`}
        >
          {word}
          <span>&nbsp;</span>
        </motion.span>
      ))}
    </span>
  );
}

/* =========================
   component
========================= */
export default function SectionImpactArc() {
  const cards = useMemo(
    () => [
      {
        phase: "Phase 1",
        name: "Momentum",
        months: "0–3 months",
        desc: "Clarity, credibility, and direction.",
        Icon: Rocket,
        accent: "from-[#B388FF] via-[#7E57C2] to-[#4527A0]",
      },
      {
        phase: "Phase 2",
        name: "Demand",
        months: "3–9 months",
        desc: "Consistency, trust, and better-fit enquiries.",
        Icon: TrendingUp,
        accent: "from-[#C4B5FD] via-[#A78BFA] to-[#7C3AED]",
      },
      {
        phase: "Phase 3",
        name: "Authority",
        months: "9–18 months",
        desc: "Leadership, reputation, and market gravity.",
        Icon: Flame,
        accent: "from-[#D8B4FE] via-[#8B5CF6] to-[#4C1D95]",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(() => isMobileNow());
  const [desktopCfg, setDesktopCfg] = useState(() => getDesktopCfg());
  const [inView, setInView] = useState(false);

  const sectionRef = useRef(null);
  const pauseTimer = useRef(null);
  const intervalRef = useRef(null);

  const len = cards.length;

  const prev = () => setActive((a) => mod(a - 1, len));
  const next = () => setActive((a) => mod(a + 1, len));

  const pauseTemporarily = (ms = 2200) => {
    setPaused(true);
    if (pauseTimer.current) clearTimeout(pauseTimer.current);
    pauseTimer.current = setTimeout(() => setPaused(false), ms);
  };

  useEffect(() => {
    const onResize = () => {
      setIsMobile(isMobileNow());
      setDesktopCfg(getDesktopCfg());
    };
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.2, 0.35, 0.55, 0.8] }
    );

    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (paused || isMobile || !inView) return;

    intervalRef.current = setInterval(() => {
      setActive((a) => mod(a + 1, len));
    }, 2200);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [len, paused, isMobile, inView]);

  useEffect(() => {
    return () => {
      if (pauseTimer.current) clearTimeout(pauseTimer.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-[1] -mb-16 sm:-mb-20 overflow-hidden bg-[#07070B] font-mont [overflow-anchor:none]"
      onTouchStart={() => pauseTemporarily(2600)}
      onWheel={() => pauseTemporarily(1600)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ contain: "layout paint" }}
    >
      <div className="absolute inset-x-0 top-0 bottom-[-90px]">
        <img
          src={portalImg}
          alt=""
          className="h-full w-full object-cover object-[55%_50%]"
          draggable="false"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/65 to-[#07070B]" />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(179,136,255,0.18), transparent 55%), radial-gradient(circle at 50% 75%, rgba(126,87,194,0.14), transparent 60%)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#07070B]/80 to-[#07070B]" />

      <Particles count={28} />

      <Container className="relative pt-24 pb-32 sm:pt-28 sm:pb-36">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-xs tracking-[0.32em] text-white/70">TIMELINE</div>

          <h2 className="mt-3 text-[38px] font-extrabold leading-[0.95] tracking-tight text-white sm:text-[60px] md:text-[72px]">
            <WordByWordTitle text="THE" />
            <WordByWordTitle text="BRAND-IGNITE" highlight delay={0.15} />
            <WordByWordTitle text="IMPACT ARC" delay={0.35} />
          </h2>

          <p className="mt-4 mx-auto max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            A trust-first arc that compounds credibility into demand and authority — without shortcuts.
          </p>
        </div>

        <div className="relative mt-14">
          {isMobile ? (
            <div className="relative mx-auto h-[520px] max-w-[1100px]">
              <div className="pointer-events-none absolute left-1/2 top-[330px] h-[220px] w-[720px] -translate-x-1/2 rounded-full bg-violet-400/15 blur-[70px]" />

              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[92vw] max-w-[420px]">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 140, damping: 18, mass: 0.9 }}
                  style={{ willChange: "transform, opacity" }}
                >
                  <GlassCard data={cards[active]} isActive />
                </motion.div>
              </div>

              <div className="absolute left-1/2 top-[448px] -translate-x-1/2 flex items-center justify-center gap-3 z-[60] w-max">
                <button
                  type="button"
                  onClick={() => {
                    pauseTemporarily();
                    prev();
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
                >
                  Prev
                </button>

                <div className="flex items-center gap-2">
                  {cards.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => {
                        pauseTemporarily();
                        setActive(i);
                      }}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        i === active ? "bg-white" : "bg-white/35"
                      }`}
                      aria-label={`Go to ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    pauseTemporarily();
                    next();
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
                >
                  Next
                </button>
              </div>

              <div className="pointer-events-none absolute left-1/2 top-[486px] -translate-x-1/2 text-[11px] text-white/55">
                Tap dots / Prev / Next to switch phases
              </div>
            </div>
          ) : (
            <div className="relative h-[520px] overflow-visible">
              <div className="pointer-events-none absolute left-[50vw] top-[255px] h-[240px] w-[720px] -translate-x-1/2 rounded-full bg-violet-400/15 blur-[75px]" />

              {cards.map((c, i) => {
                const d = shortestDiff(i, active, len);
                const isCenter = d === 0;
                const isLeft = d === -1 || d === 2;
                const isRight = d === 1 || d === -2;

                let x = 0;
                let y = desktopCfg.centerY;
                let scale = 1;
                let opacity = 1;
                let zIndex = 30;
                let rotate = 0;
                let filterBlur = "blur-0";

                if (isLeft) {
                  x = -desktopCfg.xOffset;
                  y = desktopCfg.sideY;
                  scale = desktopCfg.sideScale;
                  opacity = desktopCfg.sideOpacity;
                  zIndex = 10;
                  rotate = -desktopCfg.sideRotate;
                  filterBlur = "blur-[2px]";
                }

                if (isRight) {
                  x = desktopCfg.xOffset;
                  y = desktopCfg.sideY;
                  scale = desktopCfg.sideScale;
                  opacity = desktopCfg.sideOpacity;
                  zIndex = 10;
                  rotate = desktopCfg.sideRotate;
                  filterBlur = "blur-[2px]";
                }

                return (
                  <motion.div
                    key={i}
                    className={`absolute top-0 cursor-pointer ${filterBlur}`}
                    style={{
                      left: "20vw",
                      width: desktopCfg.cardW,
                      zIndex,
                      transform: "translateX(-50%)",
                    }}
                    animate={{
                      x,
                      y,
                      scale,
                      opacity,
                      rotate,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 115,
                      damping: 18,
                      mass: 0.95,
                    }}
                    onClick={() => {
                      pauseTemporarily(2600);
                      setActive(i);
                    }}
                  >
                    <GlassCard data={c} isActive={isCenter} />
                  </motion.div>
                );
              })}

              <div className="absolute left-1/2 top-[445px] -translate-x-1/2 flex items-center justify-center gap-3 z-[60] w-max">
                <button
                  type="button"
                  onClick={() => {
                    pauseTemporarily();
                    prev();
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
                >
                  Prev
                </button>

                <div className="flex items-center gap-2">
                  {cards.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => {
                        pauseTemporarily();
                        setActive(i);
                      }}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        i === active ? "bg-white" : "bg-white/35"
                      }`}
                      aria-label={`Go to ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    pauseTemporarily();
                    next();
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* =========================
   card
========================= */
function GlassCard({ data, isActive }) {
  const { phase, name, months, desc, Icon, accent } = data;

  return (
    <div
      className="
        relative overflow-hidden rounded-[32px]
        border border-white/25
        bg-white/10
        shadow-[0_35px_110px_rgba(0,0,0,0.35)]
        backdrop-blur-2xl
      "
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.06))",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-95"
        style={{
          background:
            "radial-gradient(circle at 18% 18%, rgba(255,255,255,0.22), transparent 55%), linear-gradient(135deg, rgba(179,136,255,0.18), rgba(126,87,194,0.08), rgba(69,39,160,0.06))",
        }}
      />

      {isActive && (
        <div
          className="pointer-events-none absolute -inset-6 opacity-70 blur-[28px]"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(216,180,254,0.30), transparent 60%)",
          }}
        />
      )}

      <div className="relative p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="text-[11px] font-semibold tracking-[0.22em] text-white/70">
            {phase}
          </div>

          <div className="rounded-full border border-white/20 bg-gradient-to-r from-[#4A148C] via-[#6A1B9A] to-[#311B92] px-3 py-1 text-[11px] font-extrabold text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
            {months}
          </div>
        </div>

        <div className="mt-7 flex items-center gap-4">
          <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur">
            <div
              className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accent} opacity-25`}
            />
            <Icon className="relative text-white" size={26} />
          </div>

          <div>
            <div className="text-[28px] font-extrabold leading-[1.05] text-white">
              {name}
            </div>
            <div className="mt-2 text-sm leading-7 text-white/80">{desc}</div>
          </div>
        </div>

        <div className="mt-7 h-[2px] w-full rounded-full bg-white/10" />
        <div
          className={`-mt-[2px] h-[2px] w-[62%] rounded-full bg-gradient-to-r ${accent}`}
        />
      </div>

      <div
        className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.35), transparent 65%)",
        }}
      />
    </div>
  );
}