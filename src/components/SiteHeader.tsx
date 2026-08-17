export function SiteHeader() {
  return (
    <header
      id="site-header"
      data-feature="site-header"
      data-screen="Home"
      data-log="LOG-004"
      className="sticky top-0 z-40 border-b border-outline-variant/40 bg-surface-bright/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          data-feature="site-brand"
          className="flex items-center gap-2.5 text-[1.125rem] font-semibold tracking-tight text-on-surface"
        >
          <span
            className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary"
            aria-hidden
          >
            N
          </span>
          Northwind
        </a>
        <nav
          className="flex items-center gap-1 text-sm font-medium text-on-surface-variant sm:gap-2"
          data-feature="site-nav"
        >
          <a
            className="hidden rounded-full px-3 py-2 transition-colors hover:bg-surface-dim hover:text-on-surface sm:inline-flex"
            href="#what-we-do"
          >
            What we do
          </a>
          <a
            className="hidden rounded-full px-3 py-2 transition-colors hover:bg-surface-dim hover:text-on-surface sm:inline-flex"
            href="#why-us"
          >
            Why us
          </a>
          <a
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-on-primary shadow-elevation-1 transition hover:bg-primary-hover"
            href="#contact"
            data-feature="nav-contact-cta"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
