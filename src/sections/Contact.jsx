export default function Contact() {
  return (
    <section id="contact" className="py-14">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Contact</h2>
        <p className="mt-2 max-w-2xl text-sm text-white/70 leading-relaxed">
          Want to collaborate, hire or discuss a project? The fastest way to reach me is through my email.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:jefferypeter20@gmail.com"
            className="rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 hover:opacity-90 transition"
          >
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/peter-jeffery-bernasko-a617b6197/"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 transition"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Jeffery-Bernasko"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
