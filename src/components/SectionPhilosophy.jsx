// HeroVRStyle.jsx
// ✅ Premium “OCEAN ODYSSEY”-style IN PRACTICE header (giant word + sub word + glass nav)
// ✅ Optional MP4 background for the In Practice header (uses <video>), fallback gradient
// ✅ Keeps: portal rings, DripTitle, ObservedPatternCards, alternating RevealRow slide-ins
// ✅ No shadows around images, images are contain, strong slide-in motion
// ✅ FIXED: single clean file (you pasted twice)
// ✅ FIXED: float starts ONLY AFTER slide-in finishes (both the rows + the right hero image)

import { useEffect, useMemo, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

import vrImg from "../assets/img/phy.png";
import handshakeImg from "../assets/img/handshake.png";
import faceImg from "../assets/img/bubble.png";
import jellyImg from "../assets/img/jelly.png";

// OPTIONAL (only if you have it)
import practiceBgVideo from "../assets/video/0_Purple_Abstract_3840x2160.mp4";

const easePremium = [0.18, 0.9, 0.18, 1];

function splitLetters(text) {
  return [...text].map((ch) => (ch === " " ? "\u00A0" : ch));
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

/* ================== TITLES ================== */
function DripTitle({
  textTop = "When we started",
  textBottom = "we noticed a clear pattern.",
  align = "left",
}) {
  const top = splitLetters(textTop);
  const bottom = splitLetters(textBottom);

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
  };

  const letter = {
    hidden: { y: -22, opacity: 0, rotate: -2 },
    show: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.55, ease: easePremium },
    },
  };

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div className="text-[11px] font-semibold tracking-[0.34em] text-slate-600">
        OUR PHILOSOPHY
      </div>

      <div className="mt-5 leading-[0.92]">
        <motion.h2
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="text-[44px] font-extrabold tracking-tight text-slate-900 sm:text-[60px] lg:text-[72px]"
        >
          {top.map((ch, i) => (
            <motion.span
              key={`t-${i}`}
              variants={letter}
              className="inline-block"
              style={{
                textShadow:
                  "0 2px 0 rgba(124,104,243,0.12), 0 10px 28px rgba(2,6,23,0.10)",
              }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.h2>

        <motion.h2
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="mt-3 text-[44px] font-extrabold tracking-tight sm:text-[60px] lg:text-[72px]"
        >
          {bottom.map((ch, i) => (
            <motion.span
              key={`b-${i}`}
              variants={letter}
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
          ))}
        </motion.h2>
      </div>

      <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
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
    <div className="mt-10">
      <div className="text-[11px] font-semibold tracking-[0.34em] text-slate-600">
        OBSERVED PATTERN
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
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

/* ================== PREMIUM IN PRACTICE HEADER (OCEAN-STYLE) ================== */
function InPracticeHeroHeader({ useVideo = false, videoSrc = "" }) {
  return (
    <div className="relative overflow-hidden rounded-[44px]">
      {useVideo && videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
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

      <div className="relative px-6 pt-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-10 sm:pb-16 sm:pt-12">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h3
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: easePremium }}
              className="select-none text-[64px] font-extrabold leading-[0.85] tracking-tight text-white sm:text-[88px] lg:text-[120px]"
              style={{ textShadow: "0 30px 80px rgba(0,0,0,0.45)" }}
            >
              IN
              <span className="ml-4 bg-gradient-to-r from-[#B7A6FF] via-[#7C68F3] to-[#5E35B1] bg-clip-text text-transparent">
                PRACTICE
              </span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: easePremium, delay: 0.12 }}
              className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base"
            >
              Practical rules we follow so credibility compounds into demand — without shortcuts.
            </motion.p>

            <div className="mt-6 h-[3px] w-28 rounded-full bg-[linear-gradient(90deg,#7C68F3,#5E35B1,rgba(94,53,177,0.0))]" />
          </div>

          <div className="lg:col-span-4">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { t: "No hype", s: "Trust compounds" },
                { t: "Clear promises", s: "Measured progress" },
                { t: "Protect reputation", s: "Sustainable growth" },
              ].map((c, idx) => (
                <motion.div
                  key={c.t}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.75, ease: easePremium, delay: 0.12 + idx * 0.08 }}
                  className="rounded-[22px] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md"
                >
                  <div className="text-[12px] font-extrabold text-white">{c.t}</div>
                  <div className="mt-1 text-[12px] leading-5 text-white/70">{c.s}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.0),rgba(255,255,255,1))]" />
    </div>
  );
}

