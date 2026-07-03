import type { Product } from "../lib/types";

function bestSku(product: Product) {
  const available = product.skus.filter((s) => s.isAvailable);
  const pool = available.length > 0 ? available : product.skus;
  return pool.reduce((best, s) => (s.listPrice < best.listPrice ? s : best), pool[0]);
}

export default function ProductCard({
  product,
  icon,
}: {
  product: Product;
  icon: string;
}) {
  const sku = bestSku(product);
  const inStock = product.skus.some((s) => s.isAvailable);
  const discount = sku.mrp > sku.listPrice ? Math.round(((sku.mrp - sku.listPrice) / sku.mrp) * 100) : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 text-2xl">
          {icon}
        </div>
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

      <p className="mt-4 font-semibold text-foreground">{product.name}</p>
      <p className="text-xs font-medium text-foreground/50">{product.brandName}</p>
      {product.description && (
        <p className="mt-2 line-clamp-2 text-sm text-foreground/60">{product.description}</p>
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
            {product.skus.length > 1 ? ` · ${product.skus.length} options` : ""}
          </p>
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
        disabled={!inStock}
        className="mt-4 w-full rounded-full bg-primary-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-foreground/40"
      >
        Add to Order
      </button>
    </div>
  );
}
