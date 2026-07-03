const features = [
  {
    icon: "💰",
    title: "Fair, transparent pricing",
    desc: "Direct-from-vendor rates with no hidden markups on your invoices.",
  },
  {
    icon: "🌱",
    title: "Freshness guaranteed",
    desc: "Same-day and next-day sourcing keeps produce and proteins at peak quality.",
  },
  {
    icon: "📋",
    title: "Bulk & custom orders",
    desc: "Scale orders up for events or set recurring deliveries for daily prep.",
  },
  {
    icon: "🤝",
    title: "Verified vendors only",
    desc: "Every supplier is background-checked and rated by other restaurants.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-accent-600">
            Why FreshSupply
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Built for busy kitchens that can&apos;t afford bad ingredients
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            We handle vendor vetting, quality checks, and logistics — so your
            team can focus on cooking, not chasing suppliers.
          </p>
          <a
            href="#get-started"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700"
          >
            Start Ordering Today
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-2xl">
                {f.icon}
              </div>
              <p className="mt-4 font-semibold text-foreground">{f.title}</p>
              <p className="mt-2 text-sm text-foreground/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
