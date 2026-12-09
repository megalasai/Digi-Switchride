import { AppLink as Link } from "@/components/AppLink";
import { SupportLinks } from "@/components/SupportLinks";
import { SITE } from "@/lib/site";

export default function PaySuccessPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Payment received</h1>
      <p className="mt-4 text-slate-600">
        Thank you. After UPI payment to {SITE.upiId}, helloeveez will share your vehicle or dispatch details.
      </p>
      <SupportLinks className="mt-6" />
      <Link href="/" className="btn-green mt-8">Back to home</Link>
    </section>
  );
}
