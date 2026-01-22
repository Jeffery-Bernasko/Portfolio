export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Peter Jeffery
          </p>
          <p className="text-sm text-white/50">
            Built with React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
