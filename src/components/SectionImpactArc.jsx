import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "./Container";

// ✅ full background image
import portalImg from "../assets/img/Abstract.jpg";

// Icons
import { Rocket, Flame, TrendingUp } from "lucide-react";

function mod(n, m) {
  return ((n % m) + m) % m;
}

// returns a wrapped distance: -2..2 for a 5-slot style (works with 3 items too)
function shortestDiff(i, active, len) {
  let d = i - active;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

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
  const len = cards.length;

  // ✅ auto rotate (repeat)
  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => mod(a + 1, len));
    }, 2600);
    return () => clearInterval(id);
  }, [len]);

  const prev = () => setActive((a) => mod(a - 1, len));
  const next = () => setActive((a) => mod(a + 1, len));

  return (
    <section className="relative overflow-hidden font-mont">
      {/* ✅ FULL BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src={portalImg}
          alt=""
className="h-full w-full object-cover object-[55%_50%]"
          draggable="false"
        />
        {/* darken for readability */}
<div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/65 to-transparent" />
        {/* subtle color wash (premium) */}
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(179,136,255,0.18), transparent 55%), radial-gradient(circle at 50% 75%, rgba(126,87,194,0.14), transparent 60%)",
          }}
        />
      </div>

      <Container className="relative py-20 sm:py-28">
        {/* Title */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-xs tracking-[0.32em] text-white/70">TIMELINE</div>

          <h2 className="mt-3 text-[38px] font-extrabold leading-[0.95] tracking-tight text-white sm:text-[60px] md:text-[72px]">
            THE{" "}
            <span className="bg-gradient-to-r from-[#D8B4FE] via-[#A78BFA] to-[#7C3AED] bg-clip-text text-transparent">
              BRAND-IGNITE
            </span>{" "}
            IMPACT ARC
          </h2>

          <p className="mt-4 mx-auto max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            A trust-first arc that compounds credibility into demand and authority — without shortcuts.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mt-14">
          {/* stage height (avoid overlap / jitter) */}
+ <div className="relative mx-auto h-[520px] max-w-[1100px]">
            {/* soft base glow */}
            <div className="pointer-events-none absolute left-1/2 top-[330px] h-[220px] w-[720px] -translate-x-1/2 rounded-full bg-violet-400/15 blur-[70px]" />

            {cards.map((c, i) => {
              const d = shortestDiff(i, active, len);
              const abs = Math.abs(d);

              // ✅ stable positions (prevents “random overlap”)
              // Keep everything on a single row, fixed spacing
              const x = d * 360; // more spacing than before
              const scale = d === 0 ? 1 : abs === 1 ? 0.84 : 0.72;
              const opacity = d === 0 ? 1 : abs === 1 ? 0.45 : 0.18;
              const y = d === 0 ? 0 : abs === 1 ? 16 : 28;
              const blur = d === 0 ? 0 : abs === 1 ? 2.5 : 6;

              // ✅ strict zIndex ordering so center always stays on top
              const zIndex = d === 0 ? 50 : abs === 1 ? 30 : 10;

              return (
                <motion.div
                  key={i}
className="absolute left-[28%] top-0 w-[340px] -translate-x-1/2 sm:w-[420px]"
                  animate={{
                    x,
                    y,
                    scale,
                    opacity,
                    filter: `blur(${blur}px)`,
                    zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                    mass: 0.9,
                  }}
                  style={{
                    // prevents odd “click + repaint” overlap artifacts
                    willChange: "transform, opacity, filter",
                    pointerEvents: d === 0 ? "auto" : "none",
                  }}
                >
                  <GlassCard data={c} isActive={d === 0} />
                </motion.div>
              );
            })}

            {/* Controls */}
            <div className="absolute left-1/2 top-[430px] -translate-x-1/2 flex items-center gap-3">
              <button
                onClick={prev}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
              >
                Prev
              </button>

              {/* dots */}
              <div className="flex items-center gap-2">
                {cards.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      i === active ? "bg-white" : "bg-white/35"
                    }`}
                    aria-label={`Go to ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur hover:bg-white/15"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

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
      {/* premium glass shine */}
      <div
        className="pointer-events-none absolute inset-0 opacity-95"
        style={{
          background:
            "radial-gradient(circle at 18% 18%, rgba(255,255,255,0.22), transparent 55%), linear-gradient(135deg, rgba(179,136,255,0.18), rgba(126,87,194,0.08), rgba(69,39,160,0.06))",
        }}
      />

      {/* active aura */}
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

          {/* ✅ months highlighted strongly */}
          <div
className={`rounded-full border border-white/20 bg-gradient-to-r from-[#4A148C] via-[#6A1B9A] to-[#311B92] px-3 py-1 text-[11px] font-extrabold text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)]`}
          >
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

        {/* accent line */}
        <div className="mt-7 h-[2px] w-full rounded-full bg-white/10" />
        <div className={`-mt-[2px] h-[2px] w-[62%] rounded-full bg-gradient-to-r ${accent}`} />

        {/* badge */}
        
      </div>

      {/* corner shine */}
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
