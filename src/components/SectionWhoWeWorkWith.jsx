import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import meetImg from "../assets/img/three-women-working-together.jpg";
import curveImg from "../assets/img/curve-1246485_1280.png";
import { Users, Crown, Hospital, Briefcase } from "lucide-react";

export default function SectionWhoWeWorkWith() {
  const sectionRef = useRef(null);

  const [imgM, setImgM] = useState({ y: 60, o: 0, s: 0.96 });
  const [curveM, setCurveM] = useState({ y: 40, o: 0, s: 0.9, r: 0 });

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
      const progress = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      // Meet image rises
      setImgM({
        y: 60 - progress * 80,
        o: progress,
        s: 0.96 + progress * 0.04,
      });

      // Curve slides gently upward + fades in
      setCurveM({
        y: 40 - progress * 60,
        o: progress,
        s: 0.9 + progress * 0.1,
        r: progress * 6,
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

const items = [
  { text: "Founders building long-term businesses", Icon: Crown },
  { text: "Leadership teams scaling responsibly", Icon: Users },
  { text: "Hospitals and healthcare institutions", Icon: Hospital },
  { text: "Professional services and purpose-driven brands", Icon: Briefcase },
];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white font-mont text-slate-900"
    >
      {/* subtle background haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[140px]" />
        <div className="absolute right-[-240px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[160px]" />
      </div>

      <Container className="relative py-20 sm:py-24">
        {/* ===== CENTER TITLE ===== */}
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.22em] text-slate-500">
            WHO WE WORK WITH
          </div>

          <h2
            className="mx-auto mt-4 max-w-5xl text-[42px] font-extrabold leading-[0.95] sm:text-[72px] md:text-[88px]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #004e92 0%, #5e35b1 35%, #1a603dff 70%, #007f5f 100%)",
              backgroundSize: "300% 300%",
              animation: "flowGrad 7s ease-in-out infinite",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Built for founders & teams that choose trust-first growth.
          </h2>
        </div>

        {/* ===== CONTENT ===== */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* LEFT: POINTS */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
  {items.map(({ text, Icon }) => (
    <div
      key={text}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
    >
      <div
        className="absolute left-0 top-0 h-1 w-full"
        style={{
          background: "linear-gradient(90deg, #004e92, #5e35b1, #145642ff)",
        }}
      />

      <div className="flex items-start gap-3">
        {/* FILLED ICON BADGE */}
        <div
          className="grid h-10 w-10 place-items-center rounded-xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,78,146,0.18), rgba(194,24,139,0.16))",
            border: "1px solid rgba(2,6,23,0.08)",
          }}
        >
          <Icon className="h-5 w-5 text-slate-800" />
        </div>

        <div className="text-sm font-semibold leading-6 text-slate-900">
          {text}
        </div>
      </div>

      {/* subtle hover glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-violet/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
    </div>
  ))}
</div>


            <div className="mt-8 text-sm text-slate-600">
              We work best with teams that value clarity, consistency, and
              reputation-safe growth.
            </div>
          </div>

          {/* RIGHT: IMAGE */}
          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_28px_90px_rgba(0,0,0,0.10)]"
              style={{
                transform: `translateY(${imgM.y}px) scale(${imgM.s})`,
                opacity: imgM.o,
                transition: "transform 220ms ease-out, opacity 220ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={meetImg}
                alt="Who we work with"
                className="h-[360px] w-full object-cover sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </Container>

      {/* ===== CURVE IN BOTTOM-RIGHT CORNER ===== */}
      <img
        src={curveImg}
        alt=""
        className="pointer-events-none absolute bottom-[-120px] left-[14px] z-40 w-[320px] sm:w-[420px] md:w-[520px]"
        style={{
          transform: `translateY(${curveM.y}px) rotate(${curveM.r}deg) scale(${curveM.s})`,
          opacity: curveM.o,
          transition: "transform 240ms ease-out, opacity 260ms ease-out",
          willChange: "transform, opacity",
        }}
      />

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
