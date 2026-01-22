const groups = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Spring Security", "REST APIs", "JWT", "PostgreSQL", "Flyway"],
  },
  {
    title: "Security & AI/ML",
    items: ["Intrusion Detection", "Zero-day Detection", "CNN/LSTM", "Isolation Forest", "SHAP (planned)", "Adversarial Robustness (planned)"],
  },
  {
    title: "Tools",
    items: ["Git/GitHub", "Docker", "Linux", "CI/CD basics", "Jupyter", "TensorFlow", "Scikit-learn"],
  },
];

function Chip({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
      {children}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-14">
      {/* Section header (matches About) */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl text-left">
          Skills
        </h2>
        <p className="mt-1 text-sm text-white/40 text-left">
          Grouped for fast scanning
        </p>
      </div>

      {/* Outer container (matches About card) */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        {/* Inner grid (matches About’s internal rhythm) */}
        <div className="grid gap-4 sm:grid-cols-3">
          {groups.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border border-white/10 bg-zinc-950/40 p-4 text-left"
            >
              <h3 className="text-sm font-medium text-white/85">{g.title}</h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((x) => (
                  <Chip key={x}>{x}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Optional: small note row (keeps consistency & polish) */}
        <div className="mt-6 text-left">
          <p className="text-xs text-white/40">
            Emphasis: secure backend development + applied ML for intrusion detection.
          </p>
        </div>
      </div>
    </section>
  );
}
