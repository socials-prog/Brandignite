// src/components/Footer.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Container from "./Container";
import logo from "../assets/img/logo.png";

export default function Footer() {
  const [openSection, setOpenSection] = useState("");

  const baseLink =
    "group relative inline-flex w-fit items-center text-white/85 transition duration-300 hover:text-white";

  const underline =
    "absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full";

  const navigationLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const healthcareLinks = [
    {
      label: "Individual Doctor Brand",
      to: "/industries/healthcare/individual-doctor-brand",
    },
    {
      label: "Clinics / Private Practices",
      to: "/industries/healthcare/clinic",
    },
    {
      label: "Super-Specialty Hospitals",
      to: "/industries/healthcare/Superspeciality",
    },
    {
      label: "Multi-Specialty Hospitals",
      to: "/industries/healthcare/Multispeciality",
    },
  ];

  const toggleSection = (section) => {
    setOpenSection((current) => (current === section ? "" : section));
  };

  const MobileAccordionHeader = ({ id, title }) => {
    const isOpen = openSection === id;

    return (
      <button
        type="button"
        onClick={() => toggleSection(id)}
        className="flex min-h-12 w-full items-center justify-between border-b border-white/10 px-1 text-left sm:hidden"
        aria-expanded={isOpen}
        aria-controls={`footer-${id}`}
      >
        <span className="text-[11px] font-bold tracking-[0.2em] text-white">
          {title}
        </span>

        <span
          className={`grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition duration-300 ${
            isOpen ? "rotate-180 border-white/20 bg-white/[0.08]" : ""
          }`}
        >
          <svg
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5 text-white/75"
            aria-hidden="true"
          >
            <path
              d="M5 7.5 10 12.5 15 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
    );
  };

  const AccordionPanel = ({ id, children }) => {
    const isOpen = openSection === id;

    return (
      <div
        id={`footer-${id}`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out
          ${
            isOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }
          sm:block sm:opacity-100
        `}
      >
        <div className="overflow-hidden sm:overflow-visible">{children}</div>
      </div>
    );
  };

  return (
    <footer
      className="relative overflow-hidden bg-[#160c2d] text-white"
      style={{
        background:
          "linear-gradient(115deg, #0b0714 0%, #24134d 48%, #73003d 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(0,129,130,0.12), transparent 28%), radial-gradient(circle at 88% 20%, rgba(147,35,112,0.16), transparent 30%)",
        }}
      />

      <Container className="relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* BRAND */}
          <div className="text-center md:col-span-5 md:text-left">
            <NavLink
              to="/"
              className="inline-flex items-center"
              aria-label="Brand-Ignite home"
            >
              <img
                src={logo}
                alt="Brand-Ignite"
                className="mx-auto h-16 w-auto object-contain md:mx-0 sm:h-20"
              />
            </NavLink>

            <p className="mx-auto mt-3 max-w-[330px] text-[13px] leading-5.5 text-white/80 md:mx-0 sm:mt-4 sm:max-w-md sm:text-sm sm:leading-7">
              Strategy-led branding for lasting impact across healthcare
              institutions, specialists, and growing practices.
            </p>

            <div className="mx-auto mt-4 max-w-[330px] rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 md:mx-0 sm:max-w-md sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
              <div className="text-[13px] font-semibold text-white sm:text-sm">
                Brand-Ignite
              </div>

              <div className="mt-1.5 flex items-center justify-center gap-2 text-[12px] leading-5 text-white/70 md:justify-start sm:block sm:text-sm sm:leading-7">
                <span>Jayanagar, Bengaluru</span>
                <span className="h-1 w-1 rounded-full bg-white/35 sm:hidden" />
                <span>Karnataka, India</span>
              </div>
            </div>
          </div>

          {/* LINKS */}
          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/10 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent lg:gap-10">
              {/* NAVIGATION */}
              <section>
                <MobileAccordionHeader id="navigation" title="NAVIGATION" />

                <h3 className="hidden text-xs font-semibold tracking-[0.22em] text-white sm:block">
                  NAVIGATION
                </h3>

                <AccordionPanel id="navigation">
                  <ul className="grid grid-cols-3 gap-2 px-3 py-3 text-center text-[13px] sm:mt-6 sm:block sm:space-y-4 sm:px-0 sm:py-0 sm:text-left sm:text-sm">
                    {navigationLinks.map((item) => (
                      <li key={item.label}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `${baseLink} justify-center rounded-lg px-2 py-2 sm:justify-start sm:rounded-none sm:px-0 sm:py-0 ${
                              isActive
                                ? "bg-white/[0.07] text-white sm:bg-transparent"
                                : ""
                            }`
                          }
                        >
                          {item.label}
                          <span className={underline} />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </AccordionPanel>
              </section>

              {/* CONNECT */}
              <section>
                <MobileAccordionHeader id="connect" title="CONNECT" />

                <h3 className="hidden text-xs font-semibold tracking-[0.22em] text-white sm:block">
                  CONNECT
                </h3>

                <AccordionPanel id="connect">
                  <div className="px-4 py-3 text-left text-[13px] leading-5 text-white/75 sm:mt-6 sm:px-0 sm:py-0 sm:text-sm sm:leading-6">
                    <p className="max-w-[240px] text-[13px] leading-5 text-white/75 sm:text-sm sm:leading-6">
                      Strategic brand consulting for growing businesses.
                    </p>

                    <NavLink
                      to="/contact"
                      className={`${baseLink} mt-3 font-semibold text-white sm:mt-4`}
                    >
                      Book a Call
                      <span className="ml-1.5" aria-hidden="true">
                        ↗
                      </span>
                      <span className={underline} />
                    </NavLink>
                  </div>
                </AccordionPanel>
              </section>

              {/* SOLUTIONS */}
              <section>
                <MobileAccordionHeader id="solutions" title="SOLUTIONS" />

                <h3 className="hidden text-xs font-semibold tracking-[0.22em] text-white sm:block">
                  SOLUTIONS
                </h3>

                <AccordionPanel id="solutions">
                  <div className="px-4 pt-3 text-left text-[10px] font-semibold tracking-[0.16em] text-white/55 sm:mt-6 sm:px-0 sm:pt-0 sm:text-xs sm:tracking-[0.18em]">
                    HEALTHCARE
                  </div>

                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2 px-4 pb-4 pt-3 text-left text-[12px] sm:mt-4 sm:block sm:space-y-3 sm:px-0 sm:py-0 sm:text-sm">
                    {healthcareLinks.map((item) => (
                      <li key={item.label}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `${baseLink} leading-5 sm:leading-6 ${
                              isActive ? "text-white" : ""
                            }`
                          }
                        >
                          {item.label}
                          <span className={underline} />
                        </NavLink>
                      </li>
                    ))}

                    <li>
                      <NavLink
                        to="/industries/fmcg"
                        className={({ isActive }) =>
                          `${baseLink} leading-5 sm:leading-6 ${
                            isActive ? "text-white" : ""
                          }`
                        }
                      >
                        FMCG
                        <span className={underline} />
                      </NavLink>
                    </li>
                  </ul>
                </AccordionPanel>
              </section>
            </div>
          </div>
        </div>

        <div className="my-5 h-px w-full bg-white/10 sm:my-9 lg:my-10" />

        <div className="flex flex-col items-center gap-2.5 text-center text-[10.5px] leading-5 text-white/60 sm:flex-row sm:justify-between sm:text-left sm:text-xs">
          <div>© {new Date().getFullYear()} Brand-Ignite. All rights reserved.</div>

          <div className="flex items-center justify-center gap-5">
            <NavLink to="#" className="transition hover:text-white">
              Privacy Policy
            </NavLink>

            <NavLink to="#" className="transition hover:text-white">
              Terms of Use
            </NavLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
