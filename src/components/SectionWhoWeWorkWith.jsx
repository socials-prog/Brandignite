import { useEffect, useMemo, useRef, useState } from "react";
import Container from "./Container";
import meetImg from "../assets/img/three-women-working-together.jpg";
import { Users, Crown, Hospital, Briefcase } from "lucide-react";

export default function SectionWhoWeWorkWith() {
  const sectionRef = useRef(null);

  // Scroll-driven motion
  const [m, setM] = useState({
    p: 0,
    titleY: 24,
    titleO: 0,
    cardsY: 26,
    cardsO: 0,
    imgY: 80,
    imgO: 0,
    imgS: 0.94,
  });

  // Mouse parallax (local to section)
  const mouse = useRef({ x: 0.5, y: 0.4 });
  const [mx, setMx] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const tick = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // progress 0 → 1
      const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      // Title + cards feel "editorial unfolding"
      setM({
        p,
        titleY: 28 - p * 28,
        titleO: p,
        cardsY: 22 - p * 22,
        cardsO: clamp((p - 0.12) / 0.88, 0, 1),
        imgY: 86 - p * 120,
        imgO: clamp((p - 0.06) / 0.94, 0, 1),
        imgS: 0.94 + p * 0.06,
      });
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

  // Mouse parallax (smooth)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1);
      const y = clamp((e.clientY - r.top) / r.height, 0, 1);
      mouse.current = { x, y };

      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        // rotate ranges: subtle (premium)
        const ry = (mouse.current.x - 0.5) * 8; // left/right
        const rx = (0.5 - mouse.current.y) * 6; // up/down
        setMx({ rx, ry });
      });
    };

    el.addEventListener("mousemove", onMove);
    return () => {
      el.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const items = useMemo(
    () => [
      { text: "Founders building long-term businesses", Icon: Crown },
      { text: "Leadership teams scaling responsibly", Icon: Users },
      { text: "Hospitals and healthcare institutions", Icon: Hospital },
      { text: "Professional services and purpose-driven brands", Icon: Briefcase },
    ],
    []
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white font-mont text-slate-900"
    >
      {/* ===== Designer background (boutique wash) ===== */}
      <div className="pointer-events-none absolute inset-0">
        {/* soft canvas tint */}
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_25%_10%,rgba(0,78,146,0.10),transparent_55%),radial-gradient(1000px_circle_at_85%_18%,rgba(194,24,139,0.10),transparent_55%),radial-gradient(900px_circle_at_55%_85%,rgba(0,127,95,0.10),transparent_60%)]" />
        {/* “designer paper” panel */}
        <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-slate-50/90 via-white to-transparent" />
      </div>

      <Container className="relative py-24 sm:py-32">
        {/* ===== TITLE (editorial unfold) ===== */}
        <div
          className="text-center"
          style={{
            transform: `translateY(${m.titleY}px)`,
            opacity: m.titleO,
            transition: "transform 260ms ease-out, opacity 260ms ease-out",
            willChange: "transform, opacity",
          }}
        >
          <div className="text-xs font-semibold tracking-[0.28em] text-slate-500">
            WHO WE WORK WITH
          </div>

          <h2
            className="mx-auto mt-6 max-w-6xl text-[44px] font-extrabold leading-[0.92] sm:text-[76px] md:text-[92px]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #004e92 0%, #5e35b1 35%, #1a603d 70%, #007f5f 100%)",
              backgroundSize: "300% 300%",
              animation: "flowGrad 8s ease-in-out infinite",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Built for founders & teams that choose trust-first growth.
          </h2>

          {/* tiny subline for premium rhythm */}
          <div className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
            We partner with teams that prefer long-term credibility over short-term hype.
          </div>
        </div>

        {/* ===== CONTENT GRID ===== */}
        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          {/* LEFT — CARDS */}
          <div
            className="lg:col-span-7"
            style={{
              transform: `translateY(${m.cardsY}px)`,
              opacity: m.cardsO,
              transition: "transform 280ms ease-out, opacity 280ms ease-out",
              willChange: "transform, opacity",
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              {items.map(({ text, Icon }, idx) => (
                <div
                  key={text}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(0,0,0,0.12)]"
                  style={{
                    transitionDelay: `${Math.min(idx * 40, 180)}ms`,
                  }}
                >
                  {/* top accent line */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background:
                        "linear-gradient(90deg, #004e92, #5e35b1, #007f5f)",
                    }}
                  />

                  {/* subtle sheen on hover */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                    <div
                      className="absolute -left-40 -top-32 h-64 w-64 rotate-12 rounded-full blur-3xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(0,78,146,0.18), transparent 60%)",
                      }}
                    />
                    <div
                      className="absolute -right-40 -bottom-32 h-64 w-64 -rotate-12 rounded-full blur-3xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(194,24,139,0.16), transparent 60%)",
                      }}
                    />
                  </div>

                  <div className="relative flex items-start gap-4">
                    {/* icon badge */}
                    <div
                      className="grid h-12 w-12 place-items-center rounded-2xl"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(0,78,146,0.18), rgba(194,24,139,0.14))",
                        border: "1px solid rgba(2,6,23,0.08)",
                      }}
                    >
                      <Icon className="h-6 w-6 text-slate-900" />
                    </div>

                    <div className="text-base font-semibold leading-6 text-slate-900">
                      {text}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 max-w-lg text-sm leading-7 text-slate-600">
              We work best with teams that value clarity, consistency, and
              reputation-safe growth — and understand that trust compounds over time.
            </p>
          </div>

          {/* RIGHT — IMAGE (parallax + depth) */}
          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_40px_120px_rgba(0,0,0,0.14)]"
              style={{
                transform: `translateY(${m.imgY}px) scale(${m.imgS}) perspective(900px) rotateX(${mx.rx}deg) rotateY(${mx.ry}deg)`,
                opacity: m.imgO,
                transition:
                  "transform 520ms cubic-bezier(.2,.8,.2,1), opacity 320ms ease",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={meetImg}
                alt="Who we work with"
                className="h-[380px] w-full object-cover sm:h-[440px]"
                draggable="false"
              />

              {/* editorial overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/6 via-transparent to-black/12" />

              {/* bottom caption chip */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/40 bg-white/70 px-4 py-3 text-xs font-semibold text-slate-800 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-navy" />
                  Trust-first growth partners
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* gradient animation */}
      <style>{`
        @keyframes flowGrad {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}
