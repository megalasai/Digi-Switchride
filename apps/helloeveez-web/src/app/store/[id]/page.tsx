"use client";

import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";
import { useParams } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { CATEGORY_LABEL, PRODUCTS } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { add } = useCart();
  const product = PRODUCTS.find((row) => row.id === id);
  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <p>Product not found.</p>
        <Link href="/store" className="btn-green mt-6">Back to store</Link>
      </div>
    );
  }
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
      <div className="relative h-[380px] overflow-hidden rounded-[2rem] bg-green-50">
        <SiteImage src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div>
        <p className="text-sm uppercase tracking-widest text-green-600">{CATEGORY_LABEL[product.category]}</p>
        <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>
        <p className="mt-4 text-3xl font-extrabold text-green-800">₹{product.price.toLocaleString("en-IN")}</p>
        <p className="mt-2 text-sm text-slate-500">{product.stock} in stock · Sold by helloeveez · {SITE.city}</p>
        <p className="mt-6 text-slate-600">{product.description}</p>
        <ul className="mt-6 grid gap-2">
          {product.specs.map((spec) => (
            <li key={spec} className="rounded-xl bg-green-50 px-4 py-3">{spec}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn-green" onClick={() => add(product.id)}>Add to cart</button>
          <Link href={`/cart?buy=${product.id}`} className="rounded-full bg-green-950 px-6 py-3 font-semibold text-white">Buy now</Link>
        </div>
      </div>
    </section>
  );
}
