// src/pages/IndustriesIT.jsx
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "../components/Container";
import Footer from "../components/Footer";

/* ✅ Use ONLY 2 images total */
import bgImg from "../assets/img/company-3175300_1280.jpg"; // SECTION WITH BG IMAGE
import floatImg from "../assets/img/skyscraper-5178701_1280.jpg"; // SECTION WITH FLOATING BIG IMAGE

/* -----------------------------------------
   Shared motion presets (keep consistent)
------------------------------------------ */
const ease = [0.2, 0.8, 0.2, 1];

const fadeUp = {
  initial: { opacity: 0, y: 28, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.9, ease },
};

/* -----------------------------------------
   HERO (kept same style)
------------------------------------------ */
function ITHero() {
  return (
    <section className="relative min-h-[120vh] bg-black text-white overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[140px]" />
        <div className="absolute right-[-260px] top-[-120px] h-[560px] w-[560px] rounded-full bg-brand-magenta blur-[160px]" />
        <div className="absolute left-[35%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[160px]" />
      </div>

      <Container className="relative z-10 pt-28 pb-32">
        <motion.div {...fadeUp}>
          <div className="text-xs tracking-[0.32em] text-white/60 mb-6">
            INDUSTRY — IT &amp; TECHNOLOGY
          </div>

          <h1 className="text-[48px] sm:text-[88px] lg:text-[120px] font-extrabold leading-[0.95]">
            IT Brands
            <br />
            Don’t Win on{" "}
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              Noise.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-white/70 leading-8">
            They win on credibility.
            <br />
            We build authority-led brands for IT companies that sell trust,
            not promises.
          </p>

          <div className="mt-10 flex gap-4">
            <NavLink
              to="/contact"
              className="rounded-2xl bg-white px-7 py-3 text-sm font-bold text-black"
            >
              Start a Conversation
            </NavLink>
            <NavLink
              to="/solutions"
              className="rounded-2xl border border-white/20 px-7 py-3 text-sm font-bold text-white hover:bg-white/5"
            >
              Our Approach
            </NavLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   PROBLEM SECTION (NO IMAGES)
------------------------------------------ */
function ITProblem() {
  return (
    <section className="relative bg-white py-28 overflow-hidden">
      {/* boutique wash */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_circle_at_18%_10%,rgba(0,78,146,0.08),transparent_60%),radial-gradient(900px_circle_at_82%_18%,rgba(194,24,139,0.07),transparent_60%)]" />
        <div className="absolute inset-x-0 top-0 h-[65%] bg-gradient-to-b from-slate-50/90 via-white to-transparent" />
      </div>

      <Container className="relative">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <h2 className="text-[38px] sm:text-[56px] font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
                Strong engineering.
              </span>
              <br />
              <span className="text-slate-400">Weak positioning.</span>
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="lg:col-span-7 space-y-5 text-lg text-slate-600 leading-8"
          >
            <p>
              Most IT companies struggle not because of capability — but because
              of perception.
            </p>
            <p>
              Buyers don’t doubt *what* you do. They hesitate to trust *who* you
              are.
            </p>
            <ul className="mt-6 space-y-3">
              <li>• Visibility without conversion</li>
              <li>• Long sales cycles</li>
              <li>• Generic messaging</li>
              <li>• Undervalued expertise</li>
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   TRUST SYSTEM (✅ BG IMAGE SECTION)
------------------------------------------ */
function ITTrustSystem() {
  return (
    <section className="relative py-32 overflow-hidden text-white">
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src={bgImg}
          alt=""
          className="h-full w-full object-cover"
          draggable="false"
        />
        {/* dark overlay + brand tint */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_18%_18%,rgba(0,78,146,0.35),transparent_60%),radial-gradient(900px_circle_at_78%_22%,rgba(194,24,139,0.28),transparent_60%),radial-gradient(900px_circle_at_55%_90%,rgba(0,127,95,0.24),transparent_60%)]" />
      </div>

      <Container className="relative z-10">
        <motion.div {...fadeUp} className="text-center max-w-4xl mx-auto">
          <div className="text-xs tracking-[0.32em] text-white/70">OUR APPROACH</div>

          <h2 className="mt-6 text-[44px] sm:text-[64px] font-extrabold leading-tight">
            Trust is not branding.
            <br />
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              It’s a system.
            </span>
          </h2>

          <p className="mt-6 text-lg text-white/75 leading-8">
            We design trust architecture for IT brands —
            positioning, authority, proof, and consistency working together.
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
              className="group relative rounded-3xl border border-white/12 bg-white/5 backdrop-blur p-6 text-center font-semibold text-white shadow-[0_26px_90px_rgba(0,0,0,0.35)] transition hover:-translate-y-1"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,78,146,0.95), rgba(94,53,177,0.9), rgba(0,127,95,0.9))",
                }}
              />
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
              {item}
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   SERVICES (✅ FLOATING BIG IMAGE SECTION)
------------------------------------------ */
function ITServices() {
  const services = [
    {
      title: "IT Brand Positioning",
      desc: "Clear narrative, ICP clarity, and market relevance.",
    },
    {
      title: "Authority-Led Identity",
      desc: "Founder credibility, leadership positioning, and trust signals.",
    },
    {
      title: "Website & Digital Presence",
      desc: "Websites that answer one question — can we trust you?",
    },
    {
      title: "Content & Visibility",
      desc: "Thought leadership, not noise.",
    },
    {
      title: "Brand-Safe Demand",
      desc: "Growth without compromising reputation.",
    },
  ];

  return (
    <section className="relative bg-white py-32 overflow-hidden">
      {/* subtle haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-16 h-[560px] w-[560px] rounded-full bg-brand-navy/10 blur-[190px]" />
        <div className="absolute right-[-260px] top-[-120px] h-[620px] w-[620px] rounded-full bg-brand-magenta/10 blur-[210px]" />
      </div>

      {/* ✅ big floating image (only on md+) */}
      <motion.div
        className="pointer-events-none absolute right-[-120px] top-[110px] hidden md:block"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-160px" }}
        transition={{ duration: 1.0, ease }}
        style={{ willChange: "transform" }}
      >
        <div className="relative h-[520px] w-[520px] overflow-hidden rounded-[48px] border border-slate-200 bg-white shadow-[0_40px_140px_rgba(0,0,0,0.14)]">
          <img
            src={floatImg}
            alt=""
            className="h-full w-full object-cover"
            draggable="false"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-black/10" />
        </div>

        {/* soft shadow blob behind (3D feel) */}
        <div className="absolute -z-10 left-10 top-16 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[90px]" />
      </motion.div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-3xl">
          <div className="text-xs tracking-[0.32em] text-slate-500">SERVICES</div>
          <h2 className="mt-6 text-[44px] sm:text-[62px] font-extrabold leading-[1.02]">
            What we build for{" "}
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              IT brands
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 space-y-20 max-w-4xl">
          {services.map((s) => (
            <motion.div
              key={s.title}
              {...fadeUp}
              className="grid lg:grid-cols-12 gap-10 items-start"
            >
              <h3 className="lg:col-span-5 text-4xl font-extrabold">
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(0,78,146,1), rgba(94,53,177,1), rgba(0,127,95,1))",
                  }}
                >
                  {s.title}
                </span>
              </h3>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-slate-200 bg-white/75 backdrop-blur p-7 shadow-sm">
                  <p className="text-lg text-slate-600 leading-8">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* mobile-safe spacing so floating image doesn't feel cramped */}
        <div className="md:h-[140px]" />
      </Container>
    </section>
  );
}

