import { AppLink as Link } from "@/components/AppLink";
import { SupportLinks } from "@/components/SupportLinks";

export default function PayFailedPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Payment not completed</h1>
      <p className="mt-4 text-slate-600">
        PayU did not complete this payment. Try again from Book EV or the store, or reach helloeveez if you need help.
      </p>
      <SupportLinks className="mt-6" />
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/book" className="btn-green">Book EV</Link>
        <Link href="/store" className="rounded-full bg-green-950 px-6 py-3 font-semibold text-white">Store</Link>
      </div>
    </section>
  );
}
