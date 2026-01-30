import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState({
    state: "idle", // idle | sending | success | error
    message: "",
  });

  const onChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "Sending…" });

    try {
      // ✅ Your PHP expects form-data / x-www-form-urlencoded style fields
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      // Your PHP only reads "message" — include company inside message
      fd.append(
        "message",
        `Company: ${form.company || "-"}\n\n${form.message}`
      );

      // 🔁 Put your actual hosted endpoint here
      const res = await fetch("https://brand-ignite.com//contact.php", {
        method: "POST",
        body: fd,
      });

      const text = await res.text();

      // Your current PHP echoes plain text, so we check text
      if (!res.ok || /Mailer Error/i.test(text) || /Invalid request/i.test(text)) {
        throw new Error(text || "Failed to send.");
      }

      setStatus({ state: "success", message: "Message sent successfully!" });
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      setStatus({
        state: "error",
        message: err?.message || "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <main className="relative bg-white font-mont text-slate-900">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-black text-white">
        {/* soft glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-brand-violet blur-[140px]" />
          <div className="absolute right-[-220px] top-[-120px] h-[520px] w-[520px] rounded-full bg-brand-magenta blur-[160px]" />
        </div>

        <Container className="relative z-10 py-28">
          <Reveal>
            <div className="text-xs tracking-[0.32em] text-white/60">CONTACT</div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 max-w-4xl text-[42px] font-extrabold leading-[1.05] sm:text-[64px] md:text-[76px]">
              Let’s build something credible, not just visible.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
              If you’re exploring long-term brand growth, strategic clarity, or a
              reputation-safe way to scale — we should talk.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="relative -mt-20 z-10">
        <Container className="grid gap-14 py-24 lg:grid-cols-12">
          {/* LEFT — CONTACT INFO */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_30px_90px_rgba(0,0,0,0.10)]">
              <h2 className="text-xl font-bold">Get in touch</h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                We don’t do hard sells or rushed calls.
                <br />
                Just honest conversations to see if there’s a fit.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <a
                      href="mailto:info@tech-sculpt.com"
                      className="text-sm text-slate-600 hover:text-slate-900"
                    >
                      info@tech-sculpt.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Call</div>
                    <div className="text-sm text-slate-600">Available by appointment</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Location</div>
                    <div className="text-sm text-slate-600">Bengaluru, India</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_40px_120px_rgba(0,0,0,0.12)]">
              <h2 className="text-xl font-bold">Start the conversation</h2>

              <form onSubmit={onSubmit} className="mt-8 grid gap-6 sm:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  type="text"
                  placeholder="Your name"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/40"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  type="email"
                  placeholder="Email address"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/40"
                />

                <input
                  name="company"
                  value={form.company}
                  onChange={onChange}
                  type="text"
                  placeholder="Company"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm sm:col-span-2"
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows="4"
                  placeholder="Tell us briefly what you’re looking to build"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm sm:col-span-2"
                />

                <div className="sm:col-span-2 flex items-center gap-4">
                  <button
                    type="submit"
                    disabled={status.state === "sending"}
                    className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-3 text-sm font-bold text-white hover:opacity-90 disabled:opacity-60"
                  >
                    {status.state === "sending" ? "Sending…" : "Send message"}
                  </button>

                  {status.state !== "idle" && (
                    <div
                      className={`text-sm ${
                        status.state === "success"
                          ? "text-emerald-700"
                          : status.state === "error"
                          ? "text-rose-700"
                          : "text-slate-600"
                      }`}
                    >
                      {status.message}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
