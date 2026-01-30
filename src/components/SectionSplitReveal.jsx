// SectionSplitReveal.jsx
import { useEffect, useMemo, useRef } from "react";
import Container from "./Container";
import { motion, useAnimationControls } from "framer-motion";

// images (your existing split-reveal)
import bigImg from "../assets/img/ai-generated-8145416_1280.jpg";
import smallImg from "../assets/img/281.jpg";

// moved from Philosophy → SplitReveal (In Practice assets)
import handshakeImg from "../assets/img/handshake.png";
import faceImg from "../assets/img/download (9).jpg";
import jellyImg from "../assets/img/Screenshot 2026-01-08 155310.png";

// OPTIONAL video bg (only if you have it)
import practiceBgVideo from "../assets/video/0_Purple_Abstract_3840x2160.mp4";

const easePremium = [0.18, 0.9, 0.18, 1];

// ✅ mobile detection (used to DISABLE whileInView on mobile to stop Safari scroll-jump)
const isMobile =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches;

/* ================== IN PRACTICE HEADER ================== */
function InPracticeHeroHeader({ useVideo = false, videoSrc = "" }) {
  return (
    <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] lg:rounded-[44px]">
      {useVideo && videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(900px_circle_at_30%_25%, rgba(124,104,243,0.32), transparent 55%), radial-gradient(900px_circle_at_70%_45%, rgba(94,53,177,0.28), transparent 58%), linear-gradient(180deg, rgba(0,0,0,0.78) 0%, rgba(10,7,32,0.55) 35%, rgba(255,255,255,0.0) 100%)",
          }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-black/35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1100px_circle_at_50%_20%,rgba(124,104,243,0.25),transparent_55%)]" />

      {/* mini glass bar */}
      <div className="relative px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-white/20" />
            <div className="text-[10px] font-semibold tracking-[0.28em] text-white/75 sm:text-[11px]">
              BRAND-IGNITE • IN PRACTICE
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h3
              // ✅ disable whileInView on mobile (prevents scroll snap)
              initial={isMobile ? false : { opacity: 0, y: 26 }}
              whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
              viewport={isMobile ? undefined : { once: true, amount: 0.6 }}
              transition={isMobile ? undefined : { duration: 0.9, ease: easePremium }}
              className="
                select-none font-extrabold tracking-tight text-white
                leading-[0.86]
                text-[44px] xs:text-[54px] sm:text-[88px] lg:text-[120px]
              "
              style={{ textShadow: "0 30px 80px rgba(0,0,0,0.45)" }}
            >
              IN
              <span className="ml-3 sm:ml-4 bg-gradient-to-r from-[#B7A6FF] via-[#7C68F3] to-[#5E35B1] bg-clip-text text-transparent">
                PRACTICE
              </span>
            </motion.h3>

            <motion.p
              initial={isMobile ? false : { opacity: 0, y: 18 }}
              whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
              viewport={isMobile ? undefined : { once: true, amount: 0.6 }}
              transition={
                isMobile
                  ? undefined
                  : { duration: 0.9, ease: easePremium, delay: 0.12 }
              }
              className="mt-4 max-w-2xl text-[13.5px] leading-7 text-white/80 sm:mt-5 sm:text-base"
            >
              Simple rules we follow so credibility compounds into demand — without shortcuts.
            </motion.p>

            <div className="mt-5 sm:mt-6 h-[3px] w-24 sm:w-28 rounded-full bg-[linear-gradient(90deg,#7C68F3,#5E35B1,rgba(94,53,177,0.0))]" />
          </div>

          <div className="lg:col-span-4">
            <div className="grid gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { t: "No hype", s: "Trust compounds" },
                { t: "Clear promises", s: "Measured progress" },
                { t: "Protect reputation", s: "Sustainable growth" },
              ].map((c, idx) => (
                <motion.div
                  key={c.t}
                  initial={isMobile ? false : { opacity: 0, y: 14 }}
                  whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                  viewport={isMobile ? undefined : { once: true, amount: 0.5 }}
                  transition={
                    isMobile
                      ? undefined
                      : {
                          duration: 0.75,
                          ease: easePremium,
                          delay: 0.12 + idx * 0.08,
                        }
                  }
                  className="rounded-[18px] sm:rounded-[22px] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md"
                >
                  <div className="text-[12px] font-extrabold text-white">{c.t}</div>
                  <div className="mt-1 text-[12px] leading-5 text-white/70">
                    {c.s}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.0),rgba(255,255,255,1))]" />
    </div>
  );
}

