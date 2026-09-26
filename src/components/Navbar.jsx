// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import logo from "../assets/img/logo.png";

/* Brand-Ignite gradient */
const BRAND_GRADIENT =
  "linear-gradient(90deg, rgba(0,78,146,0.35), rgba(147,35,112,0.24), rgba(93,34,25,0.18))";

export default function Navbar() {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [healthcareOpen, setHealthcareOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileHealthcareOpen, setMobileHealthcareOpen] = useState(false);

  const solutionsWrapRef = useRef(null);
  const closeTimerRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openSolutionsMenu = () => {
    clearCloseTimer();
    setSolutionsOpen(true);
  };

  const scheduleCloseSolutionsMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setSolutionsOpen(false);
      setHealthcareOpen(false);
    }, 220);
  };

  useEffect(() => {
    const onDocClick = (e) => {
      if (!solutionsWrapRef.current) return;
      if (!solutionsWrapRef.current.contains(e.target)) {
        clearCloseTimer();
        setSolutionsOpen(false);
        setHealthcareOpen(false);
      }
    };

    const onEsc = (e) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setSolutionsOpen(false);
        setHealthcareOpen(false);
        setMobileOpen(false);
        setMobileSolutionsOpen(false);
        setMobileHealthcareOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);

    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const closeAll = () => {
    clearCloseTimer();
    setSolutionsOpen(false);
    setHealthcareOpen(false);
    setMobileOpen(false);
    setMobileSolutionsOpen(false);
    setMobileHealthcareOpen(false);
  };

  const linkClass = ({ isActive }) =>
    [
      "relative text-sm font-medium transition duration-300",
      isActive
        ? "text-slate-900"
        : "text-slate-700 hover:text-slate-900",
    ].join(" ");

  const mobileLinkClass = ({ isActive }) =>
    [
      "block rounded-xl px-4 py-3 text-center text-sm font-semibold transition duration-300",
      isActive
        ? "bg-[#5e35b1]/10 text-[#5e35b1]"
        : "text-slate-900 hover:bg-slate-100 hover:text-slate-900",
    ].join(" ");

  const desktopMenuPanel =
    "absolute left-0 top-full mt-2 w-80 overflow-visible rounded-[24px] border border-white/60 bg-white/90 shadow-[0_22px_60px_rgba(15,23,42,0.14)] backdrop-blur-2xl";

  const glossyBorder =
    "border border-white/60 bg-white/80 backdrop-blur-xl shadow-[0_10px_35px_rgba(2,6,23,0.08)]";

  const submenuItemClass =
    "group relative block overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm text-slate-700 transition-all duration-300 hover:-translate-y-[1px] hover:border-[#5e35b1]/30 hover:bg-white hover:text-[#5e35b1] hover:shadow-[0_12px_28px_rgba(94,53,177,0.14)]";

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-mont">
      <div
        className="absolute left-0 right-0 top-0 h-[2px]"
        style={{
          background: "linear-gradient(90deg, #004e92, #932370, #5d2219)",
        }}
      />

      <div
        className="border-b border-white/40 backdrop-blur-xl"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(247,248,252,0.93) 100%), " +
            BRAND_GRADIENT,
        }}
      >
        <Container className="flex h-16 items-center justify-between">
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

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            
            <NavLink to="/new-home" className={linkClass}>
  New Home
