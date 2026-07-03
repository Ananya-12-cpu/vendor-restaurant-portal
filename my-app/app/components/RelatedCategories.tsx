import Link from "next/link";
import type { Category } from "../lib/types";
import { categoryDisplay } from "../lib/categories";

export default function RelatedCategories({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        You might also need
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {categories.map((cat) => {
          const display = categoryDisplay[cat.slug];
          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${display.tone} text-xl`}
              >
                {display.icon}
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary-700">
                {cat.name}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
