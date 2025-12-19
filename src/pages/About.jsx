export default function About() {
  return (
    <main className="min-h-screen bg-[#070A12] text-white pt-28">
      <section className="mx-auto max-w-5xl px-6">
        <h1
          className="text-4xl font-extrabold tracking-tight"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #9b2c6b 0%, #7a2bb8 45%, #0ea5e9 100%)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Brand-Ignite
        </h1>

        <p className="mt-6 text-lg text-white/75 leading-8 max-w-3xl">
          Brand-Ignite partners with founders, leadership teams, and institutions
          to build credibility, authority, and long-term growth — without hype,
          shortcuts, or reputational risk.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">Our Philosophy</h3>
            <p className="mt-3 text-sm text-white/70 leading-7">
              Visibility without trust is noise. Growth without credibility
              doesn’t last. We design brands that earn confidence over time.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">How We Work</h3>
            <p className="mt-3 text-sm text-white/70 leading-7">
              Long-term horizons. Ethical systems. Measurable progress.
              Retainers earned through results — not promises.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
