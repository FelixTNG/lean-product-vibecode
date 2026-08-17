export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      data-feature="site-footer"
      data-screen="Home"
      data-log="LOG-004"
      className="border-t border-outline-variant/50 bg-surface-bright"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p data-feature="footer-brand" className="font-medium text-on-surface">
          Northwind
          <span className="font-normal text-on-surface-variant">
            {" "}
            — demo landing for Lean Product Vibecode
          </span>
        </p>
        <p data-feature="footer-hint">Edit the spec, then ask the AI</p>
      </div>
    </footer>
  );
}
