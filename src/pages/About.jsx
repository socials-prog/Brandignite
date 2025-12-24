// src/pages/About.jsx
import React, { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Sparkles,
  Wand2,
  Megaphone,
  PenTool,
  Layers,
  BarChart3,
  MousePointerClick,
  ArrowUpRight,
  CheckCircle2,
  Palette,
  Target,
  Zap,
  ChevronDown,
} from "lucide-react";

const PURPLE = {
  ink: "#2A0E45",
  deep: "#471C6F",
  mid: "#6B2AA6",
  soft: "rgba(71, 28, 111, 0.25)", // requested
  haze: "rgba(71, 28, 111, 0.08)",
  haze2: "rgba(71, 28, 111, 0.12)",
};

const cn = (...c) => c.filter(Boolean).join(" ");

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <div
          className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: PURPLE.haze2,
            background: "rgba(255,255,255,0.7)",
            color: PURPLE.deep,
          }}
        >
          <Sparkles size={14} style={{ color: PURPLE.mid }} />
          {eyebrow}
        </div>
      )}
      <h2
        className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
        style={{ color: PURPLE.ink }}
      >
        {title}
      </h2>
      {desc && (
        <p className="mt-4 text-pretty text-base sm:text-lg" style={{ color: "rgba(42,14,69,0.72)" }}>
          {desc}
        </p>
      )}
    </div>
  );
}

function GlowBlob({ className }) {
  return (
    <div
      className={cn("pointer-events-none absolute -z-10 rounded-full blur-3xl", className)}
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(107, 42, 166, 0.20), rgba(71, 28, 111, 0.08), transparent 65%)",
      }}
    />
  );
}

function MagneticButton({ children, className, onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.15);
    y.set(dy * 0.15);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold shadow-sm transition",
        className
      )}
    >
      {children}
      <ArrowUpRight
        size={16}
        className="opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </motion.button>
  );
}

