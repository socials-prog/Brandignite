import { useEffect, useRef } from "react";
import Container from "./Container";
import deskImg from "../assets/img/Screenshot 2026-01-02 141310.png";

export default function SectionHowWeWork() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);
  const activeRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const apply = () => {
      rafRef.current = 0;
      if (!activeRef.current) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // section progress 0 → 1 (same math)
      const progress = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      // IMAGE: comes in early
      const imgP = clamp(progress / 0.55, 0, 1);
      const imgY = 70 - imgP * 90; // 70 → -20
      const imgO = imgP;
      const imgS = 0.96 + imgP * 0.06; // 0.96 → 1.02

      // TEXT: starts after image is mostly in
      const txtP = clamp((progress - 0.35) / 0.55, 0, 1);
      const txtY = 26 - txtP * 26; // 26 → 0
      const txtO = txtP;

      // write to CSS vars (no React rerenders)
      el.style.setProperty("--imgY", `${imgY}px`);
      el.style.setProperty("--imgO", String(imgO));
      el.style.setProperty("--imgS", String(imgS));

      el.style.setProperty("--txtY", `${txtY}px`);
      el.style.setProperty("--txtO", String(txtO));
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(apply);
    };

    // only animate when near viewport
    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;
        if (activeRef.current) onScroll();
      },
      { threshold: 0.01, rootMargin: "600px 0px 600px 0px" }
    );
    io.observe(el);

    // initial values to prevent jump
    el.style.setProperty("--imgY", "70px");
    el.style.setProperty("--imgO", "0");
    el.style.setProperty("--imgS", "0.96");
    el.style.setProperty("--txtY", "26px");
    el.style.setProperty("--txtO", "0");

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
      className="
        relative z-20 bg-transparent font-mont
        -mt-6 sm:-mt-24   /* ✅ bring section up a bit */
        overflow-visible
      "
      style={{ transform: "translateZ(0)" }}
    >
      {/* haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-12 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[160px]" />
        <div className="absolute right-[-240px] top-[-140px] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[190px]" />
      </div>

      {/* ✅ Reduced TOP padding so the whole section shifts UP */}
      <Container className="relative pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="relative">
          {/* LEFT IMAGE */}
          <div
            className="
              relative
              -ml-[5vw]
              w-[calc(100%+5vw)]
              lg:w-[72%]
              overflow-hidden
              rounded-3xl
              border border-slate-200/80
              bg-white
              shadow-[0_28px_90px_rgba(0,0,0,0.10)]
            "
            style={{
              transform: "translateY(calc(var(--imgY) - 10px)) scale(var(--imgS))",
              opacity: "var(--imgO)",
              transition:
                "transform 220ms cubic-bezier(.2,.8,.2,1), opacity 220ms ease-out",
              willChange: "transform, opacity",
            }}
          >
            <img
              src={deskImg}
              alt="How we work"
              className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
              loading="lazy"
              decoding="async"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
          </div>

          {/* TEXT CARD */}
          <div
            className="
              relative
              mt-[-60px]
              lg:absolute
              lg:right-0
              lg:top-12
              lg:w-[56%]
              z-20
              rounded-3xl
              border border-white/15
              p-8
              shadow-[0_30px_90px_rgba(0,0,0,0.22)]
              sm:p-10
            "
            style={{
              background:
                "linear-gradient(135deg, rgba(42, 26, 46, 0.96) 0%, rgba(71, 32, 93, 0.96) 45%, rgba(46, 33, 108, 0.9) 100%)",
              transform: "translateY(var(--txtY))",
              opacity: "var(--txtO)",
              transition:
                "transform 240ms cubic-bezier(.2,.8,.2,1), opacity 240ms ease-out",
              willChange: "transform, opacity",
            }}
          >
            <div className="text-xs font-semibold tracking-[0.22em] text-white/80">
              HOW WE WORK
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              We design growth on an 18-month strategic horizon, while working in
              6-month partnerships that are reviewed and earned.
            </h2>

            <p className="mt-6 text-base leading-8 text-white/85 sm:text-lg">
              This gives our clients early confidence, clear checkpoints, lower
              risk, and higher accountability.
            </p>

            <div className="mt-6 text-sm font-semibold text-white/85">
              Clear checkpoints. Measurable momentum.
            </div>
          </div>

          {/* Spacer so next section doesn’t collide */}
          <div className="hidden lg:block h-[110px]" />
        </div>
      </Container>

      {/* defaults */}
      <style>{`
        section {
          --imgY: 70px;
          --imgO: 0;
          --imgS: 0.96;
          --txtY: 26px;
          --txtO: 0;
        }
      `}</style>
    </section>
  );
}
