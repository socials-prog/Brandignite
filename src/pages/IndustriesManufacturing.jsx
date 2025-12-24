// src/pages/IndustriesManufacturing.jsx
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "../components/Container";
import Footer from "../components/Footer";

/* -----------------------------------------
   Shared motion presets (consistent)
------------------------------------------ */
const ease = [0.2, 0.8, 0.2, 1];

const fadeUp = {
  initial: { opacity: 0, y: 28, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.9, ease },
};

const fadeLeft = {
  initial: { opacity: 0, x: -28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.9, ease },
};

const fadeRight = {
  initial: { opacity: 0, x: 28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.9, ease },
};

/* -----------------------------------------
   HERO
------------------------------------------ */
function ManufacturingHero() {
  return (
    <section className="relative min-h-[120vh] bg-black text-white overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[140px]" />
        <div className="absolute right-[-260px] top-[-120px] h-[560px] w-[560px] rounded-full bg-brand-magenta blur-[160px]" />
        <div className="absolute left-[35%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[160px]" />
      </div>

      {/* angled shape */}
      <div
        className="pointer-events-none absolute left-[-10%] top-[42%] z-0 h-[520px] w-[860px] -translate-y-1/2 rotate-[-12deg] rounded-[52px] opacity-90"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,78,146,0.95) 0%, rgba(94,53,177,0.70) 45%, rgba(194,24,139,0.85) 100%)",
          clipPath: "polygon(0% 65%, 72% 12%, 100% 34%, 26% 88%)",
        }}
      />

      <Container className="relative z-10 pt-28 pb-32">
        <motion.div {...fadeUp}>
          <div className="text-xs tracking-[0.32em] text-white/60 mb-6">
            INDUSTRY — MANUFACTURING
          </div>

          <h1 className="text-[48px] sm:text-[88px] lg:text-[120px] font-extrabold leading-[0.95]">
            Manufacturing
            <br />
            Brands Don’t Win
            <br />
            on{" "}
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              Claims.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-white/70 leading-8">
            They win on credibility. We help manufacturing companies translate
            engineering strength and process excellence into brands buyers trust
            before they negotiate.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <NavLink
              to="/contact"
              className="rounded-2xl bg-white px-7 py-3 text-sm font-bold text-black hover:opacity-90"
            >
              Start a Conversation
            </NavLink>
            <NavLink
              to="/solutions"
              className="rounded-2xl border border-white/20 bg-white/0 px-7 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Our Approach
            </NavLink>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { t: "Trust-first", s: "Credibility led" },
              { t: "Proof-led", s: "Signals buyers need" },
              { t: "Long-term", s: "Compounding reputation" },
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
              >
                <div className="text-sm font-semibold">{x.t}</div>
                <div className="mt-1 text-xs text-white/65">{x.s}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   PROBLEM SECTION
