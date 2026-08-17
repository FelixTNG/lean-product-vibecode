export function Hero() {
  return (
    <section
      id="top"
      data-feature="hero"
      data-screen="Home"
      data-log="LOG-004"
      className="relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_10%_-10%,#d3e3fd_0%,transparent_55%),radial-gradient(ellipse_80%_60%_at_90%_10%,#e8f0fe_0%,transparent_50%),linear-gradient(180deg,#f8fafd_0%,#ffffff_100%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <p
          className="animate-fade-in inline-flex items-center rounded-full bg-primary-container px-3.5 py-1 text-sm font-medium text-on-primary-container"
          data-feature="hero-brand"
        >
          Northwind
        </p>
        <h1
          className="animate-fade-in-up mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-on-surface sm:text-5xl lg:text-6xl"
          data-feature="hero-headline"
        >
          A clear site for your business, built with AI.
        </h1>
        <p
          className="animate-fade-in-up mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant sm:text-xl"
          style={{ animationDelay: "80ms" }}
          data-feature="hero-support"
        >
          Demo landing with room to breathe: one hero, a few sections, and a contact form that can
          send leads to a Google Sheet.
        </p>
        <div
          className="animate-fade-in-up mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "140ms" }}
          data-feature="hero-cta-group"
        >
          <a
            href="#contact"
            data-feature="hero-cta-primary"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-on-primary shadow-elevation-1 transition hover:bg-primary-hover hover:shadow-elevation-2"
          >
            Send a message
          </a>
          <a
            href="#what-we-do"
            data-feature="hero-cta-secondary"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-outline-variant bg-surface-bright px-7 text-sm font-medium text-primary transition hover:bg-primary-container/50"
          >
            See what we do
          </a>
        </div>
      </div>
    </section>
  );
}
