"use client";

import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";
import { useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { CATEGORY_LABEL, PRODUCTS, ProductCategory } from "@/lib/catalog";

export function StoreCatalog() {
  const { add } = useCart();
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const items = useMemo(
    () => PRODUCTS.filter((p) => category === "all" || p.category === category),
    [category],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`rounded-full px-4 py-2 text-sm ${category === "all" ? "bg-green-600 text-white" : "bg-white"}`} onClick={() => setCategory("all")}>
          All
        </button>
        {(Object.keys(CATEGORY_LABEL) as ProductCategory[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`rounded-full px-4 py-2 text-sm ${category === key ? "bg-green-600 text-white" : "bg-white"}`}
            onClick={() => setCategory(key)}
          >
            {CATEGORY_LABEL[key]}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <article key={product.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <Link href={`/store/${product.id}`} className="relative block h-44 bg-green-50">
              <SiteImage src={product.image} alt={product.name} fill className="object-cover" />
            </Link>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-green-600">{CATEGORY_LABEL[product.category]}</p>
              <h2 className="mt-1 text-lg font-semibold">{product.name}</h2>
              <p className="mt-2 text-2xl font-bold text-green-800">₹{product.price.toLocaleString("en-IN")}</p>
              <p className="text-sm text-slate-500">{product.stock} in stock · Bengaluru</p>
              <ul className="mt-3 space-y-1 text-sm text-slate-600">
                {product.specs.slice(0, 3).map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="btn-green py-2 text-sm" onClick={() => add(product.id)}>
                  Add to cart
                </button>
                <Link href={`/cart?buy=${product.id}`} className="rounded-full border border-green-700 px-4 py-2 text-sm font-semibold text-green-900">
                  Buy now
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
