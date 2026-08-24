const EMAIL = "test@test.com";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
        <p className="font-mono text-xs tracking-widest text-white">
          JOHN_DOE<span className="text-accent">.dev</span>
        </p>
        <nav aria-label="Footer" className="flex gap-6">
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#showreel" className="hover:text-white">
            Showreel
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-white">
            {EMAIL}
          </a>
        </nav>
        <p>© {new Date().getFullYear()} John Doe. All rights reserved.</p>
      </div>
    </footer>
  );
}
