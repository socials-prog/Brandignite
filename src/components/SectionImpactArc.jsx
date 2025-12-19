import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import avatarImg from "../assets/img/ai.png"; // already-used path
import bgImg from "../assets/img/space-7283103_1280.jpg"; // ✅ new background

export default function SectionImpactArc() {
  const sectionRef = useRef(null);

  const [p, setP] = useState(0);
  const lastYRef = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const [dir, setDir] = useState("down");

  useEffect(() => {
    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const tick = () => {
      raf = 0;

      // direction detector
      const y = window.scrollY;
      const last = lastYRef.current;
      if (Math.abs(y - last) > 1) {
        setDir(y < last ? "up" : "down");
        lastYRef.current = y;
      }

      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // progress 0..1 as section enters
      const progress = clamp(1 - rect.top / (vh * 0.85), 0, 1);
      setP(progress);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // ✅ OPEN/CLOSE strength (down closes slightly, up opens)
  const dirZoom = dir === "up" ? 1.08 : 0.92;

  // ✅ section open/close (clip + scale + opacity)
  const open = Math.max(0, Math.min(1, (p - 0.05) / 0.9)); // 0..1
  const clipRight = 100 - open * 100; // 100% → 0%
  const sectionScale = 0.96 + open * 0.04; // 0.96 → 1.0

  const phases = [
    {
      tag: "PHASE 1",
      title: "Momentum (0–3 months)",
      desc: "Clarity, credibility, and direction.",
      grad:
        "linear-gradient(135deg, rgba(0,78,146,0.25) 0%, rgba(94,53,177,0.20) 55%, rgba(194,24,139,0.18) 100%)",
      line: "linear-gradient(90deg, #004e92 0%, #5e35b1 50%, #c2188b 100%)",
    },
    {
      tag: "PHASE 2",
      title: "Demand (3–9 months)",
      desc: "Consistency, trust, and better-fit enquiries.",
      grad:
        "linear-gradient(135deg, rgba(94,53,177,0.22) 0%, rgba(194,24,139,0.20) 55%, rgba(0,78,146,0.16) 100%)",
      line: "linear-gradient(90deg, #5e35b1 0%, #c2188b 55%, #004e92 100%)",
    },
    {
      tag: "PHASE 3",
      title: "Authority (9–18 months)",
      desc: "Leadership, reputation, and market gravity.",
      grad:
        "linear-gradient(135deg, rgba(194,24,139,0.22) 0%, rgba(0,78,146,0.20) 55%, rgba(94,53,177,0.16) 100%)",
      line: "linear-gradient(90deg, #c2188b 0%, #004e92 55%, #5e35b1 100%)",
    },
  ];

  // ✅ EXACT “WHAT WE DO” list from your brief
  const whatWeDo = [
  "Short-term campaigns without strategy",
"Guaranteed outcomes",
"Fear-based or misleading messaging",
"Trend-chasing that dilutes credibility",
"Discounted retainers",

  ];

  return (
    <section ref={sectionRef} className="relative overflow-hidden font-mont text-white">
      <style>{`
        @keyframes flowGrad {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* ✅ FULL BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img src={bgImg} alt="" className="h-full w-full object-cover" />
        {/* light premium tint so text stays readable (NOT a heavy overlay) */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* ✅ OPEN/CLOSE mask for the whole section content */}
      <div
        className="relative"
        style={{
          clipPath: `inset(0 ${clipRight}% 0 0)`,
          transform: `scale(${sectionScale})`,
          opacity: 0.35 + open * 0.65,
          transition: "clip-path 200ms ease-out, transform 220ms ease-out, opacity 220ms ease-out",
          willChange: "clip-path, transform, opacity",
        }}
      >
        <Container className="relative py-20 sm:py-24">
          {/* Header */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur">
                THE BRAND-IGNITE IMPACT ARC
              </div>

              {/* ✅ BIG BOLD TITLE */}
              <h2
                className="mt-6 max-w-4xl text-[44px] font-extrabold leading-[0.92] sm:text-[72px] md:text-[86px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #004e92 0%, #5e35b1 35%, #1a604bff 70%, #007f5f 100%)",
                  backgroundSize: "280% 280%",
                  animation: "flowGrad 7s ease-in-out infinite",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                A simple arc. Built for long-term trust.
              </h2>
            </div>

            {/* WHAT WE DO */}
            <div
              className="max-w-md rounded-3xl border border-white/25 bg-white/10 p-6 shadow-sm backdrop-blur"
              style={{
                transform: `translateY(${18 - open * 18}px) scale(${0.98 + open * 0.02})`,
                transition: "transform 220ms ease-out",
              }}
            >
              <div className="text-xs font-bold tracking-[0.22em] text-white/80">
                WHAT WE REFUSE TO DO
              </div>

              <ul className="mt-4 space-y-3">
                {whatWeDo.map((x, i) => (
                  <li
                    key={x}
                    className="flex items-start gap-3 text-sm font-semibold text-white/90"
                    style={{
                      opacity: open,
                      transform: `translateY(${Math.max(0, 14 - open * 14 + i)}px)`,
                      transition: `transform 520ms cubic-bezier(.2,.8,.2,1) ${
                        120 + i * 90
                      }ms, opacity 420ms ease ${120 + i * 90}ms`,
                    }}
                  >
                    <span className="mt-[6px] inline-block h-2 w-2 rounded-full bg-white/90" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Cards stack */}
          <div className="mt-14 space-y-6">
            {phases.map((x, idx) => {
              const reveal = Math.min(1, Math.max(0, (open - idx * 0.12) / 0.62));

              const y = 26 - reveal * 26;
              const settleScale = 0.90 + reveal * 0.07; // smaller + tight
              const scale = Math.max(0.86, Math.min(1.14, settleScale * dirZoom));

              const align =
                idx === 0
                  ? "lg:ml-auto lg:w-[82%]"
                  : idx === 1
                  ? "lg:ml-auto lg:w-[76%]"
                  : "lg:ml-auto lg:w-[70%]";

              return (
                <div
                  key={x.title}
                  className={`relative ${align}`}
                  style={{
                    opacity: reveal,
                    transform: `translateY(${y}px) scale(${scale})`,
                    transformOrigin: "center",
                    transition: "transform 160ms ease-out, opacity 220ms ease-out",
                    willChange: "transform, opacity",
                  }}
                >
                  <div className="relative overflow-hidden rounded-[34px] border border-white/25 bg-white/10 shadow-[0_22px_70px_rgba(0,0,0,0.22)] backdrop-blur">
                    <div className="h-[6px] w-full" style={{ backgroundImage: x.line }} />
                    <div className="pointer-events-none absolute inset-0 opacity-90" style={{ backgroundImage: x.grad }} />

                    <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7">
                      <div
                        className="shrink-0 rounded-[26px] p-5"
                        style={{
                          backgroundImage:
                            "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.10) 100%)",
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22)",
                        }}
                      >
                        <div className="h-[78px] w-[78px] overflow-hidden rounded-[20px] bg-white/10">
                          <img
                            src={avatarImg}
                            alt=""
                            className="h-full w-full object-cover opacity-90"
                            style={{ filter: "saturate(1.05)" }}
                          />
                        </div>

                        <div className="mt-3 inline-flex rounded-full bg-black/50 px-4 py-2 text-xs font-semibold text-white">
                          {x.tag}
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="text-[20px] font-extrabold leading-tight text-white sm:text-[22px]">
                          {x.title}
                        </div>
                        <div className="mt-2 text-[15px] leading-7 text-white/85 sm:text-base">
                          {x.desc}
                        </div>

                        <div className="mt-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85">
                          Trust compounds here.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none mx-auto mt-2 h-5 w-[84%] rounded-full bg-black/30 blur-[16px]" />
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
