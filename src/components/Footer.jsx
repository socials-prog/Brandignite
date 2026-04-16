// src/components/Footer.jsx
import { NavLink } from "react-router-dom";
import Container from "./Container";
import logo from "../assets/img/logo.png";

export default function Footer() {
  const baseLink =
    "group relative inline-block text-white/90 transition duration-300 hover:text-white";

  const underline =
    "absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full";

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

  return (
    <footer className="bg-gradient-to-br from-black via-[#2b1757] to-[#66023C] text-white font-mont">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* LEFT */}
          <div className="md:col-span-5">
            <NavLink to="/" className="inline-flex items-center gap-3" aria-label="Home">
              <img src={logo} alt="Brand-Ignite" className="h-14 w-auto" />
            </NavLink>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/90">
              Strategy-led branding for lasting impact across healthcare institutions,
              specialists, and growing practices.
            </p>

            <div className="mt-6 space-y-1 text-sm leading-7 text-white/90">
              <div className="font-semibold text-white">Brand-Ignite</div>
              <div>Jayanagar, Bengaluru</div>
              <div>Karnataka, India</div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="md:col-span-7">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {/* Main nav */}
              <div>
                <div className="text-xs font-semibold tracking-[0.22em] text-white">
                  NAVIGATION
                </div>

                <ul className="mt-6 space-y-4 text-sm">
                  {[
                    { label: "Home", to: "/" },
                    { label: "About Us", to: "/about" },
                    { label: "Contact", to: "/contact" },
                  ].map((item) => (
                    <li key={item.label}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `${baseLink} ${isActive ? "text-white" : ""}`
                        }
                      >
                        {item.label}
                        <span className={underline} />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions */}
              <div>
                <div className="text-xs font-semibold tracking-[0.22em] text-white">
                  SOLUTIONS
                </div>

                <div className="mt-6 text-xs font-semibold tracking-[0.18em] text-white/80">
                  HEALTHCARE
                </div>

                <ul className="mt-4 space-y-3 text-sm">
                  {healthcareLinks.map((item) => (
                    <li key={item.label}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `${baseLink} leading-6 ${isActive ? "text-white" : ""}`
                        }
                      >
                        {item.label}
                        <span className={underline} />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact info */}
              <div>
                <div className="text-xs font-semibold tracking-[0.22em] text-white">
                  CONNECT
                </div>

                <div className="mt-6 space-y-3 text-sm text-white/90">
                  <div>Strategic brand consulting for growing businesses</div>
                  <NavLink to="/contact" className={`${baseLink} text-sm`}>
                    Book a Call
                    <span className={underline} />
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Brand-Ignite. All rights reserved.</div>

          <div className="flex flex-wrap gap-6">
            <NavLink to="/privacy" className="transition hover:text-white">
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" className="transition hover:text-white">
              Terms of Use
            </NavLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}