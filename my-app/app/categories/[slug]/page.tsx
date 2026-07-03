import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductGrid from "../../components/ProductGrid";
import CategoryFAQ from "../../components/CategoryFAQ";
import RelatedCategories from "../../components/RelatedCategories";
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
  const brandCount = new Set(products.map((p) => p.brandName)).size;
  const inStockCount = products.filter((p) => p.skus.some((s) => s.isAvailable)).length;
  const relatedCategories = categories
    .filter((c) => c.slug !== category.slug)
    .slice(0, 4);

  const stats = [
    { label: "Products listed", value: products.length },
    { label: "Trusted brands", value: brandCount },
    { label: "In stock now", value: inStockCount },
    { label: "Avg. delivery", value: "24 hrs" },
  ];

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

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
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

        <CategoryFAQ categoryName={category.name} />
        <RelatedCategories categories={relatedCategories} />
      </main>
      <Footer />
    </div>
  );
}
