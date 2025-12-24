// src/pages/Healthcare.jsx
import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import trustBg from "../assets/img/bright-purple-square-mosaic-textural-background.jpg";
export default function Healthcare() {
  // Enable smooth scrolling (works for anchor links + programmatic scroll)
  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
    return () => document.documentElement.classList.remove("scroll-smooth");
  }, []);

  const images = useMemo(
    () => ({
      hero:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
      team:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1600&q=80",
      corridor:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80",
      doctor:
        "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1600&q=80",
    }),
    []
  );

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
    },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <main className="min-h-screen text-slate-900 bg-gradient-to-b from-[#f6f8ff] via-[#f8fafc] to-white">
      {/* ====== HERO (premium, cinematic) ====== */}
      <section className="relative overflow-hidden" id="top">
        {/* background image */}
        <div className="absolute inset-0">
          {/* Brand gradient base (replaces dark base) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#004e92]/14 via-[#932370]/10 to-[#5d2219]/8" />

          {/* Soft brand radial beams */}
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_18%_22%,rgba(0,78,146,0.18),transparent_60%),radial-gradient(900px_circle_at_85%_30%,rgba(147,35,112,0.14),transparent_60%),radial-gradient(1000px_circle_at_70%_85%,rgba(93,34,25,0.10),transparent_62%)]" />

          {/* Keep your image but as a subtle texture */}
          <img
            src={images.hero}
            alt="Healthcare branding"
            className="h-full w-full object-cover opacity-[0.10]"
            loading="lazy"
          />

          {/* Orbs (keep same placement, just brand tints) */}
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#004e92]/18 blur-3xl" />
          <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[#932370]/16 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pt-28 pb-16 md:pt-32 md:pb-20">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <motion.div
              className="md:col-span-7"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.p
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 backdrop-blur px-4 py-2 text-xs tracking-wide text-slate-700"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#004e92]" />
                Trust-first branding for hospitals & specialists
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
              >
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #004e92 0%, #932370 55%, #5d2219 100%)",
                  }}
                >
                  Brand-Ignite
                </span>{" "}
                for Healthcare
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-xl text-base leading-7 text-slate-700"
              >
                Healthcare requires trust, ethics, and patient confidence. We work with hospitals as
                long-term reputation and visibility partners — built for credibility, not hype.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToId("principles")}
                  className="rounded-2xl bg-[#004e92] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  See Healthcare Principles
                </button>
                <button
                  onClick={() => scrollToId("engagement")}
                  className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
                >
                  View Engagement Model
                </button>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
                <StatChip title="Doctor-first" subtitle="Credibility led" />
                <StatChip title="Patient-safe" subtitle="Clear, calm" />
                <StatChip title="Ethical" subtitle="No shortcuts" />
              </motion.div>
            </motion.div>

            {/* right visual card */}
            <motion.div
              className="md:col-span-5"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/70 backdrop-blur shadow-[0_20px_80px_-40px_rgba(2,6,23,0.22)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#004e92]/10 via-transparent to-[#932370]/10" />
                <img
                  src={images.doctor}
                  alt="Doctor and patient"
                  className="h-[420px] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="rounded-2xl border border-slate-200 bg-white/85 backdrop-blur px-4 py-4">
                    <p className="text-sm font-semibold text-slate-900">
                      Healthcare branding that respects trust.
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      No fear-based messaging. No “guaranteed patients”. Only consistent reputation building.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== TRUST STRIP ====== */}
      {/* ====== TRUST STRIP (with background image) ====== */}
<section className="relative overflow-hidden">
  {/* background image + overlays */}
  <div className="pointer-events-none absolute inset-0">
    {/* image */}
    <img
      src={trustBg}
      alt="Trust background"
      className="h-full w-full object-cover"
    />

    {/* darken + brand tint for readability */}
    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/45" />

    {/* brand color wash */}
    <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_30%,rgba(0,78,146,0.35),transparent_60%),radial-gradient(900px_circle_at_85%_40%,rgba(147,35,112,0.30),transparent_60%)]" />
  </div>

  <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
    <motion.div
      className="grid gap-6 rounded-[32px] border border-white/15 bg-white/10 backdrop-blur-xl p-7 md:grid-cols-12 md:p-12 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.65)]"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {/* LEFT */}
      <div className="md:col-span-7">
        <BigTitle
          kicker="What healthcare branding must protect"
          title="Trust is the product."
        />

        <p className="mt-4 text-white/85 leading-7">
          Patients don’t just choose a hospital — they choose confidence.
          Your brand must feel consistent across search, content, doctors,
          and front-desk conversations.
        </p>
      </div>

      {/* RIGHT */}
      <div className="md:col-span-5 grid gap-3">
        <MiniPoint>Build visibility without compromising ethics</MiniPoint>
        <MiniPoint>Raise doctor credibility as the brand anchor</MiniPoint>
        <MiniPoint>Make communication calm, clear, patient-safe</MiniPoint>
      </div>
    </motion.div>
  </div>