function SpotlightCard({ title, desc, icon: Icon, bullets }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
      className="relative overflow-hidden rounded-3xl border bg-white/80 p-6 shadow-[0_10px_40px_rgba(71,28,111,0.10)] backdrop-blur"
      style={{ borderColor: PURPLE.haze2 }}
    >
      {/* spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-200 hover:opacity-100"
        style={{
          background: `radial-gradient(220px circle at ${mx.get()}px ${my.get()}px, rgba(107,42,166,0.20), transparent 60%)`,
        }}
      />
      <div className="relative">
        <div
          className="mb-4 inline-flex items-center gap-2 rounded-2xl border px-3 py-2"
          style={{ borderColor: PURPLE.haze2, background: "rgba(255,255,255,0.6)" }}
        >
          <Icon size={18} style={{ color: PURPLE.mid }} />
          <span className="text-xs font-semibold" style={{ color: PURPLE.deep }}>
            {title}
          </span>
        </div>

        <p className="text-sm" style={{ color: "rgba(42,14,69,0.74)" }}>
          {desc}
        </p>

        {bullets?.length ? (
          <ul className="mt-5 space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "rgba(42,14,69,0.78)" }}>
                <CheckCircle2 size={16} style={{ color: PURPLE.mid, marginTop: 2 }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </motion.div>
  );
}

function BeforeAfter({ leftImage, rightImage }) {
  const [v, setV] = useState(52);

  return (
    <div className="rounded-3xl border bg-white/70 p-4 shadow-[0_10px_40px_rgba(71,28,111,0.10)] backdrop-blur"
      style={{ borderColor: PURPLE.haze2 }}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MousePointerClick size={16} style={{ color: PURPLE.mid }} />
          <span className="text-sm font-semibold" style={{ color: PURPLE.ink }}>
            Drag to feel the difference
          </span>
        </div>
        <span className="text-xs font-semibold" style={{ color: "rgba(42,14,69,0.65)" }}>
          {v}% reveal
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <img
          src={rightImage}
          alt="After"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${v}%` }}
        >
          <img
            src={leftImage}
            alt="Before"
            className="h-full w-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* divider */}
        <div
          className="absolute top-0 h-full w-[2px]"
          style={{
            left: `${v}%`,
            background: `linear-gradient(to bottom, transparent, ${PURPLE.soft}, transparent)`,
          }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${v}%` }}
        >
          <div
            className="ml-[-18px] grid h-9 w-9 place-items-center rounded-full border bg-white shadow-sm"
            style={{ borderColor: PURPLE.haze2 }}
          >
            <ChevronDown className="-rotate-90" size={18} style={{ color: PURPLE.mid }} />
          </div>
        </div>
      </div>

      <input
        type="range"
        min="5"
        max="95"
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="mt-4 w-full accent-[rgb(107,42,166)]"
      />

      <div className="mt-2 flex justify-between text-xs font-semibold" style={{ color: "rgba(42,14,69,0.60)" }}>
        <span>Clarity</span>
        <span>Conversion</span>
      </div>
    </div>
  );
}

function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl">
      <div className="space-y-3">
        {items.map((it, idx) => {
          const isOpen = open === idx;
          return (
            <div
              key={it.q}
              className="overflow-hidden rounded-3xl border bg-white/75 shadow-[0_10px_30px_rgba(71,28,111,0.08)] backdrop-blur"
              style={{ borderColor: PURPLE.haze2 }}
            >
              <button
                onClick={() => setOpen(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold" style={{ color: PURPLE.ink }}>
                  {it.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  className="grid h-9 w-9 place-items-center rounded-2xl border bg-white"
                  style={{ borderColor: PURPLE.haze2 }}
                >
                  <ChevronDown size={18} style={{ color: PURPLE.mid }} />
                </motion.span>
              </button>

              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="px-5"
              >
                <div className="pb-5 text-sm" style={{ color: "rgba(42,14,69,0.74)" }}>
                  {it.a}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function About() {
  const images = useMemo(
    () => ({
      hero:
        "https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1800&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      mosaic1:
        "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      mosaic2:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      mosaic3:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      before:
        "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1600&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      after:
        "https://images.unsplash.com/photo-1557264337-e8a93017fe92?auto=format&fit=crop&w=1600&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    }),
    []
  );

  const [focus, setFocus] = useState("Brand");
  const focusOptions = [
    {
      key: "Brand",
      icon: Palette,
      title: "Brand systems that feel inevitable.",
      body:
        "We shape positioning, voice, and visual identity into a system you can scale—without losing the magic.",
    },
    {
      key: "Marketing",
      icon: Megaphone,
      title: "Marketing that looks premium—and performs.",
      body:
        "Campaigns, social, website messaging, and conversion journeys—built to turn attention into action.",
    },
    {
      key: "Growth",
      icon: BarChart3,
      title: "Growth that’s intentional, not noisy.",
      body:
        "We choose channels with purpose, measure what matters, and iterate fast—while keeping the brand sacred.",
    },
  ];

  const capabilities = [
    {
      title: "Positioning & Messaging",
      desc: "Make your value instantly clear—without sounding like everyone else.",
      icon: Target,
      bullets: ["Category definition", "Core narrative & taglines", "Website + pitch messaging"],
    },
    {
      title: "Visual Identity",
      desc: "Design that feels expensive—because it’s disciplined.",
      icon: PenTool,
      bullets: ["Logo + system", "Type + color rules", "Templates & brand kit"],
    },
    {
      title: "Content & Campaigns",
      desc: "High-signal creative that carries across formats.",
      icon: Wand2,
      bullets: ["Launch assets", "Social content system", "Ads + landing page flow"],
    },
    {
      title: "Creative Direction",
      desc: "Moodboards, art direction, and a cohesive look across everything.",
      icon: Layers,
      bullets: ["Moodboard refresh", "Shoot direction", "Design QA & consistency"],
    },
  ];

  const faq = [
    {
      q: "Are you a branding studio or a marketing agency?",
      a: "Both—by design. Brand Ignite builds the brand foundation and then carries it into marketing so the output stays consistent, premium, and effective.",
    },
    {
      q: "How do you keep it minimal (and not ‘too much content’)?",
      a: "We use big layouts + sharp messaging. Few words, high clarity, strong design. The page feels rich without being crowded.",
    },
    {
      q: "What’s the usual engagement style?",
      a: "Fast iterations, clear deliverables, and a tight feedback loop—so the brand system lands quickly and campaigns don’t drift.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#FBFAFF", color: PURPLE.ink }}>
      {/* ambient */}
      <GlowBlob className="left-[-120px] top-[-120px] h-[420px] w-[420px]" />
      <GlowBlob className="right-[-160px] top-[160px] h-[520px] w-[520px]" />
      <GlowBlob className="left-[15%] bottom-[-220px] h-[560px] w-[560px]" />

      {/* subtle grid (FIXED — no broken strings) */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.10]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${PURPLE.soft} 1px, transparent 1px),
              linear-gradient(to bottom, ${PURPLE.soft} 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(circle at 50% 20%, black 0%, transparent 62%)",
          }}
        />
      </div>

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-6 pb-10 pt-14 md:pb-16 md:pt-20">
        <div className="grid items-start gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur"
              style={{ borderColor: PURPLE.haze2, color: PURPLE.deep }}
            >
              <Zap size={14} style={{ color: PURPLE.mid }} />
              Premium branding + marketing studio
            </div>

            <motion.h1
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
              style={{ color: PURPLE.ink }}
            >
              We build brands that{" "}
              <span
                className="relative inline-block"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(107,42,166,1), rgba(71,28,111,1))",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                look expensive
              </span>{" "}
              — and market them with intention.
            </motion.h1>

            <motion.p
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08, duration: 0.6, ease: "easeOut" }}
              className="mt-5 max-w-xl text-pretty text-base sm:text-lg"
              style={{ color: "rgba(42,14,69,0.72)" }}
            >
              Brand Ignite is where clarity meets craft: identity, messaging, and marketing systems
              built to scale—without turning your brand into noise.
            </motion.p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                className="border-transparent text-white"
                onClick={() => {
                  const el = document.getElementById("work");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  background: `linear-gradient(135deg, ${PURPLE.mid}, ${PURPLE.deep})`,
                }}
              >
                Explore what we do
              </MagneticButton>

              <MagneticButton
                className="border bg-white/80"
                onClick={() => {
                  const el = document.getElementById("faq");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{ borderColor: PURPLE.haze2, color: PURPLE.deep }}
              >
                How we work
              </MagneticButton>
            </div>

            {/* interactive focus selector */}
            <div className="mt-10 rounded-3xl border bg-white/70 p-4 shadow-[0_10px_40px_rgba(71,28,111,0.10)] backdrop-blur"
              style={{ borderColor: PURPLE.haze2 }}
            >
              <div className="flex flex-wrap gap-2">
                {focusOptions.map((o) => {
                  const ActiveIcon = o.icon;
                  const active = focus === o.key;
                  return (
                    <button
                      key={o.key}
                      onClick={() => setFocus(o.key)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                        active ? "shadow-sm" : "opacity-80 hover:opacity-100"
                      )}
                      style={{
                        borderColor: PURPLE.haze2,
                        background: active ? "rgba(71,28,111,0.10)" : "rgba(255,255,255,0.65)",
                        color: active ? PURPLE.ink : PURPLE.deep,
                      }}
                    >
                      <ActiveIcon size={16} style={{ color: PURPLE.mid }} />
                      {o.key}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={focus}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="mt-5 rounded-2xl border bg-white/70 p-4"
                style={{ borderColor: PURPLE.haze2 }}
              >
                <div className="text-sm font-semibold" style={{ color: PURPLE.ink }}>
                  {focusOptions.find((x) => x.key === focus)?.title}
                </div>
                <div className="mt-1 text-sm" style={{ color: "rgba(42,14,69,0.74)" }}>
                  {focusOptions.find((x) => x.key === focus)?.body}
                </div>
              </motion.div>
            </div>
          </div>

          {/* right visual mosaic */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[34px] border bg-white/70 p-3 shadow-[0_10px_50px_rgba(71,28,111,0.14)] backdrop-blur"
              style={{ borderColor: PURPLE.haze2 }}
            >
              <div className="grid gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <img
                    src={images.hero}
                    alt="Brand Ignite mood"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, rgba(42,14,69,0.35) 100%)",
                    }}
                  />
                  <div className="absolute bottom-3 left-3 rounded-2xl border bg-white/70 px-3 py-2 text-xs font-semibold backdrop-blur"
                    style={{ borderColor: PURPLE.haze2, color: PURPLE.ink }}
                  >
                    Premium. Minimal. Sharp.
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[images.mosaic1, images.mosaic2, images.mosaic3].map((src, i) => (
                    <motion.div
                      key={src}
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 250, damping: 18 }}
                      className="relative aspect-square overflow-hidden rounded-3xl border bg-white"
                      style={{ borderColor: PURPLE.haze2 }}
                    >
                      <img
                        src={src}
                        alt={`Mood ${i + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: "radial-gradient(circle at 30% 30%, rgba(107,42,166,0.15), transparent 60%)",
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <div
              className="pointer-events-none absolute -bottom-7 -left-7 h-40 w-40 rounded-full blur-2xl"
              style={{ background: "rgba(71,28,111,0.18)" }}
            />
            <div
              className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full blur-2xl"
              style={{ background: "rgba(107,42,166,0.16)" }}
            />
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section id="work" className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
        <SectionTitle
          eyebrow="What we do"
          title="Branding + marketing — designed as one system."
          desc="Less noise. More signal. Everything looks like it belongs together."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {capabilities.map((c) => (
            <SpotlightCard
              key={c.title}
              title={c.title}
              desc={c.desc}
              icon={c.icon}
              bullets={c.bullets}
            />
          ))}
        </div>
      </section>

      {/* INTERACTIVE BEFORE/AFTER */}
      <section className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5 text-xs font-semibold"
              style={{ borderColor: PURPLE.haze2, color: PURPLE.deep }}
            >
              <Wand2 size={14} style={{ color: PURPLE.mid }} />
              Interactive
            </div>
            <h3 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: PURPLE.ink }}>
              Designer clarity, not corporate clutter.
            </h3>
            <p className="mt-4 text-sm sm:text-base" style={{ color: "rgba(42,14,69,0.72)" }}>
              We simplify your story, elevate the visuals, and align every piece of marketing so it feels premium—without
              becoming “too much”.
            </p>

            <div className="mt-6 grid gap-3">
              {[
                { icon: Sparkles, t: "Fewer words. Bigger impact." },
                { icon: Target, t: "Messaging that lands in seconds." },
                { icon: BarChart3, t: "Creative that supports performance." },
              ].map((x) => {
                const I = x.icon;
                return (
                  <div
                    key={x.t}
                    className="flex items-center gap-3 rounded-3xl border bg-white/70 px-4 py-3 shadow-sm backdrop-blur"
                    style={{ borderColor: PURPLE.haze2 }}
                  >
                    <div
                      className="grid h-10 w-10 place-items-center rounded-2xl border bg-white"
                      style={{ borderColor: PURPLE.haze2 }}
                    >
                      <I size={18} style={{ color: PURPLE.mid }} />
                    </div>
                    <div className="text-sm font-semibold" style={{ color: PURPLE.ink }}>
                      {x.t}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <BeforeAfter leftImage={images.before} rightImage={images.after} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
        <SectionTitle
          eyebrow="FAQ"
          title="Simple process. Premium output."
          desc="Fast feedback loops, clean deliverables, and consistent execution."
        />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <div
          className="relative overflow-hidden rounded-[34px] border bg-white/70 p-8 shadow-[0_10px_50px_rgba(71,28,111,0.14)] backdrop-blur md:p-10"
          style={{ borderColor: PURPLE.haze2 }}
        >
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <Megaphone size={18} style={{ color: PURPLE.mid }} />
                <span className="text-sm font-semibold" style={{ color: PURPLE.deep }}>
                  Ready when you are
                </span>
              </div>
              <h3 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: PURPLE.ink }}>
                Let’s build a brand people remember.
              </h3>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "rgba(42,14,69,0.72)" }}>
                If you want premium branding and marketing that feels cohesive—this is your studio.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <MagneticButton
                className="border-transparent text-white"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                style={{ background: `linear-gradient(135deg, ${PURPLE.mid}, ${PURPLE.deep})` }}
              >
                Back to top
              </MagneticButton>
              <MagneticButton
                className="border bg-white/80"
                onClick={() => alert("Hook this to your contact page / modal")}
                style={{ borderColor: PURPLE.haze2, color: PURPLE.deep }}
              >
                Start a project
              </MagneticButton>
            </div>
          </div>

          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
            style={{ background: "rgba(71,28,111,0.16)" }}
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "rgba(107,42,166,0.14)" }}
          />
        </div>

        <footer className="pt-10 text-center text-xs font-semibold" style={{ color: "rgba(42,14,69,0.55)" }}>
          Brand Ignite • Purple only • Branding + Marketing
        </footer>
      </section>
    </div>
  );
}
