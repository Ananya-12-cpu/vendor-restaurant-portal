"use client";

import { useMemo, useState } from "react";
import type { Product } from "../lib/types";

function defaultSkuIndex(product: Product) {
  const available = product.skus.filter((s) => s.isAvailable);
  const pool = available.length > 0 ? available : product.skus;
  const best = pool.reduce((b, s) => (s.listPrice < b.listPrice ? s : b), pool[0]);
  return product.skus.indexOf(best);
}

export default function ProductCard({
  product,
  icon,
}: {
  product: Product;
  icon: string;
}) {
  const [skuIndex, setSkuIndex] = useState(() => defaultSkuIndex(product));
  const sku = product.skus[skuIndex];
  const inStock = sku.isAvailable;
  const anyInStock = product.skus.some((s) => s.isAvailable);
  const discount = sku.mrp > sku.listPrice ? Math.round(((sku.mrp - sku.listPrice) / sku.mrp) * 100) : 0;

  const savings = useMemo(() => sku.mrp - sku.listPrice, [sku]);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 text-2xl">
          {icon}
        </div>
        <div className="flex items-center gap-2">
          {discount > 0 && (
            <span className="rounded-full bg-accent-50 px-2 py-0.5 text-[11px] font-bold text-accent-700">
              {discount}% OFF
            </span>
          )}
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-sm border ${
              product.vegFlag ? "border-primary-600" : "border-rose-600"
            }`}
            title={product.vegFlag ? "Vegetarian" : "Non-vegetarian"}
          >
            <span
              className={`h-2 w-2 rounded-full ${product.vegFlag ? "bg-primary-600" : "bg-rose-600"}`}
            />
          </span>
        </div>
      </div>

      <p className="mt-4 font-semibold text-foreground">{product.name}</p>
      <p className="text-xs font-medium text-foreground/50">{product.brandName}</p>
      {product.description && (
        <p className="mt-2 line-clamp-2 text-sm text-foreground/60">{product.description}</p>
      )}

      {product.skus.length > 1 && (
        <select
          value={skuIndex}
          onChange={(e) => setSkuIndex(Number(e.target.value))}
          className="mt-3 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-xs font-medium text-foreground/70"
        >
          {product.skus.map((s, i) => (
            <option key={s.id} value={i} disabled={!s.isAvailable}>
              {s.name}
              {!s.isAvailable ? " (Out of stock)" : ""}
            </option>
          ))}
        </select>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-4">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">₹{sku.listPrice}</span>
            {discount > 0 && (
              <span className="text-xs text-foreground/40 line-through">₹{sku.mrp}</span>
            )}
          </div>
          <p className="text-xs text-foreground/50">
            per {sku.packSize} {sku.uom.toLowerCase()}
          </p>
          {discount > 0 && (
            <p className="text-xs font-medium text-primary-700">Save ₹{savings}</p>
          )}
        </div>

        {inStock ? (
          <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
            In Stock
          </span>
        ) : (
          <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-foreground/40">
            Out of Stock
          </span>
        )}
      </div>

      <button
        type="button"
        disabled={!anyInStock || !inStock}
        className="mt-4 w-full rounded-full bg-primary-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-foreground/40"
      >
        Add to Order
      </button>
    </div>
  );
}
