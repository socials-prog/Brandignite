// IndustriesIT.jsx
// Brand-Ignite IT — Boutique Branding & Marketing page (no nav)
// Requirements: React + TailwindCSS + framer-motion
// npm i framer-motion

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const BRAND = {
  purple: "#6D28D9", // purple
  blue: "#2563EB", // blue
  black: "#0B0B10",
  white: "#FFFFFF",
};

const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=80",
  brand:
    "https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?auto=format&fit=crop&w=1800&q=80",
  marketing:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=80",
  tech:
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1800&q=80",
  founder:
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1800&q=80",
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useSmooth(value) {
  // smooth a MotionValue for nicer scroll feel
  return useSpring(value, { stiffness: 120, damping: 22, mass: 0.6 });
}

function WordRevealTitle({ text, className = "" }) {
  const reduce = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);
  return (
    <h1 className={cn("leading-[0.95] tracking-tight", className)}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.65,
            delay: reduce ? 0 : 0.06 * i,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.22em] align-top"
          style={{
            color:
              w.toLowerCase() === "boutique" || w.toLowerCase() === "who" || w.toLowerCase() === "brand-ignite"
                ? BRAND.purple
                : undefined,
          }}
        >
          {w}
        </motion.span>
      ))}
    </h1>
  );
}

