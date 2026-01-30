// src/components/Footer.jsx
import { NavLink } from "react-router-dom";
import Container from "./Container";
import logo from "../assets/img/f logo.png"; // update if your logo path differs

export default function Footer() {
  const baseLink =
    "relative inline-block text-white/90 transition hover:text-white";

  const underline =
    "absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full";

  return (
    <footer className="bg-[#5e35b1] text-white font-mont">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* LEFT: Logo + Address */}
          <div className="md:col-span-7">
            <NavLink to="/" className="inline-flex items-center" aria-label="Home">
              <img src={logo} alt="Brand-Ignite" className="h-10 w-auto" />
            </NavLink>

            <p className="mt-5 max-w-md text-sm leading-7 text-white">
              Strategy-led branding for lasting impact.
            </p>

            <div className="mt-6 text-sm leading-7 text-white">
              <div>Brand-Ignite</div>
              <div>Jayanagar, Bengaluru</div>
              <div>Karnataka, India</div>
            </div>
          </div>

          {/* RIGHT: Navigation (same as Navbar) */}
          <div className="md:col-span-5 md:pl-16">
            <div className="text-xs font-semibold tracking-[0.22em] text-white">
              NAVIGATION
            </div>

            <ul className="mt-6 space-y-4 text-sm">
              {/* Same main nav items as Navbar */}
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `group ${baseLink} ${isActive ? "text-white" : ""}`
                    }
                  >
                    {item.label}
                    <span className={underline} />
                  </NavLink>
                </li>
              ))}

              {/* Solutions section like Navbar dropdown */}
              <li className="pt-2">
                <div className="text-xs font-semibold tracking-[0.22em] text-white/90">
                  SOLUTIONS
                </div>

                <ul className="mt-4 space-y-3">
                  {["healthcare"].map((i) => (
                    <li key={i}>
                      <NavLink
                        to={`/industries/${i}`}
                        className={({ isActive }) =>
                          `group ${baseLink} ${isActive ? "text-white" : ""}`
                        }
                      >
                        {i.charAt(0).toUpperCase() + i.slice(1)}
                        <span className={underline} />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Bottom row */}
        <div className="flex flex-col gap-4 text-xs text-white sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Brand-Ignite. All rights reserved.</div>

          <div className="flex gap-6">
            <NavLink to="/privacy" className="hover:text-white">
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" className="hover:text-white">
              Terms of Use
            </NavLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
