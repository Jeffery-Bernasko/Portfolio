export default function Hero() {
  return (
    <section id="top" className="py-16 sm:py-20">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 sm:p-12">
        <p className="text-sm text-white/60">Software Engineer • Backend • Security • AI/ML</p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
          Building secure backend systems & intelligent threat detection models.
        </h1>

        <p className="mt-4 max-w-1xl text-white/70 leading-relaxed">
          I’m Peter Jeffery and I build secure, scalable APIs with Java/Spring Boot and develop Machine Learning systems with Python/TensorFlow.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 hover:opacity-90 transition"
          >
            View Projects
          </a>

          <a
            href="/https://drive.google.com/file/d/1SODUeGRHrWoEDhs0i-RL8QpoevuTnQj6/view?usp=drive_link"
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 transition"
          >
            Download CV
          </a>

          <div className="flex gap-3">
            <a className="rounded-xl border border-white/15 px-3 py-2.5 text-sm text-white/70 hover:bg-white/5 transition" href="https://github.com/Jeffery-Bernasko/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="rounded-xl border border-white/15 px-3 py-2.5 text-sm text-white/70 hover:bg-white/5 transition" href="https://www.linkedin.com/in/peter-jeffery-bernasko-a617b6197//" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="rounded-xl border border-white/15 px-3 py-2.5 text-sm text-white/70 hover:bg-white/5 transition" href="mailto:jefferypeter20@gmail.com">
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            { k: "Focus", v: "Backend, Machine Learning" },
            { k: "Stack", v: "Java, Spring Boot, Python, PostgreSQL" },
            { k: "Research", v: "Intrusion Detection Systems, Machine Learning in Cybersecurity" },
          ].map((item) => (
            <div key={item.k} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-white/50">{item.k}</p>
              <p className="mt-1 text-sm text-white/80">{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
