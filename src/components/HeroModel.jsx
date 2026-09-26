import { lazy, Suspense, useEffect, useState } from "react";

const ThreeHeroScene = lazy(() => import("./ThreeHeroScene"));

export default function HeroModel() {
  const [show, setShow] = useState(true);
  const [canLoadModel, setCanLoadModel] = useState(false);

  useEffect(() => {
    const checkDeviceAndLoad = () => {
      const isSmallMobile = window.innerWidth < 768;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isSmallMobile && !reduceMotion) {
        window.setTimeout(() => {
          setCanLoadModel(true);
        }, 2200);
      }
    };

    if (document.readyState === "complete") {
      checkDeviceAndLoad();
    } else {
      window.addEventListener("load", checkDeviceAndLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", checkDeviceAndLoad);
    };
  }, []);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;

      raf = requestAnimationFrame(() => {
        raf = 0;
        setShow(window.scrollY < 220);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!canLoadModel) return null;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[90px] z-[9999] flex justify-center"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0px)" : "translateY(12px)",
        transition: "opacity 260ms ease, transform 260ms ease",
        willChange: "opacity, transform",
      }}
    >
      <div className="h-[320px] w-[560px] sm:h-[360px] sm:w-[680px]">
        <Suspense fallback={null}>
          <ThreeHeroScene />
        </Suspense>
      </div>
    </div>
  );
}