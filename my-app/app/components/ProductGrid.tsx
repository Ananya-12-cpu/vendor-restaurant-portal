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
  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brandName))).sort(),
    [products]
  );
  const priceBounds = useMemo(() => {
    const prices = products.map(lowestPrice);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [products]);

  const [vegOnly, setVegOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);
  const [sort, setSort] = useState<SortKey>("default");

  function toggleBrand(brand: string) {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  }

  function resetFilters() {
    setVegOnly(false);
    setInStockOnly(false);
    setSelectedBrands([]);
    setMaxPrice(priceBounds.max);
  }

  const visible = useMemo(() => {
    let list = products.filter((p) => lowestPrice(p) <= maxPrice);
    if (vegOnly) list = list.filter((p) => p.vegFlag);
    if (inStockOnly) list = list.filter((p) => p.skus.some((s) => s.isAvailable));
    if (selectedBrands.length > 0) list = list.filter((p) => selectedBrands.includes(p.brandName));
    if (sort === "price-asc") list = [...list].sort((a, b) => lowestPrice(a) - lowestPrice(b));
    if (sort === "price-desc") list = [...list].sort((a, b) => lowestPrice(b) - lowestPrice(a));
    return list;
  }, [products, vegOnly, inStockOnly, selectedBrands, maxPrice, sort]);

  const filtersActive =
    vegOnly || inStockOnly || selectedBrands.length > 0 || maxPrice < priceBounds.max;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 lg:sticky lg:top-24">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-foreground">Filters</p>
          {filtersActive && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-accent-600 hover:text-accent-700"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4 border-t border-black/5 pt-5">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/70">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="h-4 w-4 rounded border-black/20 accent-primary-600"
            />
            Vegetarian only
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/70">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded border-black/20 accent-primary-600"
            />
            In stock only
          </label>
        </div>

        <div className="mt-5 border-t border-black/5 pt-5">
          <p className="text-sm font-medium text-foreground">
            Max price: ₹{maxPrice}
          </p>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="mt-2 w-full accent-primary-600"
          />
          <div className="flex justify-between text-xs text-foreground/40">
            <span>₹{priceBounds.min}</span>
            <span>₹{priceBounds.max}</span>
          </div>
        </div>

        {brands.length > 1 && (
          <div className="mt-5 border-t border-black/5 pt-5">
            <p className="text-sm font-medium text-foreground">Brand</p>
            <div className="mt-2 space-y-2">
              {brands.map((brand) => (
                <label
                  key={brand}
                  className="flex cursor-pointer items-center gap-2 text-sm text-foreground/70"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="h-4 w-4 rounded border-black/20 accent-primary-600"
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>
        )}
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <p className="text-sm text-foreground/60">
            Showing {visible.length} of {products.length} products
          </p>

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
          <div className="py-16 text-center">
            <p className="text-foreground/50">No products match your filters right now.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} icon={icon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
