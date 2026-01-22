export default function About() {
  return (
    <section id="about" className="py-14">
      {/* Section header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl text-left">
          About
        </h2>
        <p className="mt-1 text-sm text-white/40 text-left">
          What I do & how I work
        </p>
      </div>

      {/* Content */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <div className="grid gap-8 sm:grid-cols-2">
          {/* Left column – main text */}
          <div className="text-left">
            <p className="text-white/75 leading-relaxed">
              I’m a software engineer focused on building reliable backend systems
              and security-driven applications. I design clean APIs, implement
              strong authentication and authorization mechanisms, and translate
              research ideas into working prototypes especially in intrusion
              detection and zero-day attack detection.
            </p>

            <p className="mt-4 text-white/75 leading-relaxed">
              My work emphasizes practical system design, security-first thinking,
              and measurable results rather than toy demos or tutorial projects.
            </p>
          </div>

          {/* Right column – highlights */}
          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-4 text-left">
              <p className="font-medium text-white/85">System Design</p>
              <p className="mt-1 text-sm text-white/60">
                Practical architectures, trade-offs, and scalability
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-4 text-left">
              <p className="font-medium text-white/85">Security First</p>
              <p className="mt-1 text-sm text-white/60">
                JWT, OWASP principles, least-privilege access
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-4 text-left">
              <p className="font-medium text-white/85">Applied ML</p>
              <p className="mt-1 text-sm text-white/60">
                Anomaly detection, zero-day evaluation, metrics-driven analysis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
