"use client";

import { AppLink as Link } from "@/components/AppLink";
import { FormEvent, useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { SITE } from "@/lib/site";

type Order = { id: string; createdAt: string; total: number; status: string; items: { name: string; qty: number }[] };

export default function AccountPage() {
  const { account, login, logout } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem("helloeveez-orders") || "[]"));
    } catch {
      setOrders([]);
    }
  }, []);

  function onRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    login({
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
    });
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">helloeveez account</h1>
      <p className="mt-2 text-slate-600">Registration is for store checkout on {SITE.origin}. Orders are fulfilled by helloeveez in {SITE.city}.</p>
      {account ? (
        <div className="mt-6 rounded-3xl bg-white p-6">
          <p className="font-semibold">{account.name}</p>
          <p className="text-sm text-slate-500">{account.phone} · {account.email}</p>
          <button type="button" className="mt-4 text-sm text-red-700" onClick={logout}>Sign out</button>
        </div>
      ) : (
        <form onSubmit={onRegister} className="mt-6 grid gap-3 rounded-3xl bg-white p-6">
          <input required name="name" placeholder="Full name" className="rounded-xl border px-3 py-2" />
          <input required name="phone" placeholder="Mobile" className="rounded-xl border px-3 py-2" />
          <input required type="email" name="email" placeholder="Email" className="rounded-xl border px-3 py-2" />
          <button className="btn-green justify-center">Register / login</button>
        </form>
      )}
      <h2 className="mt-10 text-2xl font-bold">Orders & tracking</h2>
      <div className="mt-4 space-y-3">
        {orders.length ? orders.map((order) => (
          <article key={order.id} className="rounded-2xl bg-white p-5">
            <p className="font-semibold">{order.id}</p>
            <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleString("en-IN")} · ₹{order.total.toLocaleString("en-IN")}</p>
            <p className="mt-2 text-sm">{order.status}</p>
            <p className="mt-1 text-sm text-slate-600">{order.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</p>
          </article>
        )) : <p className="text-slate-500">No store orders yet.</p>}
      </div>
      <Link href="/store" className="btn-green mt-8">Go to store</Link>
    </section>
  );
}
