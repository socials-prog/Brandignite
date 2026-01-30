import React, { useMemo, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

// ✅ Update these imports to your actual filenames
import refHero from "../assets/img/281.jpg";
import refCards from "../assets/img/3d.png";
import refBanner from "../assets/img/central.png";

const cx = (...classes) => classes.filter(Boolean).join(" ");

function useSectionMotion(options = { amount: 0.25 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: options.amount });
  return { ref, inView };
}

const FadeUp = ({ children, delay = 0, className = "" }) => {
  const { ref, inView } = useSectionMotion({ amount: 0.25 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-2xl border border-black/10 bg-white/80 p-5 shadow-sm backdrop-blur">
    <div className="text-sm text-black/60">{label}</div>
    <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
  </div>
);

const Pill = ({ title, desc }) => (
  <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
    <div className="text-lg font-semibold tracking-tight">{title}</div>
    <p className="mt-2 text-sm leading-relaxed text-black/65">{desc}</p>
  </div>
);

const Step = ({ k, title, desc }) => (
  <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
      Step {k}
    </div>
    <div className="mt-2 text-lg font-semibold tracking-tight text-white">{title}</div>
    <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
  </div>
);

export default function BrandIgniteManufacturing() {
  // Hero parallax
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yGlow = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-black">
      {/* Top nav */}
      

      {/* HERO (light background + bold type + purple/blue accents) */}
      <section ref={heroRef} className="relative overflow-hidden">
        {/* soft gradient background (not dark) */}
        <div className="absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-30"
               style={{ background: "radial-gradient(circle at 30% 30%, #7c3aed, transparent 60%)" }} />
          <motion.div
            style={{ y: yGlow }}
            className="absolute -bottom-44 right-[-120px] h-[520px] w-[520px] rounded-full blur-3xl opacity-25"
          >
            <div
              className="h-full w-full rounded-full"
              style={{ background: "radial-gradient(circle at 30% 30%, #2563eb, transparent 60%)" }}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fbfbfd] to-white" />
        </div>

        <motion.div style={{ opacity: heroFade }} className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <FadeUp>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold text-black/70 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                  Manufacturing-first brand + demand engine
                </div>
              </FadeUp>

              <FadeUp delay={0.08}>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl leading-[1.05]">
                  Make your manufacturing brand{" "}
                  <span className="bg-gradient-to-r from-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">
                    impossible to ignore.
                  </span>
                </h1>
              </FadeUp>

              <FadeUp delay={0.14}>
                <p className="mt-5 text-base leading-relaxed text-black/65 md:text-lg">
                  Brand-Ignite helps manufacturers turn capabilities into clear positioning,
                  build credibility, and generate qualified enquiries—without sounding generic or “agency-ish”.
                </p>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
                  >
                    Book a 30-min Discovery
                  </a>
                  <a
                    href="#results"
                    className="rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-black/5 transition"
                  >
                    See outcomes
                  </a>
                </div>
              </FadeUp>

              <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
                <Stat label="Positioning clarity" value="2–3 weeks" />
                <Stat label="Sales enablement kit" value="10 assets" />
                <Stat label="Inbound lift target" value="↑ 25–60%" />
              </div>
            </div>

            {/* Hero mock */}
            <motion.div style={{ y: yImg }} className="relative">
              <div className="absolute -inset-6 rounded-[28px] bg-gradient-to-br from-[#7c3aed]/20 via-transparent to-[#2563eb]/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-xl">
                <img
                  src={refHero}
                  alt="Reference hero layout"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* floating chips */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="absolute -bottom-6 left-6 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 shadow-sm backdrop-blur"
              >
                <div className="text-xs font-semibold text-black/70">For B2B Manufacturing</div>
                <div className="mt-1 text-sm text-black/60">
                  Auto • Industrial • Pharma • Precision • OEM
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* WHY (light, clean) */}
      <section id="why" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <FadeUp>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Manufacturing brands don’t need “more marketing.”
              </h2>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-black/65">
                They need **clear differentiation**, **buyer trust**, and **sales-ready proof**.
                We translate complex capabilities—processes, tolerances, certifications, capacity—
                into messaging buyers actually understand and act on.
              </p>
            </FadeUp>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Pill
                title="Positioning that sticks"
                desc="Define your category, your edge, and your ‘why you’—so every asset sounds consistent and credible."
              />
              <Pill
                title="Credibility at scale"
                desc="Turn certifications, QA, and case evidence into trust-building storytelling across web + decks."
              />
              <Pill
                title="Sales enablement"
                desc="Quoting is faster when your buyers understand value—capabilities, outcomes, and proof are ready."
              />
              <Pill
                title="Demand that’s qualified"
                desc="Attract decision-makers with content + campaigns built around real buying triggers."
              />
            </div>
          </div>

          <FadeUp className="relative">
            <div className="rounded-[28px] border border-black/10 bg-white p-4 shadow-sm">
              <img src={refBanner} alt="Reference banner typography" className="w-full rounded-2xl object-cover" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["ISO/CE credibility", "OEM-ready story", "Capability → Value", "Procurement-friendly messaging", "Plant-to-boardroom narrative"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-black/60"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* OFFERINGS (dark, but only this section) */}
      <section
        id="offerings"
        className="relative overflow-hidden bg-[#070411] text-white"
      >
        <div className="absolute inset-0">
          <div
            className="absolute -top-48 left-[-120px] h-[520px] w-[520px] rounded-full blur-3xl opacity-35"
            style={{ background: "radial-gradient(circle at 30% 30%, #7c3aed, transparent 60%)" }}
          />
          <div
            className="absolute -bottom-48 right-[-120px] h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
            style={{ background: "radial-gradient(circle at 30% 30%, #2563eb, transparent 60%)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/25 to-black/0" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <FadeUp>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70">
              OFFERINGS
              <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb]" />
              built for manufacturing sales cycles
            </div>
          </FadeUp>

          <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <FadeUp delay={0.08}>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                  A brand system + a demand engine.
                  <span className="block text-white/70">
                    Practical assets, not fluffy theory.
                  </span>
                </h2>
              </FadeUp>

              <div className="mt-8 grid gap-4">
                {[
                  {
                    title: "1) Brand & Positioning Sprint",
                    desc: "ICP + buyer triggers + differentiation + messaging architecture + proof map (certs, QA, outcomes).",
                  },
                  {
                    title: "2) Manufacturing Website Refresh",
                    desc: "Capability pages that sell, RFQ flows that convert, case-study storytelling, and credibility modules.",
                  },
                  {
                    title: "3) Sales Enablement Kit",
                    desc: "Company deck, product one-pagers, capability sheet, RFQ response templates, and plant profile.",
                  },
                  {
                    title: "4) Lead Gen & Partnerships",
                    desc: "LinkedIn + email + landing pages + remarketing that targets procurement, engineering, and founders.",
                  },
                ].map((o, i) => (
                  <FadeUp key={o.title} delay={0.12 + i * 0.06}>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <div className="text-lg font-semibold">{o.title}</div>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">{o.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            <FadeUp className="relative">
              <div className="absolute -inset-6 rounded-[28px] bg-gradient-to-br from-[#7c3aed]/25 via-transparent to-[#2563eb]/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl">
                <img src={refCards} alt="Reference cards layout" className="w-full object-cover" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    Deliverables
                  </div>
                  <div className="mt-2 text-sm text-white/80">Decks • Web • Case Studies • RFQ • Campaigns</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    Focus
                  </div>
                  <div className="mt-2 text-sm text-white/80">Clarity • Credibility • Conversions</div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PROCESS (light again) */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <FadeUp>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                The 4-phase build that manufacturing teams actually like.
              </h2>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-black/65">
                Fast discovery, sharp messaging, assets that ship, and a demand loop that keeps learning.
                You’ll see outputs every week—no “big reveal” surprises.
              </p>
            </FadeUp>

            <div className="mt-8 grid gap-4">
              {[
                ["Week 1", "Discovery & Proof Mining", "Interviews, ICP, buyer triggers, capability inventory, proof collection (certs, QA, outcomes)."],
                ["Week 2", "Positioning & Messaging", "Category narrative, value pillars, differentiators, objection handling, and brand voice guidelines."],
                ["Week 3", "Build & Enablement", "Website sections, decks, one-pagers, case-study templates, RFQ response structure."],
                ["Week 4+", "Launch & Demand Loop", "Campaigns, landing pages, tracking, iteration on what converts best."],
              ].map(([w, t, d], i) => (
                <FadeUp key={t} delay={0.12 + i * 0.06}>
                  <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-black/50">{w}</div>
                    <div className="mt-2 text-lg font-semibold tracking-tight">{t}</div>
                    <p className="mt-2 text-sm leading-relaxed text-black/65">{d}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          <FadeUp className="relative">
            <div className="rounded-[28px] border border-black/10 bg-white p-8 shadow-sm">
              <div className="text-sm font-semibold text-black/70">What you’ll walk away with</div>
              <div className="mt-6 grid gap-3">
                {[
                  "A single-page positioning blueprint (ICP, triggers, differentiators)",
                  "Messaging architecture (value pillars + proof points + objections)",
                  "Sales deck + capability one-pagers (ready to send)",
                  "Website conversion sections + RFQ flow recommendations",
                  "A 30-day demand plan (content + outreach + measurement)",
                ].map((x) => (
                  <div key={x} className="flex items-start gap-3 rounded-2xl border border-black/10 bg-[#fbfbfd] p-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb]" />
                    <div className="text-sm text-black/70">{x}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[28px] border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold tracking-tight">Best-fit manufacturers</div>
              <p className="mt-2 text-sm leading-relaxed text-black/65">
                OEM suppliers, precision engineering, contract manufacturing, industrial components, automation,
                specialty chemicals/pharma manufacturing—anyone selling complex capability to B2B buyers.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* RESULTS (dark accent strip but short) */}
      <section id="results" className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <FadeUp>
            <div className="rounded-[28px] border border-black/10 bg-gradient-to-br from-[#0b0718] via-[#0b0718] to-[#07162a] p-10 text-white shadow-xl">
              <div className="grid gap-10 md:grid-cols-3 md:items-end">
                <div className="md:col-span-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70">
                    Outcomes that matter in manufacturing
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                    Credibility that accelerates sales cycles.
                    <span className="block text-white/70">
                      Messaging that gets you shortlisted.
                    </span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    Expect clearer inbound conversations, better RFQ quality, and faster buyer understanding of your value.
                    We build proof-led marketing that procurement and engineering both respect.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">RFQ Quality</div>
                    <div className="mt-2 text-2xl font-semibold">↑ 20–40%</div>
                    <div className="mt-1 text-xs text-white/60">More relevant, less price-only</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Sales Speed</div>
                    <div className="mt-2 text-2xl font-semibold">↓ 10–25%</div>
                    <div className="mt-1 text-xs text-white/60">Faster early-stage clarity</div>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <Step
                  k="01"
                  title="Proof-first storytelling"
                  desc="Certifications, QA, lead times, tolerances, capacity—turned into buyer-friendly proof modules."
                />
                <Step
                  k="02"
                  title="Conversion-ready assets"
                  desc="Decks + capability pages that answer procurement + engineering questions without friction."
                />
                <Step
                  k="03"
                  title="Repeatable demand loop"
                  desc="Campaigns you can run monthly—measured, refined, and aligned to real buying triggers."
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CONTACT (light, clean CTA) */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <FadeUp>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Want a manufacturing brand that sells what you do—clearly?
              </h2>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-black/65">
                Share your website + a sample RFQ. We’ll reply with a quick audit:
                what’s unclear, what’s missing, and the fastest fixes to improve inbound quality.
              </p>
            </FadeUp>

            <FadeUp delay={0.14}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#"
                  className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
                >
                  Email for Audit Request
                </a>
                <a
                  href="#offerings"
                  className="rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-black/5 transition"
                >
                  View Offerings
                </a>
              </div>
            </FadeUp>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold">Best when you have</div>
                <p className="mt-2 text-sm text-black/65">
                  Defined capabilities, past projects, certifications, and a sales team ready to follow up.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold">Also great for</div>
                <p className="mt-2 text-sm text-black/65">
                  New plants, export pushes, product line expansion, or repositioning away from commodity pricing.
                </p>
              </div>
            </div>
          </div>

          <FadeUp className="relative">
            <div className="absolute -inset-6 rounded-[28px] bg-gradient-to-br from-[#7c3aed]/20 via-transparent to-[#2563eb]/20 blur-2xl" />
            <div className="relative rounded-[28px] border border-black/10 bg-white p-8 shadow-sm">
              <div className="text-sm font-semibold tracking-tight">Quick contact form (frontend)</div>

              <form className="mt-6 grid gap-4">
                <input
                  className="w-full rounded-2xl border border-black/10 bg-[#fbfbfd] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#7c3aed]/30"
                  placeholder="Name"
                />
                <input
                  className="w-full rounded-2xl border border-black/10 bg-[#fbfbfd] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#2563eb]/30"
                  placeholder="Work email"
                />
                <input
                  className="w-full rounded-2xl border border-black/10 bg-[#fbfbfd] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#7c3aed]/30"
                  placeholder="Company / Industry"
                />
                <textarea
                  rows={4}
                  className="w-full rounded-2xl border border-black/10 bg-[#fbfbfd] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-black/10"
                  placeholder="What are you trying to grow? (RFQs, exports, partnerships, premium positioning, etc.)"
                />
                <button
                  type="button"
                  className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
                >
                  Request Audit
                </button>
                <p className="text-xs text-black/55">
                  Tip: include a website link + a sample RFQ to get the fastest, most useful audit.
                </p>
              </form>
            </div>

            <div className="mt-4 text-center text-xs text-black/50">
              © {new Date().getFullYear()} Brand-Ignite • Manufacturing Growth Studio
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
