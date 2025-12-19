import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import logo from "../assets/img/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // dropdown state
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  // mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const solutionsWrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside / on Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (!solutionsWrapRef.current) return;
      if (!solutionsWrapRef.current.contains(e.target)) setSolutionsOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setSolutionsOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const closeAll = () => {
    setSolutionsOpen(false);
    setMobileOpen(false);
    setMobileSolutionsOpen(false);
  };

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

  const ddPanelClass = [
    "absolute left-0 top-full mt-3 w-64 rounded-2xl border shadow-lg overflow-hidden",
    scrolled ? "bg-white border-slate-200" : "bg-white/95 border-white/20 backdrop-blur",
    "transition-all duration-200",
    solutionsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1 pointer-events-none",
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
          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-3" onClick={closeAll}>
            <img src={logo} alt="Brand-Ignite" className="h-16 w-auto sm:h-[72px]" />

            <div className="leading-tight">
              <div className="text-sm sm:text-base font-extrabold tracking-wide">
                <span className="text-[#004e92]">BRAND-</span>
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #661a48ff 0%, #932370ac 60%, #5d2219ff 100%)",
                  }}
                >
                  IGNITE
                </span>
              </div>

              <div className="text-[11px] sm:text-xs font-medium text-[#004e92]">
                Branding &amp; Growth Partners
              </div>
            </div>
          </NavLink>

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>

            {/* ✅ SOLUTIONS (NO NAVIGATION ON CLICK) */}
            <div className="relative" ref={solutionsWrapRef}>
              <button
                type="button"
                onClick={() => setSolutionsOpen((v) => !v)}
                className={[
                  "text-sm font-medium transition inline-flex items-center gap-1",
                  scrolled ? "text-slate-600 hover:text-slate-900" : "text-white/80 hover:text-white",
                ].join(" ")}
                aria-haspopup="menu"
                aria-expanded={solutionsOpen}
              >
                Solutions
                <svg
                  className={[
                    "h-4 w-4 transition-transform duration-200",
                    solutionsOpen ? "rotate-180" : "",
                    scrolled ? "text-slate-600" : "text-white/80",
                  ].join(" ")}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Dropdown panel */}
              <div className={ddPanelClass} role="menu">
                <div className="p-3">
                  <div className="px-3 pb-2 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    Industry Verticals
                  </div>

                  <NavLink
                    to="/industries/healthcare"
                    className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    onClick={closeAll}
                    role="menuitem"
                  >
                    Healthcare
                  </NavLink>

                  <NavLink
                    to="/industries/it"
                    className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    onClick={closeAll}
                    role="menuitem"
                  >
                    IT
                  </NavLink>

                  <NavLink
                    to="/industries/manufacturing"
                    className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    onClick={closeAll}
                    role="menuitem"
                  >
                    Manufacturing
                  </NavLink>
                </div>
              </div>
            </div>

            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          {/* RIGHT CTA + MOBILE TOGGLE */}
          <div className="flex items-center gap-3">
            <NavLink
              to="/contact"
              className={[
                "rounded-xl px-4 py-2 text-sm font-bold transition",
                scrolled
                  ? "bg-brand-navy text-white hover:opacity-90"
                  : "bg-white/10 text-white border border-white/20 hover:bg-white/15",
              ].join(" ")}
              onClick={closeAll}
            >
              Book a Call
            </NavLink>

            {/* Mobile hamburger */}
            <button
              type="button"
              className={[
                "md:hidden rounded-xl p-2 transition",
                scrolled ? "hover:bg-slate-100" : "hover:bg-white/10",
              ].join(" ")}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg
                className={scrolled ? "text-slate-900" : "text-white"}
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </Container>

        {/* MOBILE MENU */}
        <div
          className={[
            "md:hidden overflow-hidden transition-all duration-300",
            mobileOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
            scrolled ? "bg-white/95 backdrop-blur border-t border-slate-200/70" : "bg-white/95 backdrop-blur",
          ].join(" ")}
        >
          <Container className="py-3">
            <div className="flex flex-col gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl ${
                    isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                  }`
                }
                onClick={closeAll}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl ${
                    isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                  }`
                }
                onClick={closeAll}
              >
                About Us
              </NavLink>

              {/* Mobile Solutions accordion */}
              <button
                type="button"
                className="px-3 py-2 rounded-xl text-left text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                onClick={() => setMobileSolutionsOpen((v) => !v)}
              >
                <span className="text-sm font-medium">Solutions</span>
                <svg
                  className={[
                    "h-4 w-4 transition-transform text-slate-500",
                    mobileSolutionsOpen ? "rotate-180" : "",
                  ].join(" ")}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <div className={mobileSolutionsOpen ? "block" : "hidden"}>
                <div className="ml-3 px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  Industry Verticals
                </div>

                <NavLink
                  to="/industries/healthcare"
                  className={({ isActive }) =>
                    `ml-3 px-3 py-2 rounded-xl block ${
                      isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                  onClick={closeAll}
                >
                  Healthcare
                </NavLink>

                <NavLink
                  to="/industries/it"
                  className={({ isActive }) =>
                    `ml-3 px-3 py-2 rounded-xl block ${
                      isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                  onClick={closeAll}
                >
                  IT
                </NavLink>

                <NavLink
                  to="/industries/manufacturing"
                  className={({ isActive }) =>
                    `ml-3 px-3 py-2 rounded-xl block ${
                      isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                  onClick={closeAll}
                >
                  Manufacturing
                </NavLink>
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl ${
                    isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                  }`
                }
                onClick={closeAll}
              >
                Contact
              </NavLink>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
