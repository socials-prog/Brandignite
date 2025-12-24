import Container from "./Container";
import logo from "../assets/img/logo.png"; // update if your logo path differs

export default function Footer() {
  return (
<footer className="bg-[#E9E4FF] text-[#2E1A47] font-mont">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* LEFT: Logo + Address */}
          <div className="md:col-span-7">
            <img
              src={logo}
              alt="Brand-Ignite"
              className="h-10 w-auto"
            />

            <p className="mt-5 max-w-md text-sm leading-7 text-[#2E1A47]">
              Brand-Ignite partners with founders and leadership teams to build
              credibility, authority, and long-term growth — without shortcuts,
              hype, or reputational risk.
            </p>

            <div className="mt-6 text-sm leading-7 text-[#2E1A47]">
              <div>Brand-Ignite</div>
              <div>Jayanagar, Bengaluru</div>
              <div>Karnataka, India</div>
            </div>
          </div>

          {/* RIGHT: Navigation */}
          <div className="md:col-span-5 md:pl-16">
            <div className="text-xs font-semibold tracking-[0.22em] text-[#2E1A47]">
              NAVIGATION
            </div>

            <ul className="mt-6 space-y-4 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Philosophy", href: "/philosophy" },
                { label: "Solutions", href: "/solutions" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="relative inline-block text-[#2E1A47] transition hover:text-white"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Bottom row */}
        <div className="flex flex-col gap-4 text-xs text-[#2E1A47] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} Brand-Ignite. All rights reserved.
          </div>

          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white">
              Terms of Use
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