</NavLink>

            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>

            <div
              className="relative"
              ref={solutionsWrapRef}
              onMouseEnter={openSolutionsMenu}
              onMouseLeave={scheduleCloseSolutionsMenu}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setSolutionsOpen((prev) => {
                    const next = !prev;
                    if (!next) setHealthcareOpen(false);
                    return next;
                  });
                }}
                className="inline-flex h-16 items-center gap-1 text-sm font-medium text-slate-700 transition duration-300 hover:text-slate-900"
              >
                Solutions
                <svg
                  className={`h-4 w-4 transition-transform duration-300 ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5.23 7.21L10 11.94l4.77-4.73" />
                </svg>
              </button>

              {solutionsOpen && (
                <>
                  <div className="absolute left-0 top-full h-8 w-[22rem]" />

                  <div
                    className={desktopMenuPanel}
                    onMouseEnter={openSolutionsMenu}
                    onMouseLeave={scheduleCloseSolutionsMenu}
                  >
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                    <div className="relative p-3">
                      <div className="pointer-events-none absolute inset-x-6 top-0 h-16 rounded-full bg-gradient-to-r from-[#004e92]/8 via-white/60 to-[#932370]/8 blur-2xl" />

                      <div className="relative z-10">
                        <button
                          type="button"
                          onClick={() => setHealthcareOpen((v) => !v)}
                          className={`relative flex w-full items-center justify-between overflow-hidden rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-[#5e35b1]/25 hover:text-[#5e35b1] hover:shadow-[0_12px_30px_rgba(94,53,177,0.12)] ${glossyBorder}`}
                        >
                          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
                          <span className="absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-[#5e35b1]/[0.05]" />
                          <span className="relative">Healthcare</span>

                          <svg
                            className={`relative h-4 w-4 text-slate-500 transition-transform duration-300 ${
                              healthcareOpen ? "rotate-180 text-[#5e35b1]" : ""
                            }`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M5.23 7.21L10 11.94l4.77-4.73" />
                          </svg>
                        </button>

                        {healthcareOpen && (
                          <div
                            className="relative mt-3 ml-4 overflow-hidden rounded-[22px] border border-white/60 bg-white/80 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.10)] backdrop-blur-2xl"
                            onMouseEnter={openSolutionsMenu}
                            onMouseLeave={scheduleCloseSolutionsMenu}
                          >
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
                            <div className="absolute left-6 right-6 top-0 h-12 rounded-full bg-gradient-to-r from-[#004e92]/8 via-white/50 to-[#5e35b1]/8 blur-xl" />

                            <div className="relative space-y-2">
                              <NavLink
                                to="/industries/healthcare/individual-doctor-brand"
                                onClick={closeAll}
                                className={submenuItemClass}
                              >
                                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                                <span className="relative">Individual Doctor Brand</span>
                              </NavLink>

                              <NavLink
                                to="/industries/healthcare/clinic"
                                onClick={closeAll}
                                className={submenuItemClass}
                              >
                                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                                <span className="relative">Clinics / Private Practices</span>
                              </NavLink>

                              <NavLink
                                to="/industries/healthcare/Superspeciality"
                                onClick={closeAll}
                                className={submenuItemClass}
                              >
                                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                                <span className="relative">Super-Specialty Hospitals</span>
                              </NavLink>

                              <NavLink
                                to="/industries/healthcare/Multispeciality"
                                onClick={closeAll}
                                className={submenuItemClass}
                              >
                                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                                <span className="relative">Multi-Specialty Hospitals</span>
                              </NavLink>
                            </div>
                          </div>
                        )}

                        <NavLink
                          to="/industries/fmcg"
                          onClick={closeAll}
                          className={`mt-3 ${submenuItemClass}`}
                        >
                          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                          <span className="relative">FMCG</span>
                        </NavLink>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <NavLink
              to="/contact"
              className="hidden sm:inline-flex relative overflow-hidden rounded-xl bg-[#5e35b1] px-4 py-2 text-sm font-bold text-white shadow-[0_10px_25px_rgba(94,53,177,0.28)] transition hover:-translate-y-[1px] hover:opacity-95"
              onClick={closeAll}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
              <span className="relative">Book a Call</span>
            </NavLink>

            <button
              className="rounded-xl border border-slate-300 bg-white/95 p-2 text-slate-900 shadow-sm transition hover:bg-white md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              type="button"
              aria-label="Toggle mobile menu"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                className="text-slate-900"
              >
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </Container>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.10)] md:hidden">
            <Container className="py-4">
              <div className="space-y-1">
                <NavLink to="/" onClick={closeAll} className={mobileLinkClass}>
                  Home
                </NavLink>

                <NavLink to="/about" onClick={closeAll} className={mobileLinkClass}>
                  About Us
                </NavLink>

                <button
                  onClick={() => setMobileSolutionsOpen((v) => !v)}
                  className="relative flex w-full items-center justify-center rounded-xl px-12 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  type="button"
                >
                  <span>Solutions</span>
                  <svg
                    className={`absolute right-4 h-4 w-4 text-slate-700 transition-transform ${
                      mobileSolutionsOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M5.23 7.21L10 11.94l4.77-4.73" />
                  </svg>
                </button>

                {mobileSolutionsOpen && (
                  <div className="ml-2 mt-2 overflow-hidden rounded-[20px] border border-slate-200 bg-slate-50 p-3 shadow-sm">
                    <button
                      onClick={() => setMobileHealthcareOpen((v) => !v)}
                      className="relative flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-12 py-3 text-center text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                      type="button"
                    >
                      <span>Healthcare</span>
                      <svg
                        className={`absolute right-4 h-4 w-4 text-slate-700 transition-transform ${
                          mobileHealthcareOpen ? "rotate-180 text-[#5e35b1]" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M5.23 7.21L10 11.94l4.77-4.73" />
                      </svg>
                    </button>

                    {mobileHealthcareOpen && (
                      <div className="mt-3 ml-2 space-y-2">
                        <NavLink
                          to="/industries/healthcare/individual-doctor-brand"
                          onClick={closeAll}
                          className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
                        >
                          Individual Doctor Brand
                        </NavLink>

                        <NavLink
                          to="/industries/healthcare/clinic"
                          onClick={closeAll}
                          className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
                        >
                          Clinics / Private Practices
                        </NavLink>

                        <NavLink
                          to="/industries/healthcare/Superspeciality"
                          onClick={closeAll}
                          className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
                        >
                          Super-Specialty Hospitals
                        </NavLink>

                        <NavLink
                          to="/industries/healthcare/Multispeciality"
                          onClick={closeAll}
                          className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
                        >
                          Multi-Specialty Hospitals
                        </NavLink>
                      </div>
                    )}

                    <NavLink
                      to="/industries/fmcg"
                      onClick={closeAll}
                      className="mt-3 block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                    >
                      FMCG
                    </NavLink>
                  </div>
                )}

                <NavLink to="/contact" onClick={closeAll} className={mobileLinkClass}>
                  Contact
                </NavLink>

                <NavLink
                  to="/contact"
                  onClick={closeAll}
                  className="mt-2 block rounded-xl bg-[#5e35b1] px-4 py-3 text-center text-sm font-bold text-white shadow-[0_10px_25px_rgba(94,53,177,0.20)]"
                >
                  Book a Call
                </NavLink>
              </div>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}