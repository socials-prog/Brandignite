import { lazy, Suspense, useEffect, useState } from "react";

// Keep the 3D component and its dependencies outside
// the initial JavaScript bundle.
const TinyPlanetScene = lazy(() => import("./TinyPlanetScene"));

export default function TinyPlanetFloat() {
  const [canLoadPlanet, setCanLoadPlanet] = useState(false);
  const [show, setShow] = useState(true);

  // Load the 3D scene only after a deliberate interaction.
  // It remains disabled on mobile and for reduced-motion users.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isMobile || prefersReducedMotion) return;

    const loadPlanet = () => {
      setCanLoadPlanet(true);
      removeInteractionListeners();
    };

    const removeInteractionListeners = () => {
      window.removeEventListener("pointerdown", loadPlanet);
      window.removeEventListener("keydown", loadPlanet);
    };

    // Do not use pointermove here. Lighthouse or normal mouse
    // movement could otherwise trigger the heavy 3D download.
    window.addEventListener("pointerdown", loadPlanet, {
      once: true,
      passive: true,
    });

    window.addEventListener("keydown", loadPlanet, {
      once: true,
    });

    return removeInteractionListeners;
  }, []);

  // Hide the planet when the visitor scrolls beyond the hero.
  useEffect(() => {
    if (!canLoadPlanet || typeof window === "undefined") return;

    let animationFrameId = 0;
    let previousShowState = window.scrollY < 260;

    setShow(previousShowState);

    const handleScroll = () => {
      if (animationFrameId) return;

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = 0;

        const nextShowState = window.scrollY < 260;

        if (nextShowState !== previousShowState) {
          previousShowState = nextShowState;
          setShow(nextShowState);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [canLoadPlanet]);

  if (!canLoadPlanet) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`
        pointer-events-none
        absolute -left-6 top-[58%] z-[30]
        hidden md:block
        transition-[opacity,transform]
        duration-300 ease-out
        ${
          show
            ? "translate-x-0 -translate-y-1/2 opacity-100"
            : "-translate-x-3 -translate-y-1/2 opacity-0"
        }
      `}
    >
      <div className="h-[320px] w-[260px] overflow-visible sm:h-[360px] sm:w-[300px]">
        <Suspense fallback={null}>
          <TinyPlanetScene />
        </Suspense>
      </div>
    </div>
  );
}