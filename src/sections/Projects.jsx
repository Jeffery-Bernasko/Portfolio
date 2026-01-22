const projects = [
  {
    featured: true,
    title: "Zero-Day Intrusion Detection (Hybrid DL + Anomaly)",
    desc: "CNN/BiLSTM feature learning with Isolation Forest post-filtering for zero-day DDoS/IDS scenarios using CIC datasets.",
    stack: ["Python", "TensorFlow", "Scikit-learn", "CICIDS/CIC-DDoS"],
    links: { case: "#", github: "https://github.com/Jeffery-Bernasko/Network-Anomaly-Detection.git" },
  },
  {
    title: "Secure Expense Tracker API",
    desc: "Multi-user backend with JWT auth, user-scoped data access, validation, and database migrations.",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway"],
    links: { case: "#", github: "https://github.com/Jeffery-Bernasko/Expense_Tracker.git" },
  },
  {
    title: "Task Management API",
    desc: "REST API for tasks with prioritization, status tracking, filtering, and secure authentication.",
    stack: ["Java", "Spring Boot", "JWT", "PostgreSQL"],
    links: { case: "#", github: "https://github.com/Jeffery-Bernasko/Task-Management-API.git"},
  },
];

function StackTag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-zinc-950/40 px-3 py-1 text-xs text-white/70">
      {children}
    </span>
  );
}

function ProjectCard({ p }) {
  return (
    <article
      className={[
        "relative flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5",
        p.featured ? "p-8 sm:col-span-2" : "p-6",
      ].join(" ")}
    >
      {/* Header */}
      <div>
        {p.featured && (
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
            Featured Project
          </span>
        )}

        <h3
          className={[
            "mt-4 font-semibold tracking-tight text-left",
            p.featured ? "text-xl sm:text-2xl" : "text-lg",
          ].join(" ")}
        >
          {p.title}
        </h3>

        <p className="mt-1 text-sm text-white/60">{p.subtitle}</p>

        <p className="mt-4 text-sm leading-relaxed text-white/75">
          {p.desc}
        </p>
      </div>

      {/* Divider */}
      <div className="my-6 h-px w-full bg-white/10" />

      {/* Footer */}
      <div>
        {/* Stack */}
        <div className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <StackTag key={s}>{s}</StackTag>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={p.links.case}
            className="rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 hover:opacity-90 transition"
          >
            View Case Study
          </a>

          <a
            href={p.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-14">
      {/* Section header (aligned with About & Skills) */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl text-left">
          Projects
        </h2>
        <p className="mt-1 text-sm text-white/40 text-left">
          Selected work with real-world focus
        </p>
      </div>

      {/* Outer container (matches About & Skills) */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}