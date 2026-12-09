"use client";

import { AppLink as Link } from "@/components/AppLink";
import { FormEvent, Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { cartTotals, useCart } from "@/components/CartProvider";
import { SupportLinks } from "@/components/SupportLinks";
import { PRODUCTS } from "@/lib/catalog";
import { createWebsiteBooking } from "@/lib/api";
import { SITE } from "@/lib/site";
import { UpiPay } from "@/components/UpiPay";
import { GetTheApp } from "@/components/GetTheApp";

export default function CartPage() {
  return (
    <Suspense fallback={<div className="px-4 py-20 text-center text-slate-500">Loading cart…</div>}>
      <CartInner />
    </Suspense>
  );
}

function CartInner() {
  const search = useSearchParams();
  const cart = useCart();
  const added = useRef("");
  const [couponInput, setCouponInput] = useState(cart.coupon);
  const [couponMsg, setCouponMsg] = useState("");
  const [gstin, setGstin] = useState("");
  const [needGst, setNeedGst] = useState(false);
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [upi, setUpi] = useState<{ amount: number; note: string; bookingId?: string; phone?: string } | null>(null);

  useEffect(() => {
    const buy = search.get("buy") || "";
    if (buy && PRODUCTS.some((p) => p.id === buy) && added.current !== buy) {
      added.current = buy;
      cart.add(buy);
    }
  }, [search, cart]);

  const totals = cartTotals(cart.lines, cart.coupon);

  function onCoupon(event: FormEvent) {
    event.preventDefault();
    setCouponMsg(cart.applyCoupon(couponInput));
  }

  async function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || cart.account?.name || "");
    const phone = String(form.get("phone") || cart.account?.phone || "");
    const email = String(form.get("email") || cart.account?.email || "");
    cart.login({ name, phone, email });
    setLoading(true);
    try {
      const notes = [
        "Store order",
        address ? `Address: ${address}` : null,
        needGst && gstin ? `GSTIN: ${gstin}` : null,
        cart.coupon ? `Coupon: ${cart.coupon}` : null,
        totals.items.map((row) => `${row.qty} x ${row.product.name}`).join(", "),
      ]
        .filter(Boolean)
        .join(" · ");
      const created = await createWebsiteBooking({
        fullName: name,
        phone,
        email,
        city: SITE.city,
        bookingType: "Daily",
        notes,
      }).catch(() => null);
      const orders = JSON.parse(localStorage.getItem("helloeveez-orders") || "[]");
      orders.unshift({
        id: `UPI-${Date.now()}`,
        createdAt: new Date().toISOString(),
        total: totals.total,
        payment: "UPI",
        status: "Pay by UPI QR",
        items: totals.items.map((row) => ({ name: row.product.name, qty: row.qty })),
      });
      localStorage.setItem("helloeveez-orders", JSON.stringify(orders));
      setUpi({ amount: totals.total, note: "helloeveez store", bookingId: created?.id, phone });
      cart.clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start checkout");
    } finally {
      setLoading(false);
    }
  }

  if (upi) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16">
        <h1 className="mb-4 text-center text-3xl font-bold">Pay with UPI</h1>
        <UpiPay amount={upi.amount} note={upi.note} bookingId={upi.bookingId} phone={upi.phone} />
        <div className="mt-6">
          <GetTheApp />
        </div>
        <SupportLinks className="mt-6" />
      </section>
    );
  }

  if (!totals.items.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <Link href="/store" className="btn-green mt-6">Browse the EV store</Link>
      </div>
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold">Cart & checkout</h1>
        <ul className="mt-6 space-y-4">
          {totals.items.map((row) => (
            <li key={row.product.id} className="flex items-center justify-between rounded-2xl bg-white p-4">
              <div>
                <p className="font-semibold">{row.product.name}</p>
                <p className="text-sm text-slate-500">₹{row.product.price.toLocaleString("en-IN")}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={row.qty}
                  onChange={(e) => cart.setQty(row.product.id, Number(e.target.value))}
                  className="w-16 rounded-lg border px-2 py-1"
                />
                <button type="button" className="text-sm text-red-600" onClick={() => cart.remove(row.product.id)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
        <form onSubmit={onCoupon} className="mt-6 flex gap-2">
          <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Coupon HELLO10" className="flex-1 rounded-xl border px-3 py-2" />
          <button className="rounded-full bg-green-950 px-4 py-2 text-sm font-semibold text-white">Apply</button>
        </form>
        {couponMsg ? <p className="mt-2 text-sm text-green-700">{couponMsg}</p> : null}
        <p className="mt-4 text-lg font-bold">Total ₹{totals.total.toLocaleString("en-IN")}</p>
      </div>
      <form onSubmit={checkout} className="grid gap-3 rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Book & Pay</h2>
        <input required name="name" defaultValue={cart.account?.name} placeholder="Full name" className="rounded-xl border px-3 py-2" />
        <input required name="phone" defaultValue={cart.account?.phone} placeholder="Mobile" className="rounded-xl border px-3 py-2" />
        <input required type="email" name="email" defaultValue={cart.account?.email} placeholder="Email" className="rounded-xl border px-3 py-2" />
        <textarea required value={address} onChange={(e) => setAddress(e.target.value)} placeholder={`Delivery address in ${SITE.city}`} rows={3} className="rounded-xl border px-3 py-2" />
        <p className="text-sm font-semibold text-green-900">Payment: UPI to {SITE.upiId}</p>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={needGst} onChange={(e) => setNeedGst(e.target.checked)} />
          Need GST invoice from helloeveez
        </label>
        {needGst ? <input value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="GSTIN" className="rounded-xl border px-3 py-2" /> : null}
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button disabled={loading} className="btn-green justify-center disabled:opacity-60">
          {loading ? "Preparing UPI…" : `Book & Pay · ₹${totals.total.toLocaleString("en-IN")}`}
        </button>
        <SupportLinks />
      </form>
    </section>
  );
}
