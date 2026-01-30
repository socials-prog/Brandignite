// HeroVRStyle.jsx
// ✅ Desktop unchanged (same layout + premium look)
// ✅ Responsive for mobile/tablet: safer paddings, type scaling, card grid, image sizing
// ✅ FIXED: mobile title alignment (clean left edge + consistent line spacing)
// ✅ FIXED: "pattern" will NOT break like "pa / ttern" on small screens
//    (we keep per-letter animation, but we wrap each WORD in a nowrap container)
// ✅ Keeps: portal rings, DripTitle, ObservedPatternCards
// ✅ No shadows around images, images are contain
// ✅ Strong slide-in motion
// ✅ FIXED: float starts ONLY AFTER slide-in finishes (right hero image)

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

import vrImg from "../assets/img/phy.png";
import handshakeImg from "../assets/img/handshake.png";
import faceImg from "../assets/img/promise.png";
import jellyImg from "../assets/img/growth1.jpg";

// OPTIONAL (only if you have it)
import practiceBgVideo from "../assets/video/0_Purple_Abstract_3840x2160.mp4";

const easePremium = [0.18, 0.9, 0.18, 1];

const NBSP = "\u00A0";

// Split into tokens while preserving spaces as separate tokens
function splitIntoWordTokens(text) {
  // e.g. "we noticed a clear pattern."
  // -> ["we", " ", "noticed", " ", "a", " ", "clear", " ", "pattern."]
  return text.split(/(\s+)/).filter(Boolean);
}

function splitLetters(word) {
  return [...word].map((ch) => (ch === " " ? NBSP : ch));
}

/* ================== PORTAL RINGS BACKGROUND ================== */
function PortalRingsBG({ size = "hero", mode = "full" }) {
  const scale = size === "hero" ? 1.45 : 1;

  const showBase = mode === "full";
  const showGlow = mode === "full";
  const showVignette = mode === "full";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {showBase ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFF] via-white to-white" />
      ) : (
        <div className="absolute inset-0 bg-transparent" />
      )}

      {showGlow && (
        <motion.div
          className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 520 * scale,
            height: 520 * scale,
            background:
              "radial-gradient(circle, rgba(94,53,177,0.18) 0%, rgba(124,104,243,0.10) 32%, rgba(124,104,243,0.0) 70%)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <motion.div
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 840 * scale,
          height: 840 * scale,
          background:
            "conic-gradient(from 0deg, rgba(124,104,243,0.0), rgba(124,104,243,0.55), rgba(94,53,177,0.0), rgba(124,104,243,0.42), rgba(124,104,243,0.0))",
          maskImage:
            "radial-gradient(circle, transparent 42%, black 46%, black 62%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 42%, black 46%, black 62%, transparent 70%)",
          opacity: 0.95,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />

      {showVignette && (
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_50%_55%,rgba(0,0,0,0.00)_42%,rgba(0,0,0,0.06)_100%)]" />
      )}
    </div>
  );
}

