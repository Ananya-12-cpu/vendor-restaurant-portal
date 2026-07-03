import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductGrid from "../../components/ProductGrid";
import { categories, categoryDisplay, getCategoryBySlug } from "../../lib/categories";
import { getProductsByCategoryId } from "../../lib/products";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category || !category.active) notFound();

  const display = categoryDisplay[category.slug];
  const products = getProductsByCategoryId(category.id);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <section className={`bg-gradient-to-br ${display.tone} text-white`}>
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <nav className="text-sm text-white/70">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/#categories" className="hover:text-white">
                Categories
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{category.name}</span>
            </nav>

            <div className="mt-4 flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                {display.icon}
              </span>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {category.name}
                </h1>
                <p className="mt-1 text-white/80">{display.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="border-b border-black/5 bg-white">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 lg:px-8">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  c.slug === category.slug
                    ? "bg-primary-600 text-white"
                    : "bg-primary-50 text-foreground/70 hover:bg-primary-100"
                }`}
              >
                {categoryDisplay[c.slug].icon} {c.name}
              </Link>
            ))}
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <p className="mb-6 text-sm text-foreground/60">
            {products.length} {products.length === 1 ? "product" : "products"} available
          </p>
          <ProductGrid products={products} icon={display.icon} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