/* ================== REVEAL ROWS (ALTERNATING + STRONG SLIDE + FLOAT AFTER) ================== */
function RevealRow({ item, index }) {
  const flip = index % 2 === 1;
  const imgFrom = flip ? 340 : -340;
  const textFrom = flip ? -340 : 340;

  // each row floats slightly differently
  const floatAmp = 10 + (index % 3) * 2; // 10,12,14
  const floatDur = 3.6 + (index % 3) * 0.55; // 3.6,4.15,4.7

  // controls so float starts AFTER slide-in finishes
  const imgControls = useAnimationControls();
  const [didFloat, setDidFloat] = useState(false);

  return (
    <div className="py-10 sm:py-12">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* IMAGE: slide-in, then float */}
        <motion.div
          className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          initial={{ x: imgFrom, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: easePremium }}
          onViewportEnter={() => {
            // start float after slide finishes, only once
            if (didFloat) return;
            setDidFloat(true);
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
            <div className="relative overflow-hidden rounded-[34px] bg-transparent">
              <motion.img
                src={item.image}
                alt=""
                draggable={false}
                className="w-full object-contain"
                style={{ height: "320px" }}
                initial={{ y: 0 }}
                animate={imgControls}
              />
            </div>
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
          initial={{ x: textFrom, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: easePremium, delay: 0.15 }}
        >
          <div className="max-w-xl">
            <div className="text-[12px] font-semibold tracking-[0.34em] text-slate-600">
              0{index + 1}
            </div>

            <h4 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              <span className="bg-gradient-to-r from-[#111827] via-[#111827] to-[#5E35B1] bg-clip-text text-transparent">
                {item.title}
              </span>
            </h4>

            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              {item.sub}
            </p>

            <div className="mt-7 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#5E35B1] to-[#311B92]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ================== MAIN ================== */
export default function HeroVRStyle() {
  const items = useMemo(
    () => [
      { title: "We don’t sell quick wins", sub: "No hype. No shortcuts. Only compounding trust.", image: handshakeImg },
      { title: "We don’t over-promise outcomes", sub: "Clear expectations. Honest strategy. Measurable progress.", image: faceImg },
      { title: "We don’t compromise reputation for reach", sub: "Your name is the asset. We protect it while growing it.", image: jellyImg },
    ],
    []
  );

  // ✅ Video bg ON
  const USE_VIDEO_BG = true;
  const VIDEO_SRC = practiceBgVideo;

  // right hero image float AFTER it appears
  const vrControls = useAnimationControls();
  const [vrDidFloat, setVrDidFloat] = useState(false);

  return (
    <section className="relative overflow-hidden bg-white font-mont">
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">
        {/* TOP: Philosophy with PORTAL RINGS */}
        <div className="relative mb-20 overflow-hidden rounded-[44px] border border-white/40 bg-white/60 backdrop-blur">
          <PortalRingsBG size="hero" mode="full" />

          <div className="relative grid items-center gap-10 px-6 py-20 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DripTitle
                textTop="When we started"
                textBottom="we noticed a clear pattern."
                align="left"
              />
              <ObservedPatternCards />
            </div>

            {/* Right hero image: slide-in then float */}
            <div className="lg:col-span-5 flex items-start justify-center">
              <motion.img
                src={vrImg}
                alt=""
                draggable={false}
                className="w-full max-w-[460px] object-contain"
                style={{ height: "520px" }}
                initial={{ y: 24, scale: 0.92, opacity: 0 }}
                whileInView={{ y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: easePremium }}
                animate={vrControls}
                onViewportEnter={() => {
                  if (vrDidFloat) return;
                  setVrDidFloat(true);
                  window.setTimeout(() => {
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

        {/* IN PRACTICE — PREMIUM HERO HEADER */}
        <div className="mt-12">
          <InPracticeHeroHeader useVideo={USE_VIDEO_BG} videoSrc={VIDEO_SRC} />
        </div>

        {/* IN PRACTICE CONTENT (WHITE, NO BG COLOR) */}
        <div className="mt-8 sm:mt-10">
          {items.map((it, i) => (
            <RevealRow key={it.title} item={it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
