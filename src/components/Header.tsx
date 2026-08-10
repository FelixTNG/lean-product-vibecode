export function Header() {
  return (
    <header
      id="app-header"
      data-feature="app-header"
      data-screen="Home"
      data-log="LOG-001"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Lean Product Vibecode
          </p>
          <h1 className="text-lg font-semibold text-slate-900">Hello Product</h1>
        </div>
        <p className="text-sm text-slate-500" data-feature="docs-hint">
          Fill the spec, then ask AI
        </p>
      </div>
    </header>
  );
}
