const stats = [
  { value: "5,000+", label: "Verified vendors" },
  { value: "120+", label: "Raw material categories" },
  { value: "24 hrs", label: "Average delivery time" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary-300/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-accent-300/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-800">
            🚚 Sourcing made simple for restaurants
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Stock your kitchen with{" "}
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              fresh, trusted
            </span>{" "}
            raw materials
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
            FreshSupply connects your restaurant directly with vetted farms,
            mills, and suppliers — vegetables, meat, dairy, spices and more —
            delivered fast, priced fair, and quality guaranteed every time.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#categories"
              className="inline-flex items-center justify-center rounded-full bg-accent-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-500/30 transition-all hover:bg-accent-600 hover:shadow-xl hover:shadow-accent-500/40"
            >
              Browse Categories
            </a>
            <a
              href="#for-vendors"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary-600 px-7 py-3.5 text-base font-semibold text-primary-700 transition-colors hover:bg-primary-50"
            >
              Become a Vendor
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-black/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-primary-700 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="translate-y-6 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-600 p-6 text-white shadow-xl shadow-primary-900/20">
              <span className="text-4xl">🥬</span>
              <p className="mt-4 font-semibold">Fresh Produce</p>
              <p className="text-sm text-primary-50/80">Farm to kitchen daily</p>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-accent-400 to-accent-600 p-6 text-white shadow-xl shadow-accent-900/20">
              <span className="text-4xl">🍗</span>
              <p className="mt-4 font-semibold">Meat &amp; Poultry</p>
              <p className="text-sm text-accent-50/80">Cold-chain delivery</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-black/5">
              <span className="text-4xl">🧀</span>
              <p className="mt-4 font-semibold text-foreground">Dairy &amp; Eggs</p>
              <p className="text-sm text-foreground/60">Sourced weekly</p>
            </div>
            <div className="translate-y-6 rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-black/5">
              <span className="text-4xl">🌶️</span>
              <p className="mt-4 font-semibold text-foreground">Spices</p>
              <p className="text-sm text-foreground/60">Bulk &amp; retail packs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