</section>


      {/* ====== PRINCIPLES ====== */}
      {/* ====== PRINCIPLES (Designer / Branding look) ====== */}
<section id="principles" className="relative overflow-hidden">
  {/* designer background */}
  <div className="pointer-events-none absolute inset-0">
    {/* soft paper wash */}
    <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f7f9ff] to-white" />

    {/* brand beams */}
    <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_22%_15%,rgba(0,78,146,0.14),transparent_60%),radial-gradient(900px_circle_at_80%_22%,rgba(147,35,112,0.12),transparent_62%),radial-gradient(950px_circle_at_55%_90%,rgba(93,34,25,0.10),transparent_62%)]" />

    {/* subtle grain (optional, tiny) */}
    <div className="absolute inset-0 opacity-[0.06] mix-blend-multiply bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] [background-size:18px_18px]" />
  </div>

  <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid gap-10 md:grid-cols-12"
    >
      {/* LEFT */}
      <div className="md:col-span-5">
        {/* make title BIG + designer */}
        <div className="relative">
          <BigTitle kicker="Healthcare Principles" title="Ethics-led growth." />

          {/* accent underline bar */}
          <div className="mt-5 h-[2px] w-20 rounded-full bg-gradient-to-r from-[#004e92] via-[#932370] to-[#5d2219]" />
        </div>

        <p className="mt-6 text-slate-700 leading-7">
          We operate with rules that protect patients, safeguard doctors, and strengthen long-term reputation.
        </p>

        {/* image card: make it premium */}
        <div className="mt-10 relative overflow-hidden rounded-[32px] border border-slate-200 bg-white/70 backdrop-blur shadow-[0_30px_110px_-70px_rgba(2,6,23,0.28)]">
          {/* top accent line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#004e92] via-[#932370] to-[#5d2219]" />

          {/* image */}
          <img
            src={images.corridor}
            alt="Hospital environment"
            className="h-64 w-full object-cover"
            loading="lazy"
          />

          {/* cinematic overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-black/10" />

          {/* content */}
          <div className="p-7">
            <p className="text-sm font-semibold text-slate-900">Our non-negotiables</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-[#004e92]" />
                No fear-based marketing
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-[#004e92]" />
                No guaranteed patient promises
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-[#004e92]" />
                Patient-safe, compliant communication
              </li>
            </ul>

            {/* tiny designer chip */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 backdrop-blur px-4 py-2 text-[11px] font-semibold text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-[#932370]" />
              Built for calm confidence
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — cards */}
      <motion.div variants={stagger} className="md:col-span-7 grid gap-4 sm:grid-cols-2">
        {/* same content, but cards feel more “brand system” */}
        <PrincipleCard
          title="Doctor-first credibility"
          desc="Position doctors as the core trust asset — clarity, expertise, and consistency across touchpoints."
        />
        <PrincipleCard
          title="Patient-safe communication"
          desc="Calm, understandable language that reduces confusion — without oversimplifying care."
        />
        <PrincipleCard
          title="Ethical messaging"
          desc="Accuracy, restraint, and responsibility — your reputation outlives every campaign."
        />
        <PrincipleCard
          title="No fear-based marketing"
          desc="No panic hooks. We build confidence and clarity — the right patients will come for the right reasons."
        />
        <PrincipleCard
          title="No guaranteed promises"
          desc="Healthcare outcomes aren’t marketing claims. We focus on trust signals and visibility that converts."
        />
        <div className="hidden sm:block" />
      </motion.div>
    </motion.div>
  </div>
</section>

      {/* ====== SCORECARD (premium split + sticky feel) ====== */}
      <section id="scorecard" className="relative">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-12">
            <motion.div
              className="md:col-span-5 md:sticky md:top-28 h-fit"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <BigTitle kicker="Hospital Brand Impact Scorecard" title="Proof, not noise." />
              <p className="mt-4 text-slate-700 leading-7">
                We track trust signals that matter — and improve them through consistent reputation work.
              </p>

              <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white/70 backdrop-blur shadow-[0_18px_70px_-60px_rgba(2,6,23,0.16)]">
                <img
                  src={images.team}
                  alt="Healthcare team"
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <p className="text-sm font-semibold text-slate-900">Outcome you’ll feel</p>
                  <p className="mt-2 text-sm text-slate-700">
                    Better quality enquiries. Stronger doctor visibility. A reputation that stays consistent across months.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="md:col-span-7 grid gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <ScorecardCard
                title="Search credibility"
                desc="Your hospital should look legitimate, consistent, and reassuring across Google, maps, and brand presence."
                tag="Discovery trust"
              />
              <ScorecardCard
                title="Patient enquiry quality"
                desc="Not more leads — better leads. Clear service communication filters the right patients in."
                tag="Conversion clarity"
              />
              <ScorecardCard
                title="Doctor visibility"
                desc="Build doctor-led authority with clean positioning, consistent content themes, and credibility signals."
                tag="Authority building"
              />
              <ScorecardCard
                title="Reputation consistency"
                desc="From website to reviews to in-clinic messaging — one standard, one voice, one level of trust."
                tag="Brand consistency"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== ENGAGEMENT MODEL (timeline) ====== */}
      <section id="engagement" className="relative">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <motion.div
            className="rounded-[32px] border border-slate-200 bg-white/70 backdrop-blur p-7 md:p-12 shadow-[0_18px_70px_-60px_rgba(2,6,23,0.18)]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <BigTitle kicker="Engagement Model" title="Long-term by design." />
                <p className="mt-4 text-slate-700 leading-7">
                  Healthcare reputation doesn’t compound in 30 days. We build in clear horizons, review cycles,
                  and progress-based renewals.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Pill>Strategic Horizon: 18 months</Pill>
                  <Pill>6-month retainers</Pill>
                  <Pill>Quarterly reviews</Pill>
                  <Pill>Renewals earned</Pill>
                </div>
              </div>

              <div className="md:col-span-7">
                <TimelineItem
                  step="01"
                  title="Baseline + Trust Audit"
                  desc="We map reputation signals across search, messaging, doctors, and patient touchpoints."
                />
                <TimelineItem
                  step="02"
                  title="Credibility System"
                  desc="Doctor-first positioning, patient-safe communication, and content themes built for authority."
                />
                <TimelineItem
                  step="03"
                  title="Visibility, without hype"
                  desc="Clean discoverability and consistent visibility — aligned with ethics and long-term trust."
                />
                <TimelineItem
                  step="04"
                  title="Quarterly impact reviews"
                  desc="Every quarter, we review the scorecard: what improved, what needs tightening, what’s next."
                />
                <TimelineItem
                  step="05"
                  title="Renewals earned through progress"
                  desc="No lock-ins through pressure. We retain through outcomes and clarity — not promises."
                />
              </div>
            </div>

            <div className="mt-10">
              <div className="rounded-[24px] border border-slate-200 bg-gradient-to-r from-[#004e92]/10 via-white/70 to-[#932370]/10 p-6 md:p-7">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-base font-semibold text-slate-900">
                      Want a healthcare-first brand roadmap?
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      We’ll share a clarity-first plan for credibility, visibility, and patient-safe messaging.
                    </p>
                  </div>
                  <button
                    onClick={() => scrollToId("top")}
                    className="rounded-2xl bg-[#004e92] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                  >
                    Book a Call
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer spacing */}
      <div className="h-16" />
         <Footer />
    </main>
  );
}

