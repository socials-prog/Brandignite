import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  duration = 700,
  once = true,
  offset = 0.86, // reveal when top is within 86% of viewport height
}) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const check = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const inView = rect.top < vh * offset && rect.bottom > 0;
      if (inView) setShow(true);
      else if (!once) setShow(false);
      return inView;
    };

    if (prefersReduced) {
      setShow(true);
      return;
    }

    // ✅ Always run an immediate check (fixes “stuck hidden”)
    check();

    // ✅ IntersectionObserver (if available)
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShow(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShow(false);
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    }

    // ✅ Fallback: scroll + RAF (works even if IO fails)
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const inView = check();
        if (once && inView) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (io) io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [once, offset]);

  return (
    <Tag
      ref={ref}
      className={["reveal", show ? "reveal--in" : "", className].join(" ")}
      style={{ ["--d"]: `${delay}ms`, ["--dur"]: `${duration}ms` }}
    >
      {children}
    </Tag>
  );
}
