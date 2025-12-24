import { useEffect, useMemo, useState } from "react";
import rocketImg from "../assets/img/rocket.png"; // ✅ make sure this path is correct

export default function RocketCloudHero() {
  // When to launch (scroll position in px)
  const LAUNCH_AT = 420;

  // Rocket path (how far up it should fly)
  const ROCKET_TRAVEL = 900; // px

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrollY(window.scrollY || 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // 0 → 1 launch progress after passing LAUNCH_AT
  const launchProgress = useMemo(() => {
    const t = (scrollY - LAUNCH_AT) / 420; // how quickly it launches
    const clamped = Math.max(0, Math.min(1, t));
    // smoothstep easing
    return clamped * clamped * (3 - 2 * clamped);
  }, [scrollY]);

  const rocketY = (1 - launchProgress) * 0 + launchProgress * -ROCKET_TRAVEL;
  const rocketScale = 1 - launchProgress * 0.18;
  const rocketRotate = -8 + launchProgress * -10;
  const rocketOpacity = 1 - launchProgress * 0.05;

  return (
    <section className="relative overflow-hidden bg-[#f7f7fb]">
      {/* ===== Background sky gradient (optional) ===== */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_50%_30%,rgba(124,58,237,0.18),transparent_55%),linear-gradient(180deg,rgba(17,24,39,0.95)_0%,rgba(88,28,135,0.55)_35%,rgba(247,247,251,1)_100%)]" />

      {/* ===== Scrolling Clouds (2 layers for depth) ===== */}
      <div className="pointer-events-none absolute inset-0">
        {/* Far clouds */}
        <div className="cloudRow cloudRow--slow top-[22%] opacity-[0.28]">
          <CloudStrip />
          <CloudStrip />
        </div>

        {/* Near clouds */}
        <div className="cloudRow cloudRow--fast top-[34%] opacity-[0.42]">
          <CloudStrip />
          <CloudStrip />
        </div>
      </div>

      {/* ===== Content (your hero content) ===== */}
      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="text-xs font-semibold tracking-[0.35em] text-white/70">
          BRAND-IGNITE
        </div>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
          Build Brands People Trust.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
          Founder-led, reputation-safe growth — with clarity, consistency, and credibility.
        </p>

        <div className="mt-7 inline-flex items-center gap-3">
          <button className="rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
            Join waitlist
          </button>
          <button className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur">
            Explore
          </button>
        </div>

        {/* spacer to allow scroll test */}
        <div className="h-[65vh]" />
      </div>

      {/* ===== Rocket (fixed-ish within section) ===== */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[30] flex justify-center">
        <img
          src={rocketImg}
          alt="Rocket"
          className="w-[92px] sm:w-[110px] md:w-[130px]"
          style={{
            transform: `translate3d(0, ${rocketY}px, 0) scale(${rocketScale}) rotate(${rocketRotate}deg)`,
            opacity: rocketOpacity,
            willChange: "transform, opacity",
            transition: "transform 60ms linear, opacity 120ms linear",
            filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.35))",
          }}
          draggable={false}
        />
      </div>

      {/* ===== Tailwind + CSS keyframes (scoped) ===== */}
      <style>{`
        .cloudRow{
          position:absolute;
          left:0;
          width:200%;
          display:flex;
          gap:32px;
          will-change: transform;
        }
        .cloudRow--slow{
          animation: cloudsMove 46s linear infinite;
          filter: blur(0.2px);
        }
        .cloudRow--fast{
          animation: cloudsMove 26s linear infinite;
        }
        @keyframes cloudsMove{
          from{ transform: translate3d(-50%,0,0); }
          to{ transform: translate3d(0%,0,0); }
        }
        @media (prefers-reduced-motion: reduce){
          .cloudRow--slow, .cloudRow--fast{ animation:none; }
        }
      `}</style>
    </section>
  );
}

/** A single strip of repeated "cloud blobs" (no images needed) */
function CloudStrip() {
  return (
    <div className="flex w-[50%] items-center gap-6">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="rounded-full bg-white"
          style={{
            width: 80 + (i % 4) * 28,
            height: 26 + (i % 3) * 10,
            opacity: 0.75,
            boxShadow: "0 22px 60px rgba(255,255,255,0.12)",
          }}
        />
      ))}
    </div>
  );
}
