// BrandIgniteAbout.jsx
// Requires: npm i framer-motion
import React, { useMemo } from "react";
import { motion } from "framer-motion";

const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
);

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-white/80 backdrop-blur">
    {children}
  </span>
);

const SectionTitle = ({ eyebrow, title, desc }) => (
  <div className="mb-10">
    {eyebrow && <div className="mb-3"><Chip>{eyebrow}</Chip></div>}
    <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">
      {title}
    </h2>
    {desc && (
      <p className="mt-3 max-w-2xl text-sm md:text-base text-white/70">
        {desc}
      </p>
    )}
  </div>
);

const GlassCard = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-2xl border border-white/10 bg-white/5 backdrop-blur",
      "shadow-[0_20px_80px_-30px_rgba(0,0,0,0.6)]",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

const FloatImage = ({ src, alt, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={className}
  >
    <motion.img
      src={src}
      alt={alt}
      className="h-full w-full rounded-2xl object-cover"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.35 }}
      loading="lazy"
    />
  </motion.div>
);

export default function BrandIgniteAbout() {
  // Unsplash (free) pages referenced:
  // Gradient: https://unsplash.com/photos/nPpQprSfKUI
  // Team: https://unsplash.com/photos/UikYLDQj9_I
  // Sticky notes: https://unsplash.com/photos/BuD00MfwvFY
  // Neon: https://unsplash.com/photos/ob8K-cJvxsE
  const images = useMemo(
    () => ({
      hero: "https://source.unsplash.com/nPpQprSfKUI/1600x900",
      team: "https://source.unsplash.com/UikYLDQj9_I/1400x900",
      sticky: "https://source.unsplash.com/BuD00MfwvFY/1400x900",
      neon: "https://source.unsplash.com/ob8K-cJvxsE/1400x900",
    }),
    []
  );

  const fadeUp = {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  return (
    <div className="min-h-screen bg-[#070712] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-44 -left-24 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[520px] w-[520px] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.05),transparent_40%),radial-gradient(circle_at_60%_80%,rgba(255,255,255,0.04),transparent_45%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      {/* Top bar */}
      <div className="relative">
        <Container>
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur flex items-center justify-center font-semibold">
                BI
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight">
                  BrandIgnite
                </div>
                <div className="text-xs text-white/60">
                  A Mantravia Business House company
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Chip>Brand</Chip>
              <Chip>Marketing</Chip>
              <Chip>Growth Systems</Chip>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero */}
      <section className="relative pt-4 md:pt-8">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 items-center">
            <div className="md:col-span-6">
              <motion.div {...fadeUp}>
                <Chip>About BrandIgnite</Chip>
                <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
                  We don’t “do marketing.”
                  <span className="block text-white/70">
                    We build brands people remember.
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-sm md:text-base text-white/70">
                  BrandIgnite (under <span className="text-white">Mantravia Business House</span>)
                  blends strategy, design, and distribution—so your brand looks premium,
                  sounds consistent, and performs in-market.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#our-story"
                    className="inline-flex items-center justify-center rounded-xl bg-white text-black px-5 py-3 text-sm font-semibold hover:opacity-90"
                  >
                    Explore our story
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    What we do
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
                  {[
                    ["Brand Systems", "Identity + messaging"],
                    ["Growth Loops", "Content + campaigns"],
                    ["Market Presence", "Social + web + PR"],
                  ].map(([t, d]) => (
                    <GlassCard key={t} className="p-4">
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="mt-1 text-xs text-white/60">{d}</div>
                    </GlassCard>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="md:col-span-6 relative">
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur"
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <motion.img
                      src={images.hero}
                      alt="BrandIgnite abstract hero"
                      className="h-[360px] md:h-[520px] w-full object-cover"
                      initial={{ scale: 1.06 }}
                      whileInView={{ scale: 1.0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070712]/70 via-transparent to-transparent" />
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <GlassCard className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold">
                            BrandIgnite x Mantravia Business House
                          </div>
                          <div className="mt-1 text-xs text-white/60">
                            Strategy-led branding and marketing, built for modern attention.
                          </div>
                        </div>
                        <Chip>Premium</Chip>
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>

                {/* Floating mini images */}
                <FloatImage
                  src={images.neon}
                  alt="Neon brand vibe"
                  className="hidden md:block absolute -right-6 top-10 h-32 w-44 rotate-3"
                />
                <FloatImage
                  src={images.sticky}
                  alt="Ideation wall"
                  className="hidden md:block absolute -left-8 bottom-12 h-40 w-52 -rotate-2"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Marquee */}
      <section className="relative mt-14 md:mt-18">
        <Container>
          <GlassCard className="overflow-hidden px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs text-white/60">
                Built for teams that want brand + performance together
              </div>
              <div className="hidden md:block text-xs text-white/40">
                Scroll → for the good stuff
              </div>
            </div>

            <div className="mt-4 overflow-hidden">
              <div className="marquee flex gap-3 whitespace-nowrap">
                {[
                  "Brand Strategy",
                  "Visual Identity",
                  "Positioning",
                  "Content Systems",
                  "Social Media",
                  "Campaigns",
                  "Web Experience",
                  "Launch Playbooks",
                  "PR + Partnerships",
                ].map((x) => (
                  <span
                    key={x}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                  >
                    {x}
                  </span>
                ))}
                {/* duplicate for seamless loop */}
                {[
                  "Brand Strategy",
                  "Visual Identity",
                  "Positioning",
                  "Content Systems",
                  "Social Media",
                  "Campaigns",
                  "Web Experience",
                  "Launch Playbooks",
                  "PR + Partnerships",
                ].map((x) => (
                  <span
                    key={`dup-${x}`}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                  >
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        </Container>
      </section>

      {/* Our Story */}
      <section id="our-story" className="relative mt-16 md:mt-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-6">
              <SectionTitle
                eyebrow="Our story (without the boring bits)"
                title="BrandIgnite is the studio where clarity becomes craft."
                desc="We’re built under Mantravia Business House to bring together strategy, design, and growth—so brands don’t just look good, they scale cleanly."
              />
              <div className="grid gap-4">
                {[
                  ["We find the signal", "Positioning, ICP, and sharp messaging—fast."],
                  ["We build the system", "Identity + content engine that stays consistent."],
                  ["We ship to market", "Campaigns, social, web, and launch sprints."],
                ].map(([t, d]) => (
                  <motion.div key={t} {...fadeUp}>
                    <GlassCard className="p-5">
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="mt-2 text-sm text-white/65">{d}</div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="md:col-span-6">
              <motion.div {...fadeUp}>
                <GlassCard className="p-3">
                  <div className="grid grid-cols-2 gap-3">
                    <img
                      src={images.team}
                      alt="Team collaborating"
                      className="h-56 w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                    <img
                      src={images.sticky}
                      alt="Sticky notes board"
                      className="h-56 w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                    <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-sm font-semibold">The Mantravia Business House advantage</div>
                        <Chip>Multi-industry</Chip>
                      </div>
                      <p className="mt-2 text-sm text-white/65">
                        Access to cross-functional thinking—brand, growth, systems—without the
                        “agency chaos.”
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="relative mt-16 md:mt-24">
        <Container>
          <SectionTitle
            eyebrow="What we do"
            title="Branding + marketing services (packaged like products)."
            desc="Short, sharp, and execution-ready—so you can pick what you need and move."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                t: "Brand Core",
                d: "Positioning, messaging, voice, brand narrative.",
                bullets: ["ICP clarity", "Value prop", "Messaging kit"],
              },
              {
                t: "Brand Identity",
                d: "Visual system that feels premium and stays consistent.",
                bullets: ["Logo + palette", "Guidelines", "Templates"],
              },
              {
                t: "Growth Studio",
                d: "Content + campaigns that turn attention into action.",
                bullets: ["Social engine", "Launch sprint", "Performance hooks"],
              },
              {
                t: "Web Presence",
                d: "Modern pages that convert (and look expensive).",
                bullets: ["Landing pages", "Copy + UX", "SEO foundations"],
              },
              {
                t: "Market Momentum",
                d: "PR, partnerships, community, and credibility assets.",
                bullets: ["Press kit", "Collabs", "Proof assets"],
              },
              {
                t: "Brand Ops",
                d: "Systems to keep quality high as you scale.",
                bullets: ["Content SOPs", "Review loops", "Asset library"],
              },
            ].map((s) => (
              <motion.div key={s.t} {...fadeUp}>
                <GlassCard className="p-6 h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-lg font-semibold">{s.t}</div>
                    <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/10" />
                  </div>
                  <div className="mt-2 text-sm text-white/65">{s.d}</div>
                  <ul className="mt-4 space-y-2 text-sm text-white/75">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Approach (renamed versions of homepage sections) */}
      <section className="relative mt-16 md:mt-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-5">
              <SectionTitle
                eyebrow="How we actually work"
                title="Less drama. More rhythm."
                desc="We run like a studio with a sprint mindset—clear milestones, tight feedback loops, consistent outputs."
              />
              <div className="space-y-4">
                {[
                  ["Signal Scan", "Audit + clarity: what to say, to whom, and why it matters."],
                  ["Brand Build", "Identity + messaging turned into usable assets."],
                  ["Market Push", "Content + campaigns shipped with distribution baked in."],
                  ["Scale Mode", "Systems + templates so quality doesn’t drop later."],
                ].map(([t, d]) => (
                  <motion.div key={t} {...fadeUp}>
                    <GlassCard className="p-5">
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="mt-1 text-sm text-white/65">{d}</div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <motion.div {...fadeUp}>
                <GlassCard className="p-3">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={images.team}
                      alt="Creative collaboration"
                      className="h-[340px] md:h-[420px] w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070712]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <GlassCard className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-sm font-semibold">
                            Studio-grade quality, sprint-speed delivery.
                          </div>
                          <Chip>2–4 week cycles</Chip>
                        </div>
                        <div className="mt-2 text-sm text-white/65">
                          Clear scope → strong execution → real momentum.
                        </div>
                      </GlassCard>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative mt-16 md:mt-24 pb-16 md:pb-24">
        <Container>
          <motion.div {...fadeUp}>
            <GlassCard className="p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7">
                  <div className="text-2xl md:text-4xl font-semibold tracking-tight">
                    Ready to make your brand feel inevitable?
                  </div>
                  <div className="mt-3 text-sm md:text-base text-white/70">
                    One call. Clear plan. We’ll recommend the smallest set of moves that creates the biggest lift.
                  </div>
                </div>
                <div className="md:col-span-5 flex flex-col sm:flex-row gap-3 justify-start md:justify-end">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl bg-white text-black px-6 py-3 text-sm font-semibold hover:opacity-90"
                  >
                    Book a discovery call
                  </a>
                  <a
                    href="/work"
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    See our work
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </Container>
      </section>

      {/* Local styles for marquee + subtle floating */}
      <style>{`
        .marquee { 
          width: 200%;
          animation: marquee 22s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee { animation: none; width: 100%; }
        }
      `}</style>
    </div>
  );
}
