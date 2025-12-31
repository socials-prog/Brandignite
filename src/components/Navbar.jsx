// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import logo from "../assets/img/logo.png";

/* Brand-Ignite gradient */
const BRAND_GRADIENT =
  "linear-gradient(90deg, rgba(0,78,146,0.35), rgba(147,35,112,0.28), rgba(93,34,25,0.22))";

export default function Navbar() {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const solutionsWrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!solutionsWrapRef.current) return;
      if (!solutionsWrapRef.current.contains(e.target)) setSolutionsOpen(false);
    };
    const onEsc = (e) => e.key === "Escape" && setSolutionsOpen(false);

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
      isActive
        ? "text-slate-900"
        : "text-slate-600 hover:text-slate-900",
    ].join(" ");

  const ddPanelClass =
    "absolute left-0 top-full mt-3 w-64 rounded-2xl border border-slate-200 bg-white shadow-lg";

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-mont">
      {/* Top brand accent */}
      <div
        className="absolute left-0 right-0 top-0 h-[2px]"
        style={{
          background: "linear-gradient(90deg, #004e92, #932370, #5d2219)",
        }}
      />

      {/* SOLID NAVBAR */}
      <div
        className="border-b border-slate-200"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #f7f8fc 100%), " +
            BRAND_GRADIENT,
        }}
      >
        <Container className="flex h-16 items-center justify-between">
          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-3" onClick={closeAll}>
            <img src={logo} alt="Brand-Ignite" className="h-14 w-auto" />

            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-wide">
                <span className="text-[#004e92]">BRAND-</span>
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg,#661a48 0%,#932370 60%,#5d2219 100%)",
                  }}
                >
                  IGNITE
                </span>
              </div>
              <div className="text-[11px] font-medium text-[#004e92]">
                Branding &amp; Growth Partners
              </div>
            </div>
          </NavLink>

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About Us</NavLink>

            {/* SOLUTIONS */}
            <div className="relative" ref={solutionsWrapRef}>
              <button
                type="button"
                onClick={() => setSolutionsOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Solutions
                <svg
                  className={`h-4 w-4 transition-transform ${solutionsOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5.23 7.21L10 11.94l4.77-4.73" />
                </svg>
              </button>

              {solutionsOpen && (
                <div className={ddPanelClass}>
                  <div className="p-3">
                    {["healthcare", "it", "manufacturing"].map((i) => (
                      <NavLink
                        key={i}
                        to={`/industries/${i}`}
                        onClick={closeAll}
                        className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        {i.charAt(0).toUpperCase() + i.slice(1)}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>

          {/* CTA + MOBILE */}
          <div className="flex items-center gap-3">
            <NavLink
              to="/contact"
              className="rounded-xl bg-[#5e35b1] px-4 py-2 text-sm font-bold text-white hover:opacity-90"
              onClick={closeAll}
            >
              Book a Call
            </NavLink>

            <button
              className="md:hidden rounded-xl p-2 hover:bg-slate-100"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </Container>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white">
            <Container className="py-3">
              <NavLink to="/" onClick={closeAll} className="block px-3 py-2">Home</NavLink>
              <NavLink to="/about" onClick={closeAll} className="block px-3 py-2">About Us</NavLink>

              <button
                onClick={() => setMobileSolutionsOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3 py-2"
              >
                Solutions
              </button>

              {mobileSolutionsOpen && (
                <div className="ml-3">
                  {["healthcare", "it", "manufacturing"].map((i) => (
                    <NavLink
                      key={i}
                      to={`/industries/${i}`}
                      onClick={closeAll}
                      className="block px-3 py-2"
                    >
                      {i}
                    </NavLink>
                  ))}
                </div>
              )}

              <NavLink to="/contact" onClick={closeAll} className="block px-3 py-2">
                Contact
              </NavLink>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