/* -----------------------------------------
   WHO THIS IS FOR (NO IMAGES)
------------------------------------------ */
function ITFit() {
  return (
    <section className="relative bg-slate-50 py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_20%_20%,rgba(0,78,146,0.08),transparent_60%),radial-gradient(900px_circle_at_82%_18%,rgba(194,24,139,0.07),transparent_60%)]" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-3xl">
          <h2 className="text-[40px] sm:text-[56px] font-extrabold">
            Who this is{" "}
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              for
            </span>
          </h2>

          <div className="mt-10 grid sm:grid-cols-2 gap-6 text-lg">
            <div>✓ IT Services</div>
            <div>✓ SaaS &amp; Platforms</div>
            <div>✓ Consulting Firms</div>
            <div className="text-slate-400">✕ Quick-lead seekers</div>
            <div className="text-slate-400">✕ Discount brands</div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* -----------------------------------------
   CLOSING (NO IMAGES)
------------------------------------------ */
function ITClosing() {
  return (
    <section className="relative bg-black py-32 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[140px]" />
        <div className="absolute right-[-260px] top-[-120px] h-[560px] w-[560px] rounded-full bg-brand-magenta blur-[160px]" />
        <div className="absolute left-[35%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy blur-[160px]" />
      </div>

      <Container className="relative">
        <motion.div {...fadeUp} className="max-w-4xl">
          <h2 className="text-5xl font-extrabold leading-tight">
            We don’t make IT brands louder.
            <br />
            <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
              We make them believable.
            </span>
          </h2>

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
export default function IndustriesIT() {
  return (
    <main className="font-mont">
      <ITHero />
      <ITProblem />
      <ITTrustSystem />
      <ITServices />
      <ITFit />
      <ITClosing />
      <Footer />
    </main>
  );
}
