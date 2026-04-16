import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";

// ✅ Web3Forms access key (replace with your actual key)
const WEB3FORMS_KEY = "ddf3869f-fb92-4e8e-a831-3486ba4a1654";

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
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "Sending…" });

    const payload = {
      access_key: WEB3FORMS_KEY,
      from_name: "Brand Ignite Website",
      subject: "Website Contact - Brand Ignite",
      name: form.name,
      email: form.email,
      message: `Company: ${form.company || "-"}\n\n${form.message}`,
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || `Request failed (${res.status})`);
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
    <main className="relative bg-black font-mont text-white">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-black text-white">
        {/* glow blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-purple-700 blur-[160px] opacity-35" />
          <div className="absolute right-[-220px] top-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-700 blur-[180px] opacity-30" />
          <div className="absolute left-[30%] bottom-[-280px] h-[520px] w-[520px] rounded-full bg-violet-900 blur-[200px] opacity-25" />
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
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
              If you’re exploring long-term brand growth, strategic clarity, or a
              reputation-safe way to scale — we should talk.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="relative -mt-20 z-10 pb-28">
        <Container className="grid gap-14 py-24 lg:grid-cols-12">
          {/* LEFT — CONTACT INFO */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 shadow-[0_40px_120px_rgba(0,0,0,0.75)]">
              <h2 className="text-2xl font-bold">Get in touch</h2>

              <p className="mt-4 text-sm leading-7 text-white/70">
                We don’t do hard sells or rushed calls.
                <br />
                Just honest conversations to see if there’s a fit.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-600/15 border border-purple-500/30">
                    <Mail className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <a
                      href="mailto:info@brand-ignite.com"
                      className="text-sm text-white/70 hover:text-white"
                    >
info@brand-ignite.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-600/15 border border-purple-500/30">
                    <Phone className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Call</div>
                    <div className="text-sm text-white/70">
+91 9632466165                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-600/15 border border-purple-500/30">
                    <MapPin className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Location</div>
                    <div className="text-sm text-white/70">Bengaluru, India</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-black/60 backdrop-blur-xl p-10 shadow-[0_50px_150px_rgba(0,0,0,0.9)]">
              <h2 className="text-2xl font-bold">Start the conversation</h2>
              <p className="mt-2 text-sm text-white/60">
                Share what you need — we’ll reply within 24–48 hours.
              </p>

              <form onSubmit={onSubmit} className="mt-10 grid gap-6 sm:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  type="text"
                  placeholder="Your name"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  type="email"
                  placeholder="Email address"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />

                <input
                  name="company"
                  value={form.company}
                  onChange={onChange}
                  type="text"
                  placeholder="Company"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 sm:col-span-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={5}
                  placeholder="Tell us briefly what you’re looking to build"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/35 sm:col-span-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                />

                <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status.state === "sending"}
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-purple-900 px-7 py-3 text-sm font-bold text-white shadow-[0_15px_50px_rgba(124,58,237,0.30)] hover:opacity-95 disabled:opacity-60"
                  >
                    {status.state === "sending" ? "Sending..." : "Send message"}
                  </button>

                  {status.state !== "idle" && (
                    <div
                      className={`text-sm ${
                        status.state === "success"
                          ? "text-green-400"
                          : status.state === "error"
                          ? "text-red-400"
                          : "text-white/70"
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