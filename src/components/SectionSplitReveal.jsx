import { useEffect, useRef } from "react";
import Container from "./Container";

// images
import bigImg from "../assets/img/ai-generated-8145416_1280.jpg";
import smallImg from "../assets/img/281.jpg";

export default function SectionSplitReveal() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);
  const activeRef = useRef(false); // only animate when near viewport

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const apply = () => {
      rafRef.current = 0;
      if (!activeRef.current) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // same progress math as before
      const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      // reveal math (same)
      const reveal = clamp((p - 0.12) / 0.78, 0, 1);
      const revealPct = 100 - reveal * 100;

      // write to CSS variables (NO React re-render on scroll)
      el.style.setProperty("--p", String(p));
      el.style.setProperty("--revealPct", `${revealPct}%`);
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(apply);
    };

    // Observe visibility so we only animate while relevant
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries[0]?.isIntersecting;
        activeRef.current = !!v;
        if (activeRef.current) {
          // run once immediately when entering viewport
          onScroll();
        }
      },
      { root: null, threshold: 0.01, rootMargin: "600px 0px 600px 0px" }
    );

    io.observe(el);

    // initial values to avoid “jump”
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
      className="relative overflow-hidden bg-white font-mont"
      style={{
        // ensure smooth transforms
        transform: "translateZ(0)",
      }}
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
                // use CSS var --p (0..1)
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
                className="h-[140px] w-full object-cover sm:h-[520px] object-[70%_50%]"
                loading="lazy"
                decoding="async"
              />

              {/* overlay content box */}
              <div className="absolute inset-0 flex items-end p-6 sm:p-7">
                <div
                  className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/40 bg-white/65 p-6 shadow-lg backdrop-blur"
                  style={{
                    transform: "translateY(calc(-12px - ( (100% - var(--revealPct)) * 0.14 )))",
                    // keep your original opacity behavior, but from CSS var
                    opacity: "min(1, calc(var(--p) * 1.25))",
                    transition: "transform 220ms ease-out, opacity 220ms ease-out",
                    willChange: "transform, opacity",
                  }}
                >
                  {/* reveal sweep */}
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
                className="h-[420px] w-full object-cover sm:h-[520px] md:h-[620px]"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute left-6 top-1 rounded-full border border-white/50 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-900 backdrop-blur">
                Trust-first • Premium • Clean
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* default CSS var fallback */}
      <style>{`
        section { --p: 0; --revealPct: 100%; }
      `}</style>
    </section>
  );
}
