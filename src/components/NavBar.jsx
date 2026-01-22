const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="font-semibold tracking-tight">
          Peter<span className="text-white/50">.dev</span>
        </a>

        <nav className="hidden gap-6 text-sm text-white/70 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-white transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#projects"
          className="rounded-xl border border-white/15 px-3 py-2 text-sm text-white/80 hover:bg-white/5 transition"
        >
          View Projects
        </a>
      </div>
    </header>
  );
}
