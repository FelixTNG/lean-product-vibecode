type ContentSectionProps = {
  id: string;
  dataFeature: string;
  eyebrow: string;
  title: string;
  body: string;
  tone?: "bright" | "soft";
};

export function ContentSection({
  id,
  dataFeature,
  eyebrow,
  title,
  body,
  tone = "bright",
}: ContentSectionProps) {
  const surface = tone === "soft" ? "bg-surface" : "bg-surface-bright";

  return (
    <section
      id={id}
      data-feature={dataFeature}
      data-screen="Home"
      data-log="LOG-004"
      className={surface}
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold tracking-wide text-primary">{eyebrow}</p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-surface-variant">{body}</p>
        </div>
      </div>
    </section>
  );
}
