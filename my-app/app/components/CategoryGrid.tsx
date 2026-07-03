import Link from "next/link";
import { categories, categoryDisplay } from "../lib/categories";

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-accent-600">
          What you can order
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Every raw material, one portal
        </h2>
        <p className="mt-4 text-lg text-foreground/70">
          Browse curated categories from trusted vendors and stock your kitchen
          without the back-and-forth.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => {
          const display = categoryDisplay[cat.slug];
          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${display.tone} text-2xl shadow-md`}
              >
                {display.icon}
              </div>
              <p className="mt-4 font-semibold text-foreground">{cat.name}</p>
              <p className="mt-1 text-sm text-foreground/60">{display.desc}</p>
              <span className="mt-3 inline-flex items-center text-sm font-semibold text-primary-700 opacity-0 transition-opacity group-hover:opacity-100">
                Explore →
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
