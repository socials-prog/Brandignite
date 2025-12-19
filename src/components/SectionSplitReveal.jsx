
import { useEffect, useRef, useState } from "react";
import Container from "./Container";

// images
import bigImg from "../assets/img/ai-generated-8145416_1280.jpg";
import smallImg from "../assets/img/sa.jpg";

export default function SectionSplitReveal() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const tick = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);
      setProgress(p);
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

  const reveal = Math.max(0, Math.min(1, (progress - 0.12) / 0.78));
  const revealPct = 100 - reveal * 100;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white font-mont"
    >
      {/* background haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[140px]" />
        <div className="absolute right-[-240px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[160px]" />
        <div className="absolute left-[45%] top-[60%] h-[520px] w-[520px] rounded-full bg-brand-navy/10 blur-[170px]" />
      </div>

      <Container className="relative py-20 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT IMAGE (bleeds to edge) */}
          <div className="relative lg:col-span-5 lg:-ml-[6vw]">
            <div
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_22px_70px_rgba(0,0,0,0.10)] lg:w-[calc(100%+6vw)]"
              style={{
                transform: `translateY(${42 - progress * 18}px) scale(${0.98 + progress * 0.02})`,
                opacity: Math.min(1, progress * 1.2),
                transition: "transform 180ms ease-out, opacity 200ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={smallImg}
                alt=""
                className="h-[440px] w-full object-cover sm:h-[520px] object-[70%_50%]"
              />

              {/* overlay content box */}
              <div className="absolute inset-0 flex items-end p-6 sm:p-7">
                <div
                  className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/40 bg-white/65 p-6 shadow-lg backdrop-blur"
                  style={{
                    transform: `translateY(${-12 - reveal * 14}px)`,
                    opacity: Math.min(1, progress * 1.25),
                    transition:
                      "transform 220ms ease-out, opacity 220ms ease-out",
                  }}
                >
                  {/* reveal sweep */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      clipPath: `inset(0 ${revealPct}% 0 0)`,
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.0) 100%)",
                      transition: "clip-path 160ms ease-out",
                    }}
                  />

                  <div
                    className="relative"
                    style={{
                      clipPath: `inset(0 ${revealPct}% 0 0)`,
                      transition: "clip-path 160ms ease-out",
                      willChange: "clip-path",
                    }}
                  >
                    <div className="text-xs font-semibold tracking-[0.22em] text-slate-700/80">
                      SAMPLE SECTION
                    </div>

                    <div className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      WHAT WE DO
                    </div>

                    {/* PREMIUM POINTS */}
                    <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-800 sm:text-base">
                      {[
                        "Brand Foundation & Digital Presence",
                        "Content, Visibility & Demand",
                        "Offline & Experiential Brand Building",
                        "Personal & Leadership Brand Building",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-white/35 bg-white/40 px-3 py-2 backdrop-blur"
                        >
                          <span className="mt-2 grid h-5 w-5 place-items-center rounded-full border border-slate-200 bg-white/70">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{
                                background:
                                  "linear-gradient(90deg,#004e92,#5e35b1,#c2188b)",
                              }}
                            />
                          </span>
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 inline-flex rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-800">
                      Scroll to reveal →
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative lg:col-span-7">
            <div
              className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-[0_28px_90px_rgba(0,0,0,0.12)]"
              style={{
                transform: `translateY(${82 - progress * 18}px) scale(${0.98 + progress * 0.02})`,
                opacity: Math.min(1, progress * 1.1),
                transition: "transform 200ms ease-out, opacity 220ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={bigImg}
                alt=""
                className="h-[420px] w-full object-cover sm:h-[520px] md:h-[620px]"
              />

              <div className="absolute left-6 top-6 rounded-full border border-white/50 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-900 backdrop-blur">
                Trust-first • Premium • Clean
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
