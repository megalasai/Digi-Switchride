"use client";

import { useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { confirmWebsitePayment } from "@/lib/api";
import { SITE, upiPayHref } from "@/lib/site";

export function UpiPay({
  amount,
  note,
  bookingId,
  phone,
  onPaid,
}: {
  amount?: number;
  note?: string;
  bookingId?: string;
  phone?: string;
  onPaid?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmMsg, setConfirmMsg] = useState("");
  const payHref = upiPayHref(amount, note);

  async function copyId() {
    try {
      await navigator.clipboard.writeText(SITE.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-3 rounded-3xl border border-green-100 bg-white p-4 text-center shadow-sm sm:gap-4 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Pay with UPI</p>
      <h3 className="text-xl font-bold text-green-950">{SITE.upiName}</h3>
      {amount ? <p className="text-2xl font-extrabold text-green-800">₹{amount.toLocaleString("en-IN")}</p> : null}
      <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 sm:max-w-xs sm:p-3">
        <SiteImage src="/images/upi-qr.jpg" alt="Helloeveez UPI QR" className="h-auto w-full" />
      </div>
      <p className="font-mono text-sm font-semibold text-green-950">{SITE.upiId}</p>
      <p className="text-sm text-slate-600">Scan this QR with Google Pay, PhonePe, Paytm or Navi, or pay to the UPI ID.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={copyId} className="rounded-full border border-green-200 px-4 py-2 text-sm font-semibold text-green-900">
          {copied ? "UPI ID copied" : "Copy UPI ID"}
        </button>
        <a href={payHref} className="btn-green">
          Open UPI app
        </a>
      </div>
      {bookingId && phone ? (
        <div className="grid gap-2">
          <button
            type="button"
            disabled={confirming}
            onClick={async () => {
              setConfirming(true);
              setConfirmMsg("");
              try {
                const result = await confirmWebsitePayment(bookingId, phone);
                setConfirmMsg(result.message);
                onPaid?.();
              } catch (err) {
                setConfirmMsg(err instanceof Error ? err.message : "Could not send WhatsApp");
              } finally {
                setConfirming(false);
              }
            }}
            className="rounded-full bg-green-950 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {confirming ? "Confirming payment…" : "I have paid — send WhatsApp"}
          </button>
          {confirmMsg ? <p className="text-sm text-green-800">{confirmMsg}</p> : (
            <p className="text-xs text-slate-500">After you pay, tap this so we send the booking confirmation on WhatsApp.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
