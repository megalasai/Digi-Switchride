"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { COUPONS, PRODUCTS, StoreProduct } from "@/lib/catalog";

export type CartLine = { productId: string; qty: number };

type Account = { name: string; phone: string; email: string } | null;

type CartState = {
  lines: CartLine[];
  coupon: string;
  account: Account;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  applyCoupon: (code: string) => string;
  login: (account: NonNullable<Account>) => void;
  logout: () => void;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "helloeveez-store";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [coupon, setCoupon] = useState("");
  const [account, setAccount] = useState<Account>(null);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (Array.isArray(raw.lines)) setLines(raw.lines);
      if (typeof raw.coupon === "string") setCoupon(raw.coupon);
      if (raw.account?.phone) setAccount(raw.account);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ lines, coupon, account }));
  }, [lines, coupon, account]);

  const value = useMemo<CartState>(
    () => ({
      lines,
      coupon,
      account,
      add: (productId, qty = 1) => {
        setLines((current) => {
          const found = current.find((l) => l.productId === productId);
          if (found) return current.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l));
          return [...current, { productId, qty }];
        });
      },
      setQty: (productId, qty) => setLines((current) => current.map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, qty) } : l))),
      remove: (productId) => setLines((current) => current.filter((l) => l.productId !== productId)),
      clear: () => setLines([]),
      applyCoupon: (code) => {
        const next = code.trim().toUpperCase();
        if (!COUPONS[next]) return "Unknown coupon";
        setCoupon(next);
        return COUPONS[next].label;
      },
      login: (next) => setAccount(next),
      logout: () => setAccount(null),
    }),
    [lines, coupon, account],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart needs CartProvider");
  return ctx;
}

export function cartItems(lines: CartLine[]): { product: StoreProduct; qty: number; lineTotal: number }[] {
  return lines
    .map((line) => {
      const product = PRODUCTS.find((p) => p.id === line.productId);
      if (!product) return null;
      return { product, qty: line.qty, lineTotal: product.price * line.qty };
    })
    .filter((row): row is { product: StoreProduct; qty: number; lineTotal: number } => Boolean(row));
}

export function cartTotals(lines: CartLine[], coupon: string) {
  const items = cartItems(lines);
  const subtotal = items.reduce((sum, row) => sum + row.lineTotal, 0);
  const offer = COUPONS[coupon];
  const discount = offer ? Math.round((subtotal * offer.percent) / 100) : 0;
  return { items, subtotal, discount, total: Math.max(0, subtotal - discount), offer };
}
