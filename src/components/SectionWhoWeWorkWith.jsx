import { useEffect, useMemo, useRef, useState } from "react";
import Container from "./Container";
import heroImg from "../assets/img/Screenshot_2025-12-24_135559-removebg-preview.png";
import { Users, Crown, Hospital, Briefcase } from "lucide-react";

export default function SectionWhoWeWorkWith() {
  const sectionRef = useRef(null);

  const rafScroll = useRef(0);
  const activeRef = useRef(false);

  const [rot, setRot] = useState(0);
  const rotTimerRef = useRef(null);

  // ✅ Hover control (desktop)
  const isHoveringRef = useRef(false);

  // ✅ Mobile carousel refs
  const mobileRailRef = useRef(null);
  const isTouchingRef = useRef(false);
  const wheelLockRef = useRef(false);

  // ✅ Stage measurement
  const domeRef = useRef(null);
  const [stageW, setStageW] = useState(1120);

  const items = useMemo(
    () => [
      {
        text: "Founders building long-term businesses",
        desc: "Clarity, positioning, and systems that scale — not quick wins.",
        Icon: Crown,
        num: "01",
      },
      {
        text: "Leadership teams scaling responsibly",
        desc: "Align teams, messaging, and growth decisions with trust-first strategy.",
        Icon: Users,
        num: "02",
      },
      {
        text: "Hospitals and healthcare institutions",
        desc: "Credibility-led communication that builds confidence and patient trust.",
        Icon: Hospital,
        num: "03",
      },
      {
        text: "Professional services and purpose-driven brands",
        desc: "Authority, consistency, and reputation-safe demand generation.",
        Icon: Briefcase,
        num: "04",
      },
    ],
    []
  );

  /* =========================================================
     ✅ Layout rules:
     - Center cards slightly ABOVE corner cards
     - Corner cards share same lower baseline
     - Only corner cards bend outward
     - On highlight: corners move outward
     - Center cards highlight stays straight (no sideways drift)
  ========================================================= */
  const DOME = useMemo(() => {
    // Must match CSS sizes
    const cardW = stageW <= 1024 ? (stageW <= 820 ? 220 : 230) : 240;

    // Baselines
    const yCorner = stageW <= 1024 ? 168 : 178; // lower
    const yCenter = stageW <= 1024 ? 144 : 102; // slightly above

    // Scale used in CSS
    const baseScale = 0.92;
    const hoverScale = 1.03; // hover scale
    const effW = cardW * baseScale * hoverScale;

    // breathing room
    const GAP = 26;
    const step = effW + GAP;

    // available half width from center
    const pad = 16;
    const halfAvail = Math.max(280, stageW / 2 - effW / 2 - pad);

    // keep them near but safe
    const innerX = Math.min(step * 0.62, halfAvail - step * 0.62);
    const outerX = Math.min(innerX + step, halfAvail);

    // tilts
    const outerTilt = stageW <= 1024 ? 16 : 18;
    const innerTilt = stageW <= 1024 ? 3 : 4;

    // highlight pushes (only corners)
    const pushCorner = stageW <= 1024 ? 12 : 14;

    return {
      cardW,
      positions: [
        // 01: corner left (lower baseline, outward tilt)
        {
          x: -outerX,
          y: yCorner,
          tilt: `${-outerTilt}deg`,
          z: 1,
          push: -pushCorner,
          kind: "corner",
        },

        // 02: center left (higher baseline, almost straight)
        {
          x: -innerX,
          y: yCenter,
          tilt: `${-innerTilt}deg`,
          z: 3,
          push: 0,
          kind: "center",
        },

        // 03: center right (higher baseline, almost straight)
        {
          x: innerX,
          y: yCenter,
          tilt: `${innerTilt}deg`,
          z: 3,
          push: 0,
          kind: "center",
        },

        // 04: corner right (lower baseline, outward tilt)
        {
          x: outerX,
          y: yCorner,
          tilt: `${outerTilt}deg`,
          z: 1,
          push: pushCorner,
          kind: "corner",
        },
      ],
    };
  }, [stageW]);

  // ✅ helpers
  const pauseRotator = () => {
    if (rotTimerRef.current) {
      clearInterval(rotTimerRef.current);
      rotTimerRef.current = null;
    }
  };

  const startRotator = () => {
    if (!activeRef.current) return;
    if (isHoveringRef.current) return;
    if (isTouchingRef.current) return;
    if (rotTimerRef.current) return;

    rotTimerRef.current = setInterval(() => {
      setRot((r) => (r + 1) % items.length);
    }, 2400);
  };

  // ✅ measure dome width
  useEffect(() => {
    const el = domeRef.current;
    if (!el) return;

    const update = () => setStageW(el.clientWidth || 1120);
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  // ✅ mobile snap on rot change
  // FIX: smooth scrollIntoView can cause iOS/Android page "jump to top" (scroll anchoring)
  // Desktop is unaffected (this runs only under 767px).
  useEffect(() => {
    const rail = mobileRailRef.current;
    if (!rail) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) return;

    // If user is currently dragging/swiping, do nothing
    if (isTouchingRef.current) return;

    const card = rail.querySelector(`[data-card-index="${rot}"]`);
    if (!card) return;

    // ✅ iOS-safe: no "smooth" to avoid page jump
    card.scrollIntoView({
      behavior: "auto",
      inline: "center",
      block: "nearest",
    });
  }, [rot]);

  // ✅ Scroll animation + IO + rotator
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const apply = () => {
      rafScroll.current = 0;
      if (!activeRef.current) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      const titleY = 28 - p * 28;
      const titleO = p;

      const cardsY = 22 - p * 22;
      const cardsO = clamp((p - 0.12) / 0.88, 0, 1);

      const start = 0.18;
      const end = 0.8;
      const q = clamp((p - start) / (end - start), 0, 1);

      const heroY = 26 - p * 26;
      const heroO = clamp((p - 0.08) / 0.35, 0, 1);
      const heroS = 0.96 + p * 0.05;

      el.style.setProperty("--titleY", `${titleY}px`);
      el.style.setProperty("--titleO", `${titleO}`);
      el.style.setProperty("--cardsY", `${cardsY}px`);
      el.style.setProperty("--cardsO", `${cardsO}`);

      el.style.setProperty("--p", `${p}`);
      el.style.setProperty("--q", `${q}`);

      el.style.setProperty("--heroY", `${heroY}px`);
      el.style.setProperty("--heroO", `${heroO}`);
      el.style.setProperty("--heroS", `${heroS}`);
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafScroll.current) return;
      rafScroll.current = requestAnimationFrame(apply);
    };

    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;
        if (activeRef.current) {
          onScroll();
          startRotator();
        } else {
          pauseRotator();
        }
      },
      { threshold: 0.01, rootMargin: "900px 0px 900px 0px" }
    );

    io.observe(el);

    // init vars
    el.style.setProperty("--titleY", "24px");
    el.style.setProperty("--titleO", "0");
    el.style.setProperty("--cardsY", "26px");
    el.style.setProperty("--cardsO", "0");
    el.style.setProperty("--p", "0");
    el.style.setProperty("--q", "0");
    el.style.setProperty("--heroY", "26px");
    el.style.setProperty("--heroO", "0");
    el.style.setProperty("--heroS", "0.96");

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      pauseRotator();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafScroll.current) cancelAnimationFrame(rafScroll.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  // ✅ Desktop hover handlers
  const handleEnter = (i) => {
    isHoveringRef.current = true;
    pauseRotator();
    setRot(i);
  };

  const handleLeave = () => {
    isHoveringRef.current = false;
    startRotator();
  };

  // ✅ Mobile interaction handlers
  const onTouchStart = () => {
    isTouchingRef.current = true;
    pauseRotator();
  };
  const onTouchEnd = () => {
    isTouchingRef.current = false;
    startRotator();
  };

  // ✅ sync centered card on mobile
  // FIX: only update rot while user is actually touching/dragging.
  // This prevents feedback loop: setRot -> scrollIntoView -> page jump.
  useEffect(() => {
    const rail = mobileRailRef.current;
    if (!rail) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) return;

    let raf = 0;

    const onRailScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;

        // ✅ Only sync while user is interacting
        if (!isTouchingRef.current) return;

        const cards = Array.from(rail.querySelectorAll("[data-card-index]"));
        if (!cards.length) return;

        const railRect = rail.getBoundingClientRect();
        const railCenter = railRect.left + railRect.width / 2;

        let bestIdx = 0;
        let bestDist = Infinity;

        for (const node of cards) {
          const r = node.getBoundingClientRect();
          const c = r.left + r.width / 2;
          const d = Math.abs(c - railCenter);
          const idx = Number(node.getAttribute("data-card-index") || "0");
          if (d < bestDist) {
            bestDist = d;
            bestIdx = idx;
          }
        }

        setRot((prev) => (prev === bestIdx ? prev : bestIdx));
      });
    };

    rail.addEventListener("scroll", onRailScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onRailScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // ✅ wheel -> horizontal scroll on mobile/tablet
  useEffect(() => {
    const rail = mobileRailRef.current;
    if (!rail) return;

    const isMobileOrTablet = window.matchMedia("(max-width: 1024px)").matches;
    if (!isMobileOrTablet) return;

    const onWheel = (e) => {
      if (wheelLockRef.current) {
        e.preventDefault();
        rail.scrollLeft += e.deltaY;
      }
    };

    const onEnter = () => {
      wheelLockRef.current = true;
    };
    const onLeave = () => {
      wheelLockRef.current = false;
    };

    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("mouseenter", onEnter);
    rail.addEventListener("mouseleave", onLeave);

    return () => {
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("mouseenter", onEnter);
      rail.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#07070B] font-mont text-white"
      style={{ transform: "translateZ(0)" }}
    >
      {/* ✅ SECTION-WIDE PARTICLES (goes near hero image) */}
      <div className="heroParticleLayer" aria-hidden="true">
        <div className="heroParticleDots" />
      </div>

      <Container className="relative pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        {/* ===== Title row ===== */}
        <div
          className="relative grid gap-10 lg:grid-cols-12"
          style={{
            transform: "translateY(var(--titleY))",
            opacity: "var(--titleO)",
            transition: "transform 260ms ease-out, opacity 260ms ease-out",
            willChange: "transform, opacity",
          }}
        >
          <div className="lg:col-span-8">
            <div className="text-xs font-semibold tracking-[0.28em] text-white/60">
              WHO WE WORK WITH
            </div>

            <h2
              className="
                mt-6 max-w-6xl
                text-[28px] leading-[1.15]
                font-extrabold
                sm:text-[64px] sm:leading-[1.0]
                md:text-[92px] md:leading-[0.96]
              "
            >
              Built for founders & teams that choose{" "}
              <span className="inline-block bg-gradient-to-r from-[#C7B9FF] via-[#9E8CFF] to-[#E6C6FF] bg-clip-text text-transparent">
                trust-first growth.
              </span>
            </h2>

            <div className="mt-5 max-w-2xl text-sm leading-7 text-white/65">
              <span className="cycleReveal">
                <span>
                  We partner with teams that prefer long-term credibility over
                  short-term hype.
                </span>
              </span>
            </div>
          </div>

          {/* hero image (desktop only) */}
          <div className="relative lg:col-span-4">
            <div
              className="pointer-events-none absolute right-[-100px] top-7 hidden lg:block"
              style={{
                opacity: "var(--heroO)",
                transform: "translateY(var(--heroY)) scale(var(--heroS))",
                transition:
                  "opacity 320ms ease, transform 520ms cubic-bezier(.2,.8,.2,1)",
                willChange: "opacity, transform",
              }}
            >
              <div className="absolute -inset-10 rounded-full bg-[#6C55FF]/18 blur-[70px]" />
              <img
                src={heroImg}
                alt="Floating accent"
                className="
                  heroSpin
                  w-[580px] xl:w-[800px] 2xl:w-[700px]
                  max-w-none
                  translate-x-8
                  drop-shadow-[0_80px_200px_rgba(0,0,0,0.75)]
                "
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* ===== Cards ===== */}
        <div
          className="mx-auto mt-14 max-w-6xl sm:mt-18 lg:mt-24"
          style={{
            transform: "translateY(var(--cardsY))",
            opacity: "var(--cardsO)",
            transition: "transform 280ms ease-out, opacity 280ms ease-out",
            willChange: "transform, opacity",
          }}
        >
          {/* ✅ Dome from md and up */}
          <div ref={domeRef} className="fanStage hidden md:block">
            <div className="fanArc" aria-hidden="true" />
            <div className="fanSpine" aria-hidden="true" />

            {items.map(({ text, desc, Icon, num }, i) => {
              const isActive = rot === i;
              const pos = DOME.positions[i] || {
                x: 0,
                y: 160,
                tilt: "0deg",
                z: 1,
                push: 0,
                kind: "center",
              };

              const reveal = `clamp((var(--q) - ${i * 0.22}) / 0.22, 0, 1)`;

              return (
                <div
                  key={text}
                  className="fanCardAbs"
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={handleLeave}
                  style={{
                    ["--x"]: `${pos.x}px`,
                    ["--y"]: `${pos.y}px`,
                    ["--z"]: pos.z,
                    ["--tilt"]: pos.tilt,
                    ["--push"]: `${pos.push || 0}px`,
                    ["--kind"]: pos.kind,
                    zIndex: isActive ? 50 : pos.z,

                    opacity: `calc(${reveal})`,
                    transform: `translate(-50%, -50%)
                      translateX(calc(var(--x)))
                      translateY(calc(var(--y) + (24px - 24px * ${reveal})))`,
                    transition:
                      "opacity 550ms ease, transform 900ms cubic-bezier(.2,.8,.2,1)",
                    willChange: "opacity, transform",
                  }}
                >
                  <div
                    className={`fanCard ${
                      pos.kind === "corner" ? "isCorner" : "isCenter"
                    } ${isActive ? "isActive" : ""}`}
                    style={{
                      ["--g1"]:
                        i === 0
                          ? "#7c737aff"
                          : i === 1
                          ? "#591a83ff"
                          : i === 2
                          ? "#652355ff"
                          : "#7c737aff",
                      ["--g2"]:
                        i === 0
                          ? "#33164dff"
                          : i === 1
                          ? "#3c0e32ff"
                          : i === 2
                          ? "#391553ff"
                          : "#652355ff",
                    }}
                  >
                    <div className="fanNum">{num}</div>

                    <div className="mt-6 flex items-start gap-3">
                      <span className="fanIcon">
                        <Icon className="h-5 w-5 text-white/90" />
                      </span>
                      <div className="fanTitle">{text}</div>
                    </div>

                    <div className="fanSub">{desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ✅ Mobile / Tablet: HORIZONTAL SNAP CAROUSEL */}
          <div className="md:hidden">
            <div
              ref={mobileRailRef}
              className="mobileRail"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              onPointerDown={onTouchStart}
              onPointerUp={onTouchEnd}
              onPointerCancel={onTouchEnd}
              onPointerLeave={onTouchEnd}
            >
              <div className="railSpacer" aria-hidden="true" />

              {items.map(({ text, desc, Icon, num }, i) => {
                const isActive = rot === i;
                return (
                  <div
                    key={text}
                    data-card-index={i}
                    className="snapCard"
                    onClick={() => setRot(i)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setRot(i);
                    }}
                  >
                    <div
                      className={`fanCard mobileCard ${
                        isActive ? "isActive" : ""
                      }`}
                      style={{
                        ["--g1"]:
                          i === 0
                            ? "#7c737aff"
                            : i === 1
                            ? "#591a83ff"
                            : i === 2
                            ? "#652355ff"
                            : "#7c737aff",
                        ["--g2"]:
                          i === 0
                            ? "#33164dff"
                            : i === 1
                            ? "#3c0e32ff"
                            : i === 2
                            ? "#391553ff"
                            : "#652355ff",
                        ["--tilt"]: "0deg",
                        ["--push"]: "0px",
                      }}
                    >
                      <div className="fanNum">{num}</div>

                      <div className="mt-6 flex items-start gap-3">
                        <span className="fanIcon">
                          <Icon className="h-5 w-5 text-white/90" />
                        </span>
                        <div className="fanTitle">{text}</div>
                      </div>

                      <div className="fanSub">{desc}</div>
                    </div>
                  </div>
                );
              })}

              <div className="railSpacer" aria-hidden="true" />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to card ${i + 1}`}
                  onClick={() => setRot(i)}
                  className={`dot ${rot === i ? "dotOn" : ""}`}
                />
              ))}
            </div>
          </div>

          <p className="ctaAttention mx-auto mt-20 max-w-4xl text-center sm:mt-12">
            We work best with teams that value{" "}
            <span className="ctaStrong">clarity</span>,{" "}
            <span className="ctaStrong">consistency</span>, and{" "}
            <span className="ctaStrong">reputation-safe growth</span> — and
            understand that <span className="ctaStrong">trust compounds</span>{" "}
            over time.
          </p>
        </div>
      </Container>

      <style>{`
        /* ============================
           HERO PARTICLES (near image)
           ============================ */
        .heroParticleLayer{
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        .heroParticleDots{
          position: absolute;
          right: -120px;
          top: -120px;
          width: 720px;
          height: 420px;
          border-radius: 999px;

          background-image:
            radial-gradient(circle, rgba(255,255,255,0.60) 0 1.1px, transparent 1.35px),
            radial-gradient(circle, rgba(199,185,255,0.92) 0 1.35px, transparent 1.7px),
            radial-gradient(circle, rgba(108,85,255,0.85) 0 1.2px, transparent 1.6px),
            radial-gradient(circle, rgba(124,104,243,0.70) 0 1.15px, transparent 1.55px);

          background-size: 18px 18px, 22px 22px, 28px 28px, 34px 34px;
          background-position: 0 0, 9px 12px, 14px 6px, 18px 16px;

          filter: drop-shadow(0 0 14px rgba(124,104,243,0.30));
          opacity: 0.9;

          animation: heroParticleDrift 6.5s linear infinite;
          transform-origin: 65% 35%;

          -webkit-mask-image: radial-gradient(circle at 55% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 78%);
          mask-image: radial-gradient(circle at 55% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 78%);
        }

        @keyframes heroParticleDrift{
          0%   { transform: rotate(0deg) translateY(0px); }
          100% { transform: rotate(360deg) translateY(0px); }
        }

        @media (max-width: 1024px){
          .heroParticleDots{
            right: -160px;
            top: -140px;
            width: 640px;
            height: 380px;
            opacity: 0.75;
          }
        }
        @media (max-width: 767px){
          .heroParticleDots{
            right: -220px;
            top: -160px;
            width: 560px;
            height: 340px;
            opacity: 0.55;
          }
        }

        /* ===== Attention CTA line ===== */
        .ctaAttention{
          font-size: 18px;
          line-height: 1.7;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: rgba(255,255,255,0.90);

          padding: 18px 18px;
          border-radius: 18px;

          border: 1px solid rgba(255,255,255,0.14);

          background:
            radial-gradient(900px circle at 50% 0%, rgba(199,185,255,0.12), transparent 55%),
            linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03));

          box-shadow:
            0 40px 110px -80px rgba(0,0,0,0.85),
            0 35px 120px -90px rgba(108,85,255,0.85);

          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);

          position: relative;
          overflow: hidden;

          transform: translateY(0);
          transition: transform 280ms ease, box-shadow 280ms ease, border-color 280ms ease;
        }

        .ctaAttention:hover{
          transform: translateY(-4px);
          border-color: rgba(199,185,255,0.30);
          box-shadow:
            0 60px 160px -110px rgba(0,0,0,0.85),
            0 55px 170px -120px rgba(108,85,255,0.95);
        }

        .ctaAttention::after{
          content:"";
          position: absolute;
          inset: -40% -30%;
          background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.22), transparent 50%);
          transform: translateX(-25%) rotate(12deg);
          opacity: 0.55;
          pointer-events: none;
          animation: ctaShimmer 5.2s ease-in-out infinite;
        }

        @keyframes ctaShimmer{
          0%   { transform: translateX(-30%) rotate(12deg); opacity: 0.20; }
          40%  { opacity: 0.60; }
          100% { transform: translateX(30%) rotate(12deg); opacity: 0.20; }
        }

        .ctaStrong{
          font-weight: 900;
          color: rgba(255,255,255,0.98);
          text-shadow: 0 0 22px rgba(56, 22, 192, 0.18);
        }

        @media (max-width: 820px){
          .ctaAttention{
            font-size: 16px;
            padding: 16px 14px;
          }
        }

        section{
          --titleY: 24px;
          --titleO: 0;
          --cardsY: 26px;
          --cardsO: 0;
          --p: 0;
          --q: 0;
          --heroY: 26px;
          --heroO: 0;
          --heroS: 0.96;
        }

        .cycleReveal{
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
        }
        .cycleReveal > span{
          display: inline-block;
          white-space: nowrap;
          animation: revealVanish 3.6s ease-in-out infinite;
          will-change: transform, opacity, clip-path;
        }
        @keyframes revealVanish{
          0%{ opacity: 0; transform: translateX(-26px); clip-path: inset(0 100% 0 0); }
          20%{ opacity: 1; transform: translateX(0); clip-path: inset(0 0 0 0); }
          70%{ opacity: 1; transform: translateX(0); clip-path: inset(0 0 0 0); }
          100%{ opacity: 0; transform: translateX(26px); clip-path: inset(0 0 0 100%); }
        }

        .heroSpin{
          animation: heroSpin 14s linear infinite, heroFloat 4.8s ease-in-out infinite;
          transform-origin: 50% 55%;
        }
        @keyframes heroSpin{ from{ transform: rotate(0deg);} to{ transform: rotate(360deg);} }
        @keyframes heroFloat{ 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-10px);} }

        @media (prefers-reduced-motion: reduce){
          .heroSpin{ animation: none; }
          .cycleReveal > span{ animation: none; clip-path: none; opacity: 1; transform: none; }
          .fanParticles::before{ animation: none; }
        }

        /* ===== Desktop Stage ===== */
        .fanStage{
          position: relative;
          height: 510px;
          margin: 0 auto;
          max-width: 1120px;
          width: min(1120px, 100%);
          transform: translateY(5px);
          isolation: isolate;
        }
        .fanCardAbs{
          position: absolute;
          left: 50%;
          top: 38%;
          z-index: var(--z);
        }

        .fanArc,
        .fanSpine,
        .fanParticles{
          position: absolute;
          left: 50%;
          top: 38%;
          width: 100%;
          height: 470px;
          transform: translate(-50%, -50%);
          border-radius: 999px;
          pointer-events: none;
          z-index: 0;
        }

        .fanArc{
          border: 1px solid rgba(255,255,255,0.13);
          mask-image: radial-gradient(circle at 50% 68%, transparent 56%, black 60%, black 70%, transparent 74%);
          -webkit-mask-image: radial-gradient(circle at 50% 68%, transparent 56%, black 60%, black 70%, transparent 74%);
          opacity: 0.95;
        }

        .fanSpine{
          background:
            radial-gradient(650px_circle_at_50%_68%, rgba(108,85,255,0.26), transparent 62%),
            radial-gradient(760px_circle_at_50%_68%, rgba(199,185,255,0.12), transparent 66%);
          mask-image: radial-gradient(circle at 50% 68%, transparent 50%, black 58%, black 66%, transparent 72%);
          -webkit-mask-image: radial-gradient(circle at 50% 68%, transparent 50%, black 58%, black 66%, transparent 72%);
          opacity: 0.95;
        }

        /* NOTE: you reference .fanParticles in reduced-motion,
           but it's not rendered in JSX — leaving as-is. */

        /* ===== Card ===== */
        .fanCard{
          width: 240px;
          height: 360px;

          border-radius: 28px;
          padding: 18px 18px 16px 18px;
          position: relative;
          overflow: hidden;

          background: linear-gradient(180deg, var(--g1) 0%, var(--g2) 100%);
          border: 1px solid rgba(255,255,255,0.14);

          transform: rotate(var(--tilt)) scale(0.92);
          transform-origin: 50% 112%;

          filter: saturate(0.85) brightness(0.88);
          box-shadow: 0 40px 120px -90px rgba(0,0,0,0.85);

          transition:
            transform 900ms cubic-bezier(.2,.8,.2,1),
            box-shadow 900ms cubic-bezier(.2,.8,.2,1),
            filter 700ms ease;
          will-change: transform, box-shadow, filter;

          cursor: pointer;
        }

        .fanCard::before{
          content:"";
          position:absolute;
          inset:-40% -30%;
          background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.24), transparent 55%);
          transform: rotate(18deg);
          opacity: 0.45;
          pointer-events:none;
        }

        .fanCard.isActive.isCorner{
          transform:
            rotate(var(--tilt))
            translateX(var(--push))
            translateY(-10px)
            scale(1.02);
          filter: saturate(1.18) brightness(1.06);
          box-shadow:
            0 70px 160px -90px rgba(0,0,0,0.9),
            0 40px 120px -60px rgba(108,85,255, 0.60);
        }

        .fanCard.isActive.isCenter{
          transform:
            rotate(var(--tilt))
            translateX(0px)
            translateY(-10px)
            scale(1.02);
          filter: saturate(1.18) brightness(1.06);
          box-shadow:
            0 70px 160px -90px rgba(0,0,0,0.9),
            0 40px 120px -60px rgba(108,85,255, 0.55);
        }

        .fanCard.isCorner:hover{
          transform:
            rotate(var(--tilt))
            translateX(calc(var(--push) * 1.1))
            translateY(-12px)
            scale(1.03);
          filter: saturate(1.12) brightness(1.06);
        }

        .fanCard.isCenter:hover{
          transform:
            rotate(var(--tilt))
            translateX(0px)
            translateY(-12px)
            scale(1.03);
          filter: saturate(1.12) brightness(1.06);
        }

        .fanNum{
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .22em;
          color: rgba(255,255,255,0.75);
        }

        .fanIcon{
          display:grid;
          place-items:center;
          width: 40px;
          height: 40px;
          border-radius: 16px;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
        }

        .fanTitle{
          font-size: 16px;
          font-weight: 800;
          line-height: 1.25;
          color: rgba(255,255,255,0.98);
        }

        .fanSub{
          margin-top: 16px;
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255,255,255,0.82);
        }

        @media (max-width: 1024px){
          .fanStage{ height: 480px; max-width: 1040px; }
          .fanArc,.fanSpine,.fanParticles{ height: 450px; }
          .fanCard{ width: 230px; height: 340px; }
        }

        @media (max-width: 820px){
          .fanStage{ height: 440px; transform: translateY(46px); }
          .fanCard{ width: 220px; height: 330px; }
        }

        /* ===== Mobile carousel ===== */
        .mobileRail{
          display: flex;
          gap: 14px;
          overflow-x: auto;
          overflow-y: hidden;
          padding: 6px 6px 14px 6px;

          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;

          scrollbar-width: none;
        }
        .mobileRail::-webkit-scrollbar{ display:none; }

        .railSpacer{
          flex: 0 0 10px;
        }

        .snapCard{
          flex: 0 0 auto;
          scroll-snap-align: center;
          scroll-snap-stop: always;
          outline: none;
        }

        .mobileCard{
          width: min(86vw, 340px);
          height: 320px;
          transform: scale(0.94);
          transform-origin: center;
        }
        .snapCard .fanCard.isActive{
          transform: translateY(-6px) scale(1.00);
        }

        .dot{
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: rgba(255,255,255,0.22);
          border: 1px solid rgba(255,255,255,0.18);
          transition: transform 200ms ease, background 200ms ease, opacity 200ms ease;
          opacity: .9;
        }
        .dotOn{
          background: rgba(199,185,255,0.9);
          transform: scale(1.25);
        }
      `}</style>
    </section>
  );
}