------------------------------------------ */
function ManufacturingProblem() {
  return (
    <section className="relative bg-white py-28 overflow-hidden">
      {/* subtle haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-16 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[170px]" />
        <div className="absolute right-[-260px] top-[-160px] h-[560px] w-[560px] rounded-full bg-brand-magenta/10 blur-[200px]" />
      </div>

      <Container className="relative">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          <motion.div {...fadeLeft} className="lg:col-span-5">
            <div className="text-xs tracking-[0.28em] text-slate-500">
              THE REAL PROBLEM
            </div>
            <h2 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight">
              Strong capability.
              <br />
              <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
                Weak perception.
              </span>
            </h2>
          </motion.div>

          <motion.div
            {...fadeRight}
            className="lg:col-span-7 space-y-5 text-lg text-slate-600 leading-8"
          >
            <p>
              Most manufacturing companies struggle not because of capability —
              but because their value is invisible to the market.
            </p>
            <p>
              Buyers don’t doubt what you do. They hesitate to trust who you are —
              especially when risk, timelines, and scale are involved.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Visibility without conversion",
                "Long sales cycles with price-led negotiations",
                "Generic messaging beyond “quality”",
                "Outdated websites and inconsistent presence",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                >
                  <div className="text-sm font-semibold text-slate-900">
                    {item}
                  </div>
                </div>
              ))}
            </div>

            <p className="pt-2">
              In today’s market, capability alone doesn’t win contracts.
              <span className="font-semibold text-slate-900">
                {" "}
                Credibility, clarity, and consistency
              </span>{" "}
              do.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   APPROACH / TRUST SYSTEM
------------------------------------------ */
function ManufacturingTrustSystem() {
  return (
    <section className="relative py-32 bg-slate-50 overflow-hidden">
      {/* boutique wash */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_circle_at_22%_12%,rgba(0,78,146,0.10),transparent_60%),radial-gradient(900px_circle_at_82%_20%,rgba(194,24,139,0.10),transparent_60%),radial-gradient(900px_circle_at_50%_88%,rgba(0,127,95,0.10),transparent_60%)]" />
        <div className="absolute inset-x-0 top-0 h-[65%] bg-gradient-to-b from-white/85 via-slate-50 to-transparent" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="text-center max-w-4xl mx-auto">
          <div className="text-xs tracking-[0.32em] text-slate-500">
            OUR APPROACH
          </div>

          <h2 className="mt-6 text-5xl sm:text-6xl font-extrabold leading-tight">
            Trust is not marketing.
            <br />
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              It’s a system.
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            We design trust architecture for manufacturing brands — positioning,
            authority, proof, and consistency working together across every touchpoint.
          </p>
        </motion.div>

        <motion.div
          {...fadeUp}
          className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            "Positioning",
            "Authority",
            "Clarity",
            "Proof",
            "Consistency",
            "Reputation",
            "Narrative",
            "Demand",
          ].map((item) => (
            <div
              key={item}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-7 backdrop-blur shadow-sm transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(0,0,0,0.10)]"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, #004e92, #5e35b1, #007f5f)",
                }}
              />
              <div className="relative text-center font-semibold text-slate-900">
                {item}
              </div>
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-violet/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   SERVICES
------------------------------------------ */
function ManufacturingServices() {
  const services = [
    {
      title: "Brand Positioning & Market Clarity",
      desc: "We define who you serve, what you stand for, and why you’re the right long-term partner — in language buyers trust.",
    },
    {
      title: "Manufacturing Brand Identity & Visual System",
      desc: "Industrial-grade design systems that feel stable, capable, and future-ready — across decks, documents, and touchpoints.",
    },
    {
      title: "Website & Digital Presence for Manufacturers",
      desc: "Websites that answer one question instantly: can we trust this company to deliver at scale?",
    },
    {
      title: "Authority-Led Content & Communication",
      desc: "Capability storytelling, proof-led narratives, and communication that builds confidence without “selling.”",
    },
    {
      title: "Demand Support (Brand-Safe Growth)",
      desc: "Long-cycle demand systems aligned with procurement reality — without cheapening your brand.",
    },
  ];

  return (
    <section className="relative bg-white py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-52 top-16 h-[680px] w-[680px] rounded-full bg-brand-navy/10 blur-[220px]" />
        <div className="absolute right-[-320px] top-[-180px] h-[720px] w-[720px] rounded-full bg-brand-magenta/10 blur-[240px]" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-3xl">
          <div className="text-xs tracking-[0.32em] text-slate-500">
            SERVICES
          </div>
          <h2 className="mt-6 text-5xl sm:text-6xl font-extrabold leading-tight">
            Branding + Marketing
            <br />
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              for manufacturers.
            </span>
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-8">
            We don’t “market” factories. We position manufacturers as reliable,
            scalable, long-term partners.
          </p>
        </motion.div>

        <div className="mt-20 space-y-8">
          {services.map((s, idx) => (
            <motion.div
              key={s.title}
              {...fadeUp}
              className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur"
              style={{ transitionDelay: `${Math.min(idx * 70, 280)}ms` }}
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, #004e92, #5e35b1, #c2188b)",
                }}
              />

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <h3 className="lg:col-span-5 text-3xl sm:text-4xl font-extrabold text-slate-900">
                  {s.title}
                </h3>
                <p className="lg:col-span-7 text-lg text-slate-600 leading-8">
                  {s.desc}
                </p>
              </div>

              <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-violet/10 blur-3xl" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   WHO THIS IS FOR
------------------------------------------ */
function ManufacturingFit() {
  return (
    <section className="relative bg-slate-50 py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[18%] top-[18%] h-[560px] w-[560px] rounded-full bg-brand-violet/10 blur-[220px]" />
        <div className="absolute right-[10%] top-[6%] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[230px]" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-4xl">
          <div className="text-xs tracking-[0.32em] text-slate-500">
            FIT CHECK
          </div>
          <h2 className="mt-6 text-4xl sm:text-5xl font-extrabold">
            Who this is for
          </h2>

          <div className="mt-10 grid sm:grid-cols-2 gap-6 text-lg">
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
              ✓ Manufacturing companies scaling beyond referrals
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
              ✓ Export-oriented manufacturers
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
              ✓ OEM suppliers & industrial brands
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
              ✓ Process-driven, quality-led organizations
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/60 px-6 py-5 text-slate-400">
              ✕ Companies seeking quick leads at any cost
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/60 px-6 py-5 text-slate-400">
              ✕ Discount-driven or commodity-only players
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   CLOSING
------------------------------------------ */
function ManufacturingClosing() {
  return (
    <section className="relative bg-black py-32 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <div className="absolute -left-40 top-14 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[150px]" />
        <div className="absolute right-[-260px] top-[-160px] h-[620px] w-[620px] rounded-full bg-brand-magenta blur-[180px]" />
        <div className="absolute left-[40%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[170px]" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-4xl">
          <h2 className="text-5xl sm:text-6xl font-extrabold leading-tight">
            We don’t make manufacturing brands louder.
            <br />
            We make them{" "}
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              credible.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-white/70 leading-8">
            A brand that looks reliable before the first meeting.
            A reputation that shortens trust-building time and attracts serious buyers.
          </p>

          <NavLink
            to="/contact"
            className="inline-block mt-10 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-black hover:opacity-90"
          >
            Start a Conversation
          </NavLink>
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   PAGE EXPORT
------------------------------------------ */
export default function IndustriesManufacturing() {
  return (
    <main className="font-mont">
      <ManufacturingHero />
      <ManufacturingProblem />
      <ManufacturingTrustSystem />
      <ManufacturingServices />
      <ManufacturingFit />
      <ManufacturingClosing />
      <Footer />
    </main>
  );
}