/* ---------- components ---------- */

function BigTitle({ kicker, title }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.34em] text-slate-500 uppercase">
        {kicker}
      </p>

      <h2 className="mt-4 text-[34px] leading-[1.05] font-extrabold tracking-tight sm:text-[44px]">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #004e92 0%, #932370 55%, #5d2219 100%)",
            backgroundSize: "300% 300%",
            animation: "flowGrad 9s ease-in-out infinite",
          }}
        >
          {title}
        </span>
      </h2>

      <style>{`
        @keyframes flowGrad {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}


function StatChip({ title, subtitle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur px-4 py-3">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-0.5 text-xs text-slate-700">{subtitle}</p>
    </div>
  );
}

function MiniPoint({ children }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur px-5 py-4">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 h-2 w-2 rounded-full bg-[#004e92]" />
        <p className="text-sm text-white/85 leading-6">{children}</p>
      </div>
    </div>
  );
}


function PrincipleCard({ title, desc }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] },
        },
      }}
      className="group relative overflow-hidden rounded-[26px] border border-slate-200 bg-white/70 backdrop-blur p-6 shadow-[0_20px_70px_-55px_rgba(2,6,23,0.22)]"
    >
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#004e92]/12 blur-3xl opacity-0 transition group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-slate-900">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{desc}</p>
        </div>
        <span className="h-10 w-10 shrink-0 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur grid place-items-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z"
              stroke="rgba(0,78,146,0.9)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </motion.div>
  );
}

function ScorecardCard({ title, desc, tag }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] },
        },
      }}
      className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white/70 backdrop-blur p-6 shadow-[0_20px_70px_-55px_rgba(2,6,23,0.22)]"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#004e92] via-[#932370] to-[#5d2219]" />
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-lg font-semibold text-slate-900">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{desc}</p>
        </div>
        <span className="shrink-0 rounded-full border border-slate-200 bg-white/80 backdrop-blur px-3 py-1 text-[11px] font-semibold text-slate-700">
          {tag}
        </span>
      </div>
    </motion.div>
  );
}

function TimelineItem({ step, title, desc }) {
  return (
    <div className="relative pl-10 pb-8 last:pb-0">
      <div className="absolute left-2 top-1 h-full w-px bg-slate-200 last:hidden" />
      <div className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-slate-200 bg-white/80 backdrop-blur text-[11px] font-bold text-slate-700">
        {step}
      </div>
      <p className="text-base font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-sm leading-6 text-slate-700">{desc}</p>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white/80 backdrop-blur px-4 py-2 text-xs font-semibold text-slate-700">
      {children}
    </span>
  );
}

