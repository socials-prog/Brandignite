import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import Container from "./Container";
//import logo from "../assets/img/logoss.png";
import logo from "../assets/img/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    [
      "text-sm font-medium transition",
      scrolled
        ? isActive
          ? "text-slate-900"
          : "text-slate-600 hover:text-slate-900"
        : isActive
        ? "text-white"
        : "text-white/80 hover:text-white",
    ].join(" ");

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-mont">
      <div
        className={[
          "transition-all duration-300",
          scrolled
            ? "bg-white/85 backdrop-blur border-b border-slate-200/70"
            : "bg-transparent",
        ].join(" ")}
      >
        <Container className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3">
<img
  src={logo}
  alt="Brand-Ignite"
className="h-16 w-auto sm:h-[72px]"
/>

<div className="leading-tight">
  {/* BRAND-IGNITE (exact style split) */}
  <div className="text-sm sm:text-base font-extrabold tracking-wide">
  <span className="text-[#004e92]">BRAND-</span>
    <span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage: "linear-gradient(90deg, #661a48ff 0%, #932370ac 60%, #5d2219ff 100%)",
      }}
    >
      IGNITE
    </span>
  </div>

  {/* BRANDING & GROWTH PARTNERS (navy, uppercase) */}
 <div className="text-[11px] sm:text-xs font-medium text-[#004e92]">
  Branding &amp; Growth Partners
</div>

</div>


          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>
            <NavLink to="/solutions" className={linkClass}>
              Solutions
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          <NavLink
            to="/contact"
            className={[
              "rounded-xl px-4 py-2 text-sm font-bold transition",
              scrolled
                ? "bg-brand-navy text-white hover:opacity-90"
                : "bg-white/10 text-white border border-white/20 hover:bg-white/15",
            ].join(" ")}
          >
            Book a Call
          </NavLink>
        </Container>
      </div>
    </header>
  );
}