function SectionTitle({ kicker, title, subtitle, dark }) {
  return (
    <div className="max-w-3xl">
      {kicker ? (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs tracking-wide",
            dark ? "border-white/20 text-white/80" : "border-black/10 text-black/60"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: BRAND.blue }} />
          {kicker}
        </div>
      ) : null}

      <h2
        className={cn("mt-4 text-3xl sm:text-4xl font-semibold tracking-tight", dark ? "text-white" : "text-black")}
      >
        <span style={{ color: BRAND.purple }}>{title}</span>
      </h2>

      {subtitle ? (
        <p className={cn("mt-3 text-base sm:text-lg leading-relaxed", dark ? "text-white/75" : "text-black/70")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function FloatingPill({ children, style, className = "", dark }) {
  return (
    <div
      className={cn(
        "absolute rounded-2xl px-4 py-3 text-sm shadow-[0_20px_60px_rgba(0,0,0,0.15)] backdrop-blur-md",
        dark
          ? "bg-white/10 text-white border border-white/10"
          : "bg-white/75 text-black border border-black/10",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

function Modal({ open, onClose, dark }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "absolute left-1/2 top-1/2 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border p-6 shadow-2xl",
          dark ? "bg-[#0B0B10] border-white/10 text-white" : "bg-white border-black/10 text-black"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mt-1 text-xl font-semibold">
              <span style={{ color: BRAND.purple }}>Brand clarity kit</span> for IT teams
            </div>
            <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/75" : "text-black/70")}>
              A quick peek at what “boutique” looks like: positioning spine, messaging blocks, and a campaign narrative —
              designed to stay consistent across website, decks, ads, and product.
            </p>
          </div>
          <button
            onClick={onClose}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition",
              dark ? "border-white/15 hover:bg-white/10" : "border-black/10 hover:bg-black/5"
            )}
          >
            Close
          </button>
        </div>

        <div className={cn("mt-5 rounded-2xl border p-4", dark ? "border-white/10 bg-white/5" : "border-black/10")}>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { t: "Positioning spine", d: "ICP, category angle, proof points, narrative." },
              { t: "Messaging blocks", d: "Headlines, subheads, feature → value mapping." },
              { t: "Visual direction", d: "Typography, color usage, layout rules." },
              { t: "Campaign concept", d: "1 big idea + 3 angles + content map." },
            ].map((x) => (
              <div key={x.t} className={cn("rounded-xl p-3", dark ? "bg-white/5" : "bg-black/5")}>
                <div className="text-sm font-semibold" style={{ color: BRAND.purple }}>
                  {x.t}
                </div>
                <div className={cn("mt-1 text-sm", dark ? "text-white/75" : "text-black/70")}>{x.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className={cn("text-xs", dark ? "text-white/60" : "text-black/55")}>
            Want this mapped to your product + funnel? Let’s talk.
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm font-medium text-white transition"
            style={{ background: BRAND.purple }}
          >
            Start the conversation
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function StickyShowcase({
  dark,
  title,
  subtitle,
  image,
  bullets,
  kicker,
  reverse,
  accent = BRAND.purple,
}) {
  const { scrollYProgress } = useScroll();
  const p = useSmooth(scrollYProgress);

  // background tint shifts subtly as you scroll
  const tint = useTransform(p, [0, 1], dark ? ["rgba(255,255,255,0.04)", "rgba(255,255,255,0.08)"] : ["rgba(0,0,0,0.02)", "rgba(0,0,0,0.05)"]);
  const imgScale = useTransform(p, [0, 1], [1.02, 1.08]);
  const imgY = useTransform(p, [0, 1], [0, -18]);

  return (
    <section className={cn("relative py-16 sm:py-20 overflow-hidden", dark ? "bg-[#0B0B10]" : "bg-white")}>
      <div className="absolute inset-0" style={{ background: dark ? "radial-gradient(1200px 600px at 15% 0%, rgba(109,40,217,0.22), transparent 55%), radial-gradient(900px 500px at 90% 20%, rgba(37,99,235,0.18), transparent 55%)" : "radial-gradient(1200px 600px at 15% 0%, rgba(109,40,217,0.12), transparent 55%), radial-gradient(900px 500px at 90% 20%, rgba(37,99,235,0.10), transparent 55%)" }} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <div className={cn("grid items-start gap-10 lg:gap-14", reverse ? "lg:grid-cols-[1.05fr_0.95fr]" : "lg:grid-cols-[0.95fr_1.05fr]")}>
          <div className={cn("order-2 lg:order-none", reverse ? "lg:order-2" : "lg:order-1")}>
            <SectionTitle kicker={kicker} title={title} subtitle={subtitle} dark={dark} />

            <div className="mt-8 space-y-3">
              {bullets.map((b, i) => (
                <motion.div
                  key={b.t}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "rounded-2xl border p-4 sm:p-5",
                    dark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.02]"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn("mt-1 h-2.5 w-2.5 rounded-full")}
                      style={{ background: i % 2 === 0 ? accent : BRAND.blue }}
                    />
                    <div>
                      <div className={cn("text-base font-semibold", dark ? "text-white" : "text-black")}>
                        {b.t}
                      </div>
                      <div className={cn("mt-1 text-sm leading-relaxed", dark ? "text-white/75" : "text-black/70")}>
                        {b.d}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className={cn("relative", reverse ? "lg:order-1" : "lg:order-2")}>
            <div className="sticky top-8">
              <motion.div
                className={cn(
                  "relative rounded-[2.25rem] border overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.22)]",
                  dark ? "border-white/10" : "border-black/10"
                )}
                style={{ backgroundColor: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)" }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: tint,
                  }}
                />
                <motion.img
                  src={image}
                  alt=""
                  className="h-[420px] sm:h-[520px] w-full object-cover"
                  style={{ scale: imgScale, y: imgY }}
                />

                {/* subtle frame overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

                {/* floating labels */}
                <FloatingPill
                  dark={dark}
                  style={{ left: "10%", top: "12%" }}
                >
                  <div className="text-xs opacity-70">Outcome</div>
                  <div className="font-semibold">Clarity → consistency</div>
                </FloatingPill>

                <FloatingPill
                  dark={dark}
                  style={{ right: "10%", top: "55%" }}
                  className="hidden sm:block"
                >
                  <div className="text-xs opacity-70">Signal</div>
                  <div className="font-semibold">Premium + trusted</div>
                </FloatingPill>

                <FloatingPill
                  dark={dark}
                  style={{ left: "14%", bottom: "10%" }}
                >
                  <div className="text-xs opacity-70">Speed</div>
                  <div className="font-semibold">Strategy + execution</div>
                </FloatingPill>
              </motion.div>

              <div className="mt-4 flex items-center justify-between gap-3">
                
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", dark ? "bg-white/25" : "bg-black/15")} />
                  <span className={cn("h-2 w-2 rounded-full")} style={{ background: BRAND.purple }} />
                  <span className={cn("h-2 w-2 rounded-full", dark ? "bg-white/25" : "bg-black/15")} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* bottom divider */}
        <div className={cn("mt-14 h-px w-full", dark ? "bg-white/10" : "bg-black/10")} />
      </div>
    </section>
  );
}

export default function IndustriesIT() {
  const [modalOpen, setModalOpen] = useState(false);

  // HERO scroll effects (NO blur.to — avoid your error)
  const { scrollYProgress } = useScroll();
  const prog = useSmooth(scrollYProgress);

  const heroImgY = useTransform(prog, [0, 0.25], [0, -30]);
  const heroImgScale = useTransform(prog, [0, 0.25], [1.03, 1.09]);
  const heroOverlay = useTransform(prog, [0, 0.25], ["rgba(255,255,255,0.0)", "rgba(255,255,255,0.06)"]);
  const heroTitleY = useTransform(prog, [0, 0.22], [0, -10]);
  const heroTitleOpacity = useTransform(prog, [0, 0.18], [1, 0.92]);

  return (
    <main className="min-h-screen bg-white text-black">
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} dark={false} />

      {/* HERO (reduce top padding, keep visible) */}
      <section className="relative overflow-hidden">
        {/* light boutique background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1000px 500px at 12% 10%, rgba(109,40,217,0.18), transparent 60%), radial-gradient(900px 520px at 88% 20%, rgba(37,99,235,0.14), transparent 60%), linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.00))",
          }}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-12 pb-10 sm:pb-14 relative">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            <motion.div style={{ y: heroTitleY, opacity: heroTitleOpacity }}>
              {/* small chips row (no nav) */}
              <div className="mt-6 flex flex-wrap gap-2">
  {["BRAND-IGNITE • IT", "POSITIONING", "DEMAND", "PREMIUM GROWTH"].map((x) => (
    <span
      key={x}
      className="rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] tracking-wide text-black/70 backdrop-blur"
    >
      {x}
    </span>
  ))}
</div>


              <div className="mt-6 sm:mt-7">
                <WordRevealTitle
                  text="Branding and marketing for IT teams who want premium growth."
                  className="text-[44px] sm:text-[56px] lg:text-[64px] font-semibold"
                />
              </div>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-black/70">
                Brand-Ignite IT is a marketing and branding firm that helps businesses build a clear identity and grow
                with purpose. We work with founders and teams who want their brand to be understood, trusted, and
                remembered.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="rounded-full px-5 py-3 text-sm font-medium text-white transition hover:opacity-95"
                  style={{ background: BRAND.purple }}
                >
                  Get in touch
                </a>
              
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
                {[
                  { k: "Brand clarity", v: "Positioning + messaging" },
                  { k: "Demand", v: "Content + performance" },
                  { k: "Systems", v: "Tools + analytics" },
                ].map((m) => (
                  <div key={m.k} className="rounded-2xl border border-black/10 bg-white/65 p-3 backdrop-blur">
                    <div className="text-[11px] tracking-wide text-black/60">{m.k}</div>
                    <div className="mt-1 text-sm font-semibold" style={{ color: BRAND.purple }}>
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* HERO VISUAL (picture-on-picture + floating) */}
            <div className="relative">
              <motion.div
                className="relative rounded-[2.5rem] border border-black/10 overflow-hidden shadow-[0_50px_140px_rgba(0,0,0,0.18)]"
                style={{ y: heroImgY }}
              >
                <motion.img
                  src={IMAGES.hero}
                  alt=""
                  className="h-[420px] sm:h-[520px] w-full object-cover"
                  style={{ scale: heroImgScale }}
                />
                <motion.div className="absolute inset-0" style={{ background: heroOverlay }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

                {/* top badge */}
                <div className="absolute top-4 right-4 rounded-full bg-black/80 text-white px-4 py-2 text-xs backdrop-blur">
                  Together we build
                </div>
              </motion.div>

              {/* floating mini image (picture on picture) */}
              <motion.div
                initial={{ opacity: 0, y: 14, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -left-2 sm:-left-8 -bottom-8 sm:-bottom-10 w-[220px] sm:w-[260px]"
              >
                <div className="rounded-[2rem] border border-black/10 bg-white/80 shadow-[0_30px_90px_rgba(0,0,0,0.16)] overflow-hidden backdrop-blur">
                  <img
                    src={IMAGES.marketing}
                    alt=""
                    className="h-[150px] w-full object-cover"
                  />
                  <div className="p-4">
                    <div className="text-[11px] tracking-wide text-black/55">Focus</div>
                    <div className="mt-1 text-sm font-semibold" style={{ color: BRAND.purple }}>
                      Strong branding, supported by effective marketing.
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* floating caption */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -right-2 sm:-right-10 top-16 sm:top-24 hidden md:block"
              >
                <div className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3 backdrop-blur shadow-[0_25px_70px_rgba(0,0,0,0.14)]">
                  <div className="text-[11px] tracking-wide text-black/55">Brand-ignite</div>
                  <div className="text-sm font-semibold" style={{ color: BRAND.blue }}>
                    branding • marketing
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* soft divider */}
        <div className="h-px bg-black/10" />
      </section>

      {/* QUICK STATEMENT (light colored section, not dark) */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(109,40,217,0.06), rgba(37,99,235,0.05))",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 relative">
          <SectionTitle
            kicker="Brand-Ignite IT"
            title="Branding & Marketing for Growth-Focused Businesses"
            subtitle="Our focus is simple: strong branding supported by effective marketing."
            dark={false}
          />

          {/* moving marquee line */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-black/10 bg-white/55 backdrop-blur">
            <motion.div
              className="whitespace-nowrap py-4 text-sm font-medium text-black/70"
              animate={{ x: ["0%", "-40%"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            >
              <span className="mx-6" style={{ color: BRAND.purple }}>
                Clarity
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.blue }}>
                Consistency
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.purple }}>
                Demand
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.blue }}>
                Premium Growth
              </span>
              <span className="mx-6">•</span>
              <span className="mx-6" style={{ color: BRAND.purple }}>
                Clarity
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.blue }}>
                Consistency
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.purple }}>
                Demand
              </span>
              <span className="mx-6">→</span>
              <span className="mx-6" style={{ color: BRAND.blue }}>
                Premium Growth
              </span>
            </motion.div>
          </div>
        </div>
        <div className="h-px bg-black/10" />
      </section>

      {/* BRANDING (dark section) */}
      <StickyShowcase
        dark
        kicker="Branding"
        title="Branding at Brand-Ignite IT"
        subtitle="Branding is about clarity. We define who you are, what you stand for, and how you should be perceived — as one consistent brand."
        image={IMAGES.brand}
        bullets={[
          {
            t: "Brand strategy + positioning",
            d: "Define your category angle, differentiation, and proof points — so your story is obvious in seconds.",
          },
          {
            t: "Messaging that stays consistent",
            d: "From headline systems to feature → value mapping — built to work across website, decks, ads, and product.",
          },
          {
            t: "Visual identity direction",
            d: "Typography, layout rules, and a clean visual language that signals premium — without looking templated.",
          },
        ]}
      />

      {/* MARKETING (light section) */}
      <StickyShowcase
        dark={false}
        kicker="Marketing"
        title="Marketing at Brand-Ignite IT"
        subtitle="Marketing should support your business goals, not create confusion. We execute with clear messaging and measurable results."
        image={IMAGES.marketing}
        bullets={[
          {
            t: "Content that sells without noise",
            d: "Narratives, pages, and posts that translate complex IT offerings into simple, high-signal messaging.",
          },
          {
            t: "Performance + campaigns",
            d: "Campaign execution designed around outcomes — not random activity. Track what matters and double down.",
          },
          {
            t: "Social + thought leadership",
            d: "Founder/team presence that builds recall — with a consistent tone and a premium visual system.",
          },
        ]}
        reverse
        accent={BRAND.blue}
      />

      {/* TECHNOLOGY (dark section) */}
      <StickyShowcase
        dark
        kicker="Execution"
       title="Execution for IT Brands"
subtitle="Branding and marketing done with clarity, consistency, and purpose."

        image={IMAGES.tech}
        bullets={[
          {
            t: "Consistency across everything",
            d: "Align your website, decks, proposals, and social presence with one visual + verbal system — so you look established everywhere your prospects see you.",
          },
          {
            t: "Content + demand generation",
            d: "Create high-signal content and campaigns that attract decision makers — not random traffic. Build visibility that turns into trust and inbound leads.",
          },
          {
            t: "Aligned workflows",
            d: "Reduce scattered efforts with a clear operating rhythm for the team — consistent output, consistent quality.",
          },
        ]}
      />

      {/* WHO (light, boutique layout with central image + floating texts) */}
      <section className="relative py-16 sm:py-20 overflow-hidden bg-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1200px 650px at 20% 0%, rgba(37,99,235,0.10), transparent 55%), radial-gradient(1000px 600px at 90% 30%, rgba(109,40,217,0.10), transparent 55%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
          <SectionTitle
            kicker="Who we work with"
            title="Teams that want structure, not scattered effort"
            subtitle="We work with startups, growing companies, and leadership teams who want structured branding and marketing support — built for consistent growth."
            dark={false}
          />

          <div className="mt-10 grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-center">
            <div className="relative">
              <div className="relative rounded-[2.5rem] border border-black/10 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.14)]">
                <img src={IMAGES.founder} alt="" className="h-[420px] sm:h-[520px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
              </div>

              {/* floating text blocks around the image */}
              <FloatingPill dark={false} style={{ left: "-6%", top: "14%" }}>
                <div className="text-xs text-black/55">For</div>
                <div className="font-semibold" style={{ color: BRAND.purple }}>
                  IT services & agencies
                </div>
              </FloatingPill>

              <FloatingPill dark={false} style={{ right: "-8%", top: "34%" }} className="hidden sm:block">
                <div className="text-xs text-black/55">For</div>
                <div className="font-semibold" style={{ color: BRAND.blue }}>
                  SaaS teams scaling demand
                </div>
              </FloatingPill>

              <FloatingPill dark={false} style={{ left: "10%", bottom: "-6%" }}>
                <div className="text-xs text-black/55">For</div>
                <div className="font-semibold" style={{ color: BRAND.purple }}>
                  Founders who want premium
                </div>
              </FloatingPill>
            </div>

            <div>
              <div className="space-y-4">
                {[
                  {
                    t: "If you’re launching",
                    d: "You need a clear category story, messaging, and a visual system that makes you look established.",
                  },
                  {
                    t: "If you’re refining",
                    d: "You need consistency across site, decks, content — and a marketing engine that doesn’t feel random.",
                  },
                  {
                    t: "If you’re scaling",
                    d: "You need tracking, repeatable campaigns, and clarity that makes sales easier — not harder.",
                  },
                ].map((x, i) => (
                  <motion.div
                    key={x.t}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
                    transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur p-5"
                  >
                    <div className="text-base font-semibold" style={{ color: BRAND.purple }}>
                      {x.t}
                    </div>
                    <div className="mt-1 text-sm leading-relaxed text-black/70">{x.d}</div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
              
                <a
                  href="#contact"
                  className="rounded-full border border-black/10 bg-white/70 px-5 py-3 text-sm font-medium text-black transition hover:bg-white"
                >
                  Talk to us
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 h-px bg-black/10" />
        </div>
      </section>

      {/* WHY (dark, minimal text, high visual) */}
      <section className="relative py-16 sm:py-20 overflow-hidden bg-[#0B0B10] text-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1200px 650px at 10% 0%, rgba(109,40,217,0.25), transparent 55%), radial-gradient(1000px 600px at 90% 30%, rgba(37,99,235,0.20), transparent 55%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
          <SectionTitle
            kicker="Why Brand-Ignite IT"
            title="Clear. Consistent. Built for long-term growth."
            subtitle="We keep it practical, strategy-led, and focused on outcomes that matter to your business."
            dark
          />

          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {[
              { t: "Clarity first", d: "A brand story that makes sense fast — to customers and to your own team." },
              { t: "Premium visuals", d: "Typography-led design that looks boutique, not boxed or templated." },
              { t: "Execution systems", d: "Campaigns + tracking + iteration — so growth compounds, not spikes." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
                transition={{ duration: 0.55, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="text-sm font-semibold" style={{ color: BRAND.purple }}>
                  {c.t}
                </div>
                <div className="mt-2 text-sm leading-relaxed text-white/75">{c.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT (light section, no free audit / no packages) */}
      <section id="contact" className="relative py-16 sm:py-20 overflow-hidden bg-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.01), rgba(109,40,217,0.06))",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-start">
            <div>
              <SectionTitle
                kicker="Let’s build your brand"
                title="Ready to strengthen your brand and scale the right way?"
                subtitle="If you’re ready to move beyond scattered efforts and build a brand that grows consistently, Brand-Ignite IT is here to help."
                dark={false}
              />

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="mailto:hello@brand-ignite.com"
                  className="rounded-full px-5 py-3 text-sm font-medium text-white transition hover:opacity-95"
                  style={{ background: BRAND.purple }}
                >
                  Email us
                </a>
                
              </div>

              <p className="mt-6 text-xs text-black/55">
                (Replace the email with your real contact. You can also wire this to your form endpoint.)
              </p>
            </div>

            {/* boutique form card */}
            <div className="rounded-[2.5rem] border border-black/10 bg-white/70 backdrop-blur p-6 shadow-[0_40px_120px_rgba(0,0,0,0.12)]">
              <div className="text-xs tracking-wide text-black/60">CONTACT</div>
              <div className="mt-1 text-lg font-semibold" style={{ color: BRAND.purple }}>
                Start the conversation
              </div>

              <form
                className="mt-5 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Hook this form to your backend or email service.");
                }}
              >
                <input
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                  style={{ boxShadow: "none" }}
                  placeholder="Name"
                />
                <input
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                  placeholder="Work email"
                />
                <input
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                  placeholder="Company / website"
                />
                <textarea
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                  placeholder="What do you want to improve? (positioning, website, demand, content, tracking…)"
                  rows={4}
                />

                <button
                  type="submit"
                  className="w-full rounded-2xl px-5 py-3 text-sm font-medium text-white transition hover:opacity-95"
style={{ background: BRAND.purple }}
                >
                  Send
                </button>
              </form>

              <div className="mt-4 text-xs text-black/55">
                No packages. No “free audit”. Just a clean first conversation.
              </div>
            </div>
          </div>

          <div className="mt-14 h-px bg-black/10" />
          <footer className="py-8 text-xs text-black/55 flex items-center justify-between">
            <span>© {new Date().getFullYear()} Brand-Ignite IT</span>
            <span style={{ color: BRAND.purple }}>Black • White • Purple • Blue</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
