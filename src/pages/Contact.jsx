export default function Contact() {
  return (
    <main className="min-h-screen bg-[#070A12] text-white pt-28">
      <section className="mx-auto max-w-4xl px-6">
        <h1
          className="text-4xl font-extrabold tracking-tight"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #9b2c6b 0%, #7a2bb8 45%, #0ea5e9 100%)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Contact Brand-Ignite
        </h1>

        <p className="mt-6 text-lg text-white/75 leading-8 max-w-2xl">
          Let’s discuss whether Brand-Ignite is the right long-term partner for
          your business.
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-white/70 leading-7">
            📍 Bengaluru, India  
            <br />
            📧 info@brand-ignite.com  
            <br />
            📞 +91-XXXXXXXXXX
          </p>

          <button className="mt-6 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#070A12] transition hover:opacity-90">
            Book a Call
          </button>
        </div>
      </section>
    </main>
  );
}
