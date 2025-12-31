import { useEffect, useMemo, useRef, useState } from "react";
import Container from "./Container";
import heroImg from "../assets/img/Screenshot_2025-12-22_131700-removebg-preview.png";
import { Users, Crown, Hospital, Briefcase } from "lucide-react";

export default function SectionWhoWeWorkWith() {
  const sectionRef = useRef(null);

  const rafScroll = useRef(0);
  const activeRef = useRef(false);

  const [rot, setRot] = useState(0);
  const rotTimerRef = useRef(null);

  const items = useMemo(
    () => [
      { text: "Founders building long-term businesses", Icon: Crown, num: "01" },
      { text: "Leadership teams scaling responsibly", Icon: Users, num: "02" },
      { text: "Hospitals and healthcare institutions", Icon: Hospital, num: "03" },
      { text: "Professional services and purpose-driven brands", Icon: Briefcase, num: "04" },
    ],
    []
  );

  // ✅ Stronger dome + slightly lower stage positions (desktop/tablet fan)
  const layout = useMemo(() => {
    return [
      { x: -270, y: 110, tilt: "-18deg", z: 1 }, // 01 (left, lower)
      { x: -90, y: 22, tilt: "-6deg", z: 3 },   // 02 (near-center, higher)
      { x: 90, y: 22, tilt: "6deg", z: 3 },     // 03 (near-center, higher)
      { x: 270, y: 110, tilt: "18deg", z: 1 },  // 04 (right, lower)
    ];
  }, []);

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

    const startRotator = () => {
      if (rotTimerRef.current) return;
      rotTimerRef.current = setInterval(() => {
        setRot((r) => (r + 1) % items.length);
      }, 1100);
    };

    const stopRotator = () => {
      if (rotTimerRef.current) {
        clearInterval(rotTimerRef.current);
        rotTimerRef.current = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;
        if (activeRef.current) {
          onScroll();
          startRotator();
        } else {
          stopRotator();
        }
      },
      { threshold: 0.01, rootMargin: "900px 0px 900px 0px" }
    );

    io.observe(el);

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
      stopRotator();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafScroll.current) cancelAnimationFrame(rafScroll.current);
    };
  }, [items.length]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#07070B] font-mont text-white"
      style={{ transform: "translateZ(0)" }}
    >
      <Container className="relative py-24 sm:py-32">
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

            <h2 className="mt-6 max-w-6xl text-[44px] font-extrabold leading-[0.92] sm:text-[76px] md:text-[92px]">
              Built for founders & teams that choose{" "}
              <span className="bg-gradient-to-r from-[#C7B9FF] via-[#9E8CFF] to-[#E6C6FF] bg-clip-text text-transparent">
                trust-first growth.
              </span>
            </h2>

            <div className="mt-5 max-w-2xl text-sm leading-7 text-white/65">
              <span className="cycleReveal">
                <span>
                  We partner with teams that prefer long-term credibility over short-term hype.
                </span>
              </span>
            </div>
          </div>

          {/* ✅ hero image */}
          <div className="relative lg:col-span-4">
            <div
              className="pointer-events-none absolute right-[-8px] top-7 hidden lg:block"
              style={{
                opacity: "var(--heroO)",
                transform: "translateY(var(--heroY)) scale(var(--heroS))",
                transition: "opacity 320ms ease, transform 520ms cubic-bezier(.2,.8,.2,1)",
                willChange: "opacity, transform",
              }}
            >
              <div className="absolute -inset-10 rounded-full bg-[#6C55FF]/18 blur-[70px]" />
              <img
                src={heroImg}
                alt="Floating accent"
                className="heroSpin w-[780px] drop-shadow-[0_70px_160px_rgba(0,0,0,0.65)]"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* ===== Cards ===== */}
        <div
          className="mx-auto mt-24 max-w-6xl"
          style={{
            transform: "translateY(var(--cardsY))",
            opacity: "var(--cardsO)",
            transition: "transform 280ms ease-out, opacity 280ms ease-out",
            willChange: "transform, opacity",
          }}
        >
          {/* ✅ Dome from md and up (so you actually see it) */}
          <div className="fanStage hidden md:block">
            {items.map(({ text, Icon, num }, i) => {
              const isActive = rot === i;
              const pos = layout[i] || { x: 0, y: 0, tilt: "0deg", z: 1 };
              const reveal = `clamp((var(--q) - ${i * 0.22}) / 0.22, 0, 1)`;

              return (
                <div
                  key={text}
                  className="fanCardAbs"
                  style={{
                    ["--x"]: `${pos.x}px`,
                    ["--y"]: `${pos.y}px`,
                    ["--z"]: pos.z,
                    ["--tilt"]: pos.tilt,

                    opacity: `calc(${reveal})`,
                    // ✅ This is the “dome” positioning
                    transform: `translate(-50%, -50%)
                      translateX(var(--x))
                      translateY(calc(var(--y) + (30px - 30px * ${reveal})))`,
                    transition: "opacity 360ms ease, transform 520ms cubic-bezier(.2,.8,.2,1)",
                    willChange: "opacity, transform",
                  }}
                >
                  <div
                    className={`fanCard ${isActive ? "isActive" : ""}`}
                    style={{
                      ["--g1"]:
                        i === 0 ? "#7c737aff" : i === 1 ? "#591a83ff" : i === 2 ? "#652355ff" : "#7c737aff",
                      ["--g2"]:
                        i === 0 ? "#33164dff" : i === 1 ? "#3c0e32ff" : i === 2 ? "#391553ff" : "#652355ff",
                    }}
                  >
                    <div className="fanNum">{num}</div>

                    <div className="mt-6 flex items-start gap-3">
                      <span className="fanIcon">
                        <Icon className="h-5 w-5 text-white/90" />
                      </span>
                      <div className="fanTitle">{text}</div>
                    </div>

                    <div className="fanSub">
                      Long-term credibility
                      <br />
                      over short-term hype.
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ✅ Mobile: clean grid */}
          <div className="grid gap-4 sm:grid-cols-2 md:hidden">
            {items.map(({ text, Icon, num }, i) => {
              const isActive = rot === i;
              const reveal = `clamp((var(--q) - ${i * 0.22}) / 0.22, 0, 1)`;

              return (
                <div
                  key={text}
                  style={{
                    opacity: `calc(${reveal})`,
                    transform: `translateY(calc(26px - 26px * ${reveal}))`,
                    transition: "opacity 360ms ease, transform 520ms cubic-bezier(.2,.8,.2,1)",
                    willChange: "opacity, transform",
                  }}
                >
                  <div
                    className={`fanCard ${isActive ? "isActive" : ""}`}
                    style={{
                      ["--g1"]:
                        i === 0 ? "#7c737aff" : i === 1 ? "#591a83ff" : i === 2 ? "#652355ff" : "#7c737aff",
                      ["--g2"]:
                        i === 0 ? "#33164dff" : i === 1 ? "#3c0e32ff" : i === 2 ? "#391553ff" : "#652355ff",
                      ["--tilt"]: "0deg",
                    }}
                  >
                    <div className="fanNum">{num}</div>

                    <div className="mt-6 flex items-start gap-3">
                      <span className="fanIcon">
                        <Icon className="h-5 w-5 text-white/90" />
                      </span>
                      <div className="fanTitle">{text}</div>
                    </div>

                    <div className="fanSub">
                      Long-term credibility
                      <br />
                      over short-term hype.
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-7 text-white/55">
            We work best with teams that value clarity, consistency, and reputation-safe growth — and understand that trust compounds over time.
          </p>
        </div>
      </Container>

      <style>{`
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
        }

        /* =========================
           Fan Stage (Dome)
           ========================= */
        .fanStage{
          position: relative;
          height: 470px;
          margin: 0 auto;
          max-width: 1000px;

          /* ✅ bring it lil down */
          transform: translateY(60px);
        }

        .fanCardAbs{
          position: absolute;
          left: 50%;
          top: 55%;  /* ✅ lower the dome center */
          z-index: var(--z);
        }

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
          transform-origin: 50% 120%;

          filter: saturate(0.85) brightness(0.88);
          box-shadow: 0 40px 120px -90px rgba(0,0,0,0.85);

          transition:
            transform 600ms cubic-bezier(.2,.8,.2,1),
            box-shadow 600ms cubic-bezier(.2,.8,.2,1),
            filter 500ms ease;
          will-change: transform, box-shadow, filter;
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

        .fanCard.isActive{
          transform:
            rotate(calc(var(--tilt) * 0.15))
            translateY(-18px)
            scale(1.10);

          filter: saturate(1.35) brightness(1.12);

          box-shadow:
            0 70px 160px -90px rgba(0,0,0,0.9),
            0 40px 120px -60px rgba(108,85,255, 0.75);
        }

        .fanCard.isActive::after{
          content:"";
          position:absolute;
          inset:-6px;
          border-radius: 32px;
          background: radial-gradient(700px circle at 50% 20%, rgba(255,255,255,0.32), transparent 60%);
          opacity: 1;
          pointer-events:none;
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
          .fanStage{ height: 440px; max-width: 920px; }
          .fanCard{ width: 230px; height: 340px; }
        }

        @media (max-width: 820px){
          .fanStage{ height: 420px; transform: translateY(46px); }
          .fanCard{ width: 220px; height: 330px; }
        }
      `}</style>
    </section>
  );
}
