import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import floatImg from "../assets/img/ai.png";
import videoSrc from "../assets/img/7021941_Teamwork_Together_3840x2160.MOV";
import { Sparkles, Layers, ShieldCheck } from "lucide-react";

export default function SectionPhilosophy() {
  const wrapRef = useRef(null);

  const [t, setT] = useState({ s: 0.92, y: 22, r: -1.5, o: 0 });
  const [imgM, setImgM] = useState({ y: 18, o: 0, s: 0.98 });
  const [vidM, setVidM] = useState({ y: 22, o: 0 });

  useEffect(() => {
    let raf = 0;
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

    const tick = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const progress = clamp(1 - rect.top / (vh * 0.85), 0, 1);

      setT({
        s: 0.92 + progress * 0.1,
        y: 22 - progress * 22,
        r: -1.5 + progress * 1.5,
        o: progress,
      });

      const imgY = 18 - progress * 140;
      const imgFade =
        progress < 0.55 ? progress : clamp(1 - (progress - 0.55) / 0.45, 0, 1);

      setImgM({ y: imgY, s: 0.98 + progress * 0.05, o: imgFade });

      setVidM({
        y: 24 - progress * 40,
        o: progress > 0.18 ? clamp((progress - 0.18) / 0.35, 0, 1) : 0,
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
    <section className="relative z-30 -mt-16 overflow-visible bg-white font-mont text-slate-900">
      <Container className="relative py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* LEFT */}
          <div ref={wrapRef} className="lg:col-span-8">
            {/* premium eyebrow */}
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-slate-200" />
              <div className="text-xs font-semibold tracking-[0.22em] text-slate-500">
                OUR PHILOSOPHY
              </div>
            </div>

            {/* title */}
            <h2
              className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
              style={{
                opacity: t.o,
                transform: `translateY(${t.y}px) rotate(${t.r}deg) scale(${t.s})`,
                transformOrigin: "left top",
                transition: "transform 160ms ease-out, opacity 160ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <span className="bg-gradient-to-r from-brand-navy via-brand-violet to-brand-magenta bg-clip-text text-transparent">
                Visibility
              </span>{" "}
              without{" "}
              <span className="relative inline-block">
                trust
                <span className="absolute -bottom-2 left-0 h-[6px] w-full rounded-full bg-brand-magenta/20" />
              </span>{" "}
              is just noise.
            </h2>

            {/* ✅ SAME CONTENT — premium layout */}
            <div className="mt-8 max-w-3xl">
              {/* subtle left rule */}
              <div className="relative rounded-3xl border border-slate-200/70 bg-white p-6 sm:p-7">
                <div
                  className="pointer-events-none absolute left-0 top-0 h-full w-[4px] rounded-l-3xl"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,78,146,0.95), rgba(94,53,177,0.80), rgba(194,24,139,0.75))",
                  }}
                />
                <div className="pl-4 sm:pl-5">
                  <p className="text-base leading-8 text-slate-700 sm:text-lg">
                    When we started Brand-Ignite, we noticed a clear pattern.
                  </p>

                  {/* 2 highlight lines */}
                  <div className="mt-5 space-y-3">
                    <div className="rounded-2xl bg-slate-50 px-4 py-3 text-[15px] leading-7 text-slate-700 sm:text-base">
                      Many businesses were visible — but not trusted.
                    </div>
                    <div className="rounded-2xl bg-slate-50 px-4 py-3 text-[15px] leading-7 text-slate-700 sm:text-base">
                      Many were growing — but not sustainably.
                    </div>
                  </div>

                  {/* statement pair */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                   
                    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[15px] leading-7 text-slate-700 sm:text-base">
                      Growth without credibility doesn’t last.
                    </div>
                  </div>

                  {/* long paragraph */}
                  <p className="mt-6 text-base leading-8 text-slate-700 sm:text-lg">
                    At Brand-Ignite, we focus on building credibility first — through
                    clarity, consistency, and ethical growth — so visibility converts
                    into trust, loyalty, and long-term value.
                  </p>

                  {/* practice list */}
                  <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-5 py-4">
                    <p className="text-sm font-bold text-slate-900">
                      In practice, this means:
                    </p>

                    <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-700 sm:text-base">
                      {[
                        "We don’t sell quick wins",
                        "We don’t over-promise outcomes",
                        "We don’t compromise reputation for reach",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-navy" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* VIDEO */}
            <div
              className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-black shadow-[0_22px_70px_rgba(0,0,0,0.10)]"
              style={{
                opacity: vidM.o,
                transform: `translateY(${vidM.y}px)`,
                transition: "transform 200ms ease-out, opacity 220ms ease-out",
                willChange: "transform, opacity",
              }}
            >
              <video
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-[320px] w-full object-cover sm:h-[360px]"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative lg:col-span-4">
            {/* image overlaps above section */}
            <div className="pointer-events-none relative z-[60] lg:-mt-20">
              <img
                src={floatImg}
                alt=""
                className="w-full rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
                style={{
                  transform: `translateY(${imgM.y}px) scale(${imgM.s})`,
                  opacity: imgM.o,
                  transition: "transform 120ms ease-out, opacity 160ms ease-out",
                  willChange: "transform, opacity",
                }}
              />
            </div>

            {/* mini cards */}
            <div className="mt-6 space-y-4">
 {[
  {
    title: "Clarity",
    desc: "A message people instantly understand.",
    Icon: Sparkles,
    tone: "from-brand-navy/16 to-transparent",
    delay: 0,
  },
  {
    title: "Consistency",
    desc: "A system that compounds trust over time.",
    Icon: Layers,
    tone: "from-brand-violet/16 to-transparent",
    delay: 120,
  },
  {
    title: "Ethical growth",
    desc: "No hype. No shortcuts. No reputational risk.",
    Icon: ShieldCheck,
    tone: "from-brand-magenta/16 to-transparent",
    delay: 240,
  },
].map((x, i) => (


                <div
                  key={x.title}
                  className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  style={{
                    opacity: t.o,
                    transform: `translateY(${Math.max(0, 18 - i * 3 - t.o * 18)}px)`,
                    transition: `transform 620ms cubic-bezier(.2,.8,.2,1) ${x.delay}ms, opacity 520ms ease ${x.delay}ms`,
                    willChange: "transform, opacity",
                  }}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${x.tone}`}
                    style={{
                      opacity: 0.95,
                      transform: `translateX(${(-60 + t.o * 60)}px)`,
                      transition: "transform 900ms ease",
                    }}
                  />
                  <div className="relative flex items-start gap-3">
<div
  className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200"
  style={{
    background:
      "linear-gradient(135deg, rgba(0,78,146,0.14), rgba(194,24,139,0.12))",
  }}
>
  <x.Icon className="h-4.5 w-4.5 text-slate-900" strokeWidth={2} />
</div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{x.title}</div>
                      <div className="mt-1 text-sm leading-6 text-slate-600">{x.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
