import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import deskImg from "../assets/img/smiley-man-work-holding-laptop-posing.jpg";


export default function SectionHowWeWork() {
  const sectionRef = useRef(null);

  // image reveals first
  const [imgM, setImgM] = useState({ y: 70, o: 0, s: 0.96 });

  // content reveals after a delay (based on scroll progress)
  const [txtM, setTxtM] = useState({ y: 26, o: 0 });

  useEffect(() => {
    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const tick = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // section progress 0 → 1
      const progress = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      // IMAGE: come in early
      const imgP = clamp(progress / 0.55, 0, 1);
      setImgM({
        y: 70 - imgP * 90, // 70 → -20
        o: imgP,
        s: 0.96 + imgP * 0.06, // 0.96 → 1.02
      });

      // TEXT: start after image is mostly in
      const txtP = clamp((progress - 0.35) / 0.55, 0, 1);
      setTxtM({
        y: 26 - txtP * 26, // 26 → 0
        o: txtP,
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

  return (
    // ✅ continuity: transparent + slight overlap into previous section
    <section
      ref={sectionRef}
      className="relative z-20 -mt-16 overflow-visible bg-transparent font-mont"
    >
      {/* ✅ hides the seam between sections */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/70 to-transparent" />

      {/* soft brand haze (kept but lighter so it doesn't create “patches”) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-12 h-[520px] w-[520px] rounded-full bg-brand-violet/10 blur-[160px]" />
        <div className="absolute right-[-240px] top-[-140px] h-[520px] w-[520px] rounded-full bg-brand-magenta/10 blur-[190px]" />
      </div>

      <Container className="relative py-20 sm:py-24">
  {/* DESIGNER LAYOUT WRAP */}
  <div className="relative">

    {/* LEFT IMAGE — goes to the leftmost edge */}
    <div
      className="
        relative
        -ml-[5vw]                     /* pull to screen edge */
        w-[calc(100%+5vw)]
        lg:w-[72%]                    /* image occupies most width on desktop */
        overflow-hidden
        rounded-3xl
        border border-slate-200/80
        bg-white
        shadow-[0_28px_90px_rgba(0,0,0,0.10)]
      "
      style={{
  transform: `translateY(${imgM.y - 10}px) scale(${imgM.s})`,
        opacity: imgM.o,
        transition: "transform 220ms ease-out, opacity 220ms ease-out",
        willChange: "transform, opacity",
      }}
    >
      <img
        src={deskImg}
        alt="How we work"
        className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
      />

      {/* subtle vignette so overlay text pops */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
    </div>

    {/* TEXT CARD — floats ABOVE and to the right */}
    <div
      className="
        relative
        mt-[-60px]                    /* pulls card upward over image */
        lg:absolute
        lg:right-0
        lg:top-12
          /* center vertically over image */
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
          "linear-gradient(135deg, rgba(28, 110, 97, 0.96) 0%, rgba(17, 72, 63, 0.96) 45%, rgba(88,10,10,0.90) 100%)",
        transform: `translateY(${txtM.y}px)`,
        opacity: txtM.o,
        transition: "transform 240ms ease-out, opacity 240ms ease-out",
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

      {/* optional micro CTA line (designer feel) */}
      <div className="mt-6 text-sm font-semibold text-white/85">
        Clear checkpoints. Measurable momentum.
      </div>
    </div>

    {/* Spacer so next section doesn’t collide with overlay on desktop */}
    <div className="hidden lg:block h-[110px]" />
  </div>
</Container>

    </section>
  );
}