/* ================== TITLES (FIXED WORD WRAP + MOBILE ALIGNMENT) ================== */
function DripTitle({
  textTop = "When we started",
  textBottom = "we noticed a clear pattern.",
  align = "left",
}) {
  const topTokens = splitIntoWordTokens(textTop);
  const bottomTokens = splitIntoWordTokens(textBottom);

  // ✅ Per-letter variants with global index delay (smooth stagger, but word-safe)
  const baseDelay = 0.08;
  const step = 0.045;

  const letterTop = {
    hidden: { y: -22, opacity: 0, rotate: -2 },
    show: (i) => ({
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.55, ease: easePremium, delay: baseDelay + i * step },
    }),
  };

  const letterBottom = {
    hidden: { y: -22, opacity: 0, rotate: -2 },
    show: (i) => ({
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.55, ease: easePremium, delay: baseDelay + i * step },
    }),
  };

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div className="text-[11px] font-semibold tracking-[0.34em] text-slate-600">
        OUR PHILOSOPHY
      </div>

      {/* ✅ Mobile alignment fix:
          - slightly relaxed leading on mobile
          - remove extra trailing NBSP in word wrappers on mobile
          - force a clean left edge with consistent wrap gaps
      */}
      <div className="mt-5 leading-[1.02] sm:leading-[0.92]">
        {/* TOP LINE */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="
            font-extrabold tracking-tight text-slate-900
            text-[32px] xs:text-[36px] sm:text-[52px] lg:text-[72px]
            break-normal [word-break:keep-all] [overflow-wrap:normal]
          "
          style={{ textWrap: "balance" }}
        >
          {(() => {
            let global = 0;

            return topTokens.map((tok, wi) => {
              if (/^\s+$/.test(tok)) {
                // ✅ make spacing consistent across wrapped lines (mobile)
                return (
                  <span key={`tsp-${wi}`} className="inline">
                    {NBSP}
                  </span>
                );
              }

              const letters = splitLetters(tok);

              // ✅ WORD WRAPPER => prevents "pa / ttern"
              return (
                <span key={`tw-${wi}`} className="inline-block whitespace-nowrap">
                  {letters.map((ch, li) => {
                    const idx = global++;
                    return (
                      <motion.span
                        key={`t-${wi}-${li}`}
                        custom={idx}
                        variants={letterTop}
                        className="inline-block"
                        style={{
                          textShadow:
                            "0 2px 0 rgba(124,104,243,0.12), 0 10px 28px rgba(2,6,23,0.10)",
                        }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              );
            });
          })()}
        </motion.h2>

        {/* BOTTOM LINE */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="
            mt-2 font-extrabold tracking-tight
            text-[32px] xs:text-[36px] sm:text-[52px] lg:text-[72px]
            break-normal [word-break:keep-all] [overflow-wrap:normal]
          "
          style={{ textWrap: "balance" }}
        >
          {(() => {
            let global = 0;

            return bottomTokens.map((tok, wi) => {
              if (/^\s+$/.test(tok)) {
                return (
                  <span key={`bsp-${wi}`} className="inline">
                    {NBSP}
                  </span>
                );
              }

              const letters = splitLetters(tok);

              return (
                <span key={`bw-${wi}`} className="inline-block whitespace-nowrap">
                  {letters.map((ch, li) => {
                    const idx = global++;
                    return (
                      <motion.span
                        key={`b-${wi}-${li}`}
                        custom={idx}
                        variants={letterBottom}
                        className="inline-block"
                        style={{
                          background:
                            "linear-gradient(180deg, #111827 0%, #111827 20%, #5E35B1 90%)",
                          WebkitBackgroundClip: "text",
                          color: "transparent",
                          textShadow:
                            "0 2px 0 rgba(124,104,243,0.10), 0 16px 38px rgba(94,53,177,0.12)",
                        }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              );
            });
          })()}
        </motion.h2>
      </div>

      <p className="mt-5 max-w-xl text-[13.5px] leading-7 text-slate-600 sm:mt-6 sm:text-base">
        Trust-first brands don’t get louder — they get clearer.
      </p>
    </div>
  );
}

/* ================== OBSERVED PATTERN (PREMIUM CARDS) ================== */
function ObservedPatternCards() {
  const cards = [
    { title: "Visible — but not trusted", desc: "Awareness without credibility doesn’t convert.", tag: "01" },
    { title: "Growing — but not sustainably", desc: "Short-term spikes don’t build long-term value.", tag: "02" },
    { title: "Noise without credibility", desc: "Without trust, visibility becomes background clutter.", tag: "03" },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % cards.length), 2200);
    return () => clearInterval(id);
  }, [cards.length]);

  return (
    <div className="mt-9 sm:mt-10">
      <div className="text-[11px] font-semibold tracking-[0.34em] text-slate-600">
        OBSERVED PATTERN
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => {
          const isActive = i === active;

          return (
            <motion.div
              key={c.tag}
              className="relative overflow-hidden rounded-[22px] border border-white/30 bg-[#0B0720] px-5 py-6"
              initial={false}
              animate={{
                y: isActive ? -10 : 0,
                opacity: isActive ? 1 : 0.78,
                scale: isActive ? 1.02 : 1,
              }}
              transition={{ duration: 0.55, ease: easePremium }}
              whileHover={{ y: -10, opacity: 1, scale: 1.02 }}
            >
              <motion.div
                className="pointer-events-none absolute inset-0"
                animate={{ opacity: isActive ? 1 : 0.35 }}
                transition={{ duration: 0.55, ease: easePremium }}
                style={{
                  background:
                    "radial-gradient(360px_circle_at_30%_20%, rgba(124,104,243,0.38), transparent 55%), radial-gradient(420px_circle_at_80%_70%, rgba(94,53,177,0.26), transparent 60%)",
                }}
              />

              <motion.div
                className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full"
                animate={{
                  y: isActive ? [0, 10, 0] : 0,
                  opacity: isActive ? 0.85 : 0.35,
                }}
                transition={{
                  duration: 2.6,
                  repeat: isActive ? Infinity : 0,
                  ease: "easeInOut",
                }}
                style={{
                  background:
                    "radial-gradient(circle, rgba(124,104,243,0.8), rgba(124,104,243,0.0) 70%)",
                }}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-semibold tracking-[0.28em] text-white/70">
                    {c.tag}
                  </div>

                  <motion.div
                    className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-white/85"
                    animate={{ opacity: isActive ? 1 : 0.0, y: isActive ? 0 : 6 }}
                    transition={{ duration: 0.35, ease: easePremium }}
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(124,104,243,0.32), rgba(94,53,177,0.22))",
                    }}
                  >
                    Highlight
                  </motion.div>
                </div>

                <div className="mt-4 text-[16px] font-extrabold leading-6 text-white">
                  {c.title}
                </div>
                <div className="mt-2 text-sm leading-6 text-white/75">
                  {c.desc}
                </div>

                <div className="mt-6 h-[2px] w-full rounded-full bg-white/10" />
                <motion.div
                  className="-mt-[2px] h-[2px] rounded-full"
                  initial={false}
                  animate={{ width: isActive ? "62%" : "28%", opacity: 1 }}
                  transition={{ duration: 0.65, ease: easePremium }}
                  style={{
                    background:
                      "linear-gradient(90deg, #7C68F3, #5E35B1, rgba(94,53,177,0.0))",
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ================== MAIN ================== */
export default function HeroVRStyle() {
  const items = useMemo(
    () => [
      { title: "Brand growth is treated as a long-term asset.", sub: "No hype. No shortcuts. Only compounding trust.", image: handshakeImg },
      { title: "We don’t over-promise outcomes", sub: "Clear expectations. Honest strategy. Measurable progress.", image: faceImg },
      { title: "We don’t compromise reputation for reach", sub: "Your name is the asset. We protect it while growing it.", image: jellyImg },
    ],
    []
  );

  // kept for your future header (not used in this snippet)
  const USE_VIDEO_BG = true;
  const VIDEO_SRC = practiceBgVideo;

  const vrControls = useAnimationControls();
  const [vrDidFloat, setVrDidFloat] = useState(false);

  const floatTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (floatTimerRef.current) window.clearTimeout(floatTimerRef.current);
      floatTimerRef.current = null;
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white font-mont">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <div className="relative mb-14 overflow-hidden rounded-[28px] border border-white/40 bg-white/60 backdrop-blur sm:mb-20 sm:rounded-[44px]">
          <PortalRingsBG size="hero" mode="full" />

          <div className="relative grid items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-6 lg:py-20">
            <div className="lg:col-span-7">
              <DripTitle
                textTop="When we started"
                textBottom="we noticed a clear pattern."
                align="left"
              />
              <ObservedPatternCards />
            </div>

            <div className="lg:col-span-5 flex items-start justify-center">
              <motion.img
                src={vrImg}
                alt=""
                draggable={false}
                className="w-full max-w-[420px] object-contain sm:max-w-[460px]"
                style={{ height: "clamp(320px, 52vw, 520px)" }}
                initial={{ y: 24, scale: 0.92, opacity: 0 }}
                whileInView={{ y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: easePremium }}
                animate={vrControls}
                onViewportEnter={() => {
                  if (vrDidFloat) return;
                  setVrDidFloat(true);

                  if (floatTimerRef.current) window.clearTimeout(floatTimerRef.current);

                  floatTimerRef.current = window.setTimeout(() => {
                    vrControls.start({
                      y: [-10, 10, -10],
                      transition: {
                        duration: 4.6,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      },
                    });
                  }, 1150);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Optional xs breakpoint helper if you don't have xs in Tailwind config */}
      <style>{`
        @media (min-width: 420px){
          .xs\\:text-\\[36px\\]{ font-size: 36px; }
        }
      `}</style>
    </section>
  );
}