/* ================== REVEAL ROWS (alternating, float after slide-in) ================== */
function RevealRow({ item, index }) {
  const flip = index % 2 === 1;

  const imgFrom = flip ? 240 : -240;
  const textFrom = flip ? -240 : 240;

  const floatAmp = 10 + (index % 3) * 2;
  const floatDur = 3.6 + (index % 3) * 0.55;

  const imgControls = useAnimationControls();

  // ✅ prevents rerender during scroll
  const didFloatRef = useRef(false);

  return (
    <div className="py-9 sm:py-12">
      <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
        {/* IMAGE */}
        <motion.div
          className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          // ✅ Disable whileInView on mobile to stop Safari scroll snap
          initial={isMobile ? false : { x: imgFrom, opacity: 0 }}
          whileInView={isMobile ? undefined : { x: 0, opacity: 1 }}
          viewport={isMobile ? undefined : { once: true, amount: 0.35 }}
          transition={isMobile ? undefined : { duration: 0.95, ease: easePremium }}
          onViewportEnter={() => {
            // On mobile: don't start float (keeps scroll stable)
            if (isMobile) return;

            if (didFloatRef.current) return;
            didFloatRef.current = true;

            window.setTimeout(() => {
              imgControls.start({
                y: [-floatAmp, floatAmp, -floatAmp],
                transition: {
                  duration: floatDur,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                },
              });
            }, 980);
          }}
        >
          <div className="mx-auto w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-transparent">
              <motion.img
                src={item.image}
                alt=""
                draggable={false}
                className="w-full object-contain"
                style={{ height: "clamp(260px, 56vw, 320px)" }}
                initial={{ y: 0 }}
                animate={isMobile ? undefined : imgControls}
              />
            </div>
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
          initial={isMobile ? false : { x: textFrom, opacity: 0 }}
          whileInView={isMobile ? undefined : { x: 0, opacity: 1 }}
          viewport={isMobile ? undefined : { once: true, amount: 0.35 }}
          transition={
            isMobile
              ? undefined
              : { duration: 0.95, ease: easePremium, delay: 0.15 }
          }
        >
          <div className="max-w-xl">
            <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.34em] text-slate-600">
              0{index + 1}
            </div>

            <h4 className="mt-3 sm:mt-4 text-[26px] font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              <span className="bg-gradient-to-r from-[#111827] via-[#111827] to-[#5E35B1] bg-clip-text text-transparent">
                {item.title}
              </span>
            </h4>

            <p className="mt-3 sm:mt-4 text-[15px] leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {item.sub}
            </p>

            <div className="mt-6 sm:mt-7 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#5E35B1] to-[#311B92]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ================== MAIN ================== */
export default function SectionSplitReveal() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);
  const activeRef = useRef(false);

  const principles = useMemo(
    () => [
      {
        title: "Brand growth is treated as a long-term asset.",
        sub: "No hype. No shortcuts. Only compounding trust.",
        image: handshakeImg,
      },
      {
        title: "No inflated promises.",
        sub: "Clear expectations. Honest strategy. Measurable progress.",
        image: faceImg,
      },
      {
        title: "Reputation is never traded for reach.",
        sub: "Your name is the asset. We protect it while growing it.",
        image: jellyImg,
      },
    ],
    []
  );

  const USE_VIDEO_BG = true;
  const VIDEO_SRC = practiceBgVideo;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // ✅ MOBILE GUARD: no scroll-driven CSS vars on mobile
    if (isMobile) {
      el.style.setProperty("--p", "1");
      el.style.setProperty("--revealPct", "0%");
      return;
    }

    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const apply = () => {
      rafRef.current = 0;
      if (!activeRef.current) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);
      const reveal = clamp((p - 0.12) / 0.78, 0, 1);
      const revealPct = 100 - reveal * 100;

      el.style.setProperty("--p", String(p));
      el.style.setProperty("--revealPct", `${revealPct}%`);
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(apply);
    };

    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;
        if (activeRef.current) onScroll();
      },
      {
        threshold: 0.01,
        rootMargin: "200px 0px 200px 0px",
      }
    );

    io.observe(el);

    el.style.setProperty("--p", "0");
    el.style.setProperty("--revealPct", "100%");

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white font-mont splitRevealRoot"
    >
      {/* background haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[140px]" />
        <div className="absolute right-[-240px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[160px]" />
        <div className="absolute left-[45%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy/10 blur-[170px]" />
      </div>

      <Container className="relative py-16 sm:py-20 lg:py-24">
        {/* SPLIT REVEAL */}
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          {/* LEFT IMAGE */}
          <div className="relative lg:col-span-5 lg:-ml-[6vw]">
            <div
              className="
                relative overflow-hidden
                rounded-[26px] sm:rounded-3xl
                border border-slate-200 bg-white
                shadow-[0_22px_70px_rgba(0,0,0,0.10)]
                lg:w-[calc(100%+6vw)]
              "
              style={{
                transform:
                  "translateY(calc(42px - (var(--p) * 18px))) scale(calc(0.98 + (var(--p) * 0.02)))",
                opacity: "min(1, calc(var(--p) * 1.2))",
                transition: "transform 180ms ease-out, opacity 200ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={smallImg}
                alt=""
                className="w-full object-cover object-[70%_50%] h-[420px] sm:h-[520px]"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 flex items-end lg:items-center p-4 sm:p-7">
                <div
                  className="
                    overlayCard
                    relative w-full max-w-[520px]
                    overflow-hidden rounded-2xl
                    border border-white/40 bg-white/70
                    p-4 sm:p-6
                    backdrop-blur
                  "
                  style={{
                    opacity: "min(1, calc(var(--p) * 1.25))",
                    transition: "opacity 220ms ease-out",
                    willChange: "opacity",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      clipPath: "inset(0 var(--revealPct) 0 0)",
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.0) 100%)",
                      transition: "clip-path 180ms ease-out",
                      willChange: "clip-path",
                    }}
                  />

                  <div
                    className="relative"
                    style={{
                      clipPath: "inset(0 var(--revealPct) 0 0)",
                      transition: "clip-path 180ms ease-out",
                      willChange: "clip-path",
                    }}
                  >
                    <div className="text-xl font-extrabold text-slate-900 sm:text-3xl">
                      WHAT WE DO
                    </div>

                    <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-3 text-[13px] leading-6 text-slate-800 sm:text-base sm:leading-7">
                      {[
                        "Brand Foundation & Digital Presence",
                        "Content, Visibility & Demand",
                        "Offline & Experiential Brand Building",
                        "Personal & Leadership Brand Building",
                      ].map((item) => (
                        <li
                          key={item}
                          className="
                            flex items-start gap-3
                            rounded-xl border border-white/35 bg-white/45
                            px-3 py-2
                            backdrop-blur
                          "
                        >
                          <span className="mt-[6px] grid h-5 w-5 place-items-center rounded-full border border-slate-200 bg-white/70">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{
                                background:
                                  "linear-gradient(90deg,#004e92,#5e35b1,#c2188b)",
                              }}
                            />
                          </span>
                          <span className="min-w-0 font-medium break-words">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative lg:col-span-7">
            <div
              className="
                relative overflow-hidden
                rounded-[26px] sm:rounded-[34px]
                border border-slate-200 bg-white
                shadow-[0_28px_90px_rgba(0,0,0,0.12)]
              "
              style={{
                transform:
                  "translateY(calc(52px - (var(--p) * 18px))) scale(calc(0.98 + (var(--p) * 0.02)))",
                opacity: "min(1, calc(var(--p) * 1.1))",
                transition: "transform 200ms ease-out, opacity 220ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={bigImg}
                alt=""
                className="w-full object-cover h-[360px] sm:h-[520px] md:h-[620px]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute left-4 top-4 sm:left-6 sm:top-6 rounded-full border border-white/50 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-900 backdrop-blur">
                Trust-first • Premium • Clean
              </div>
            </div>
          </div>
        </div>

        {/* IN PRACTICE */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <InPracticeHeroHeader useVideo={USE_VIDEO_BG} videoSrc={VIDEO_SRC} />
        </div>

        <div className="mt-6 sm:mt-8 lg:mt-10">
          {principles.map((it, i) => (
            <RevealRow key={it.title} item={it} index={i} />
          ))}
        </div>
      </Container>

      <style>{`
        section { --p: 0; --revealPct: 100%; }

        /* ✅ desktop GPU ok */
        .splitRevealRoot { transform: translateZ(0); }

        /* ✅ iOS/mobile: avoid scroll re-anchoring/jump-to-top */
        @media (max-width: 768px){
          .splitRevealRoot { transform: none !important; }
        }

        .overlayCard{
          box-shadow: 0 18px 50px rgba(0,0,0,0.10);
        }

        /* Optional "xs" breakpoint helper without changing Tailwind config */
        @media (min-width: 420px){
          .xs\\:text-\\[54px\\]{ font-size: 54px; }
        }

        @media (max-width: 360px){
          .overlayCard{ padding: 14px; }
        }
      `}</style>
    </section>
  );
}
