"use client";

import { useMemo, useState } from "react";
import type { Product } from "../lib/types";
import ProductCard from "./ProductCard";

type SortKey = "default" | "price-asc" | "price-desc";

function lowestPrice(product: Product) {
  return Math.min(...product.skus.map((s) => s.listPrice));
}

export default function ProductGrid({
  products,
  icon,
}: {
  products: Product[];
  icon: string;
}) {
  const [vegOnly, setVegOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("default");

  const visible = useMemo(() => {
    let list = vegOnly ? products.filter((p) => p.vegFlag) : products;
    if (sort === "price-asc") list = [...list].sort((a, b) => lowestPrice(a) - lowestPrice(b));
    if (sort === "price-desc") list = [...list].sort((a, b) => lowestPrice(b) - lowestPrice(a));
    return list;
  }, [products, vegOnly, sort]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground/70">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="h-4 w-4 rounded border-black/20 accent-primary-600"
          />
          Vegetarian only
        </label>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-foreground/70"
        >
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-foreground/50">
          No products match your filters right now.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} icon={icon} />
          ))}
        </div>
      )}
    </div>
  );
}
