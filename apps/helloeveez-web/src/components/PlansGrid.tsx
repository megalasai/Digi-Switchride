import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";
import { fetchPublicPlans } from "@/lib/api";
import { planPhoto, PublicPlan, SITE } from "@/lib/site";

function formatInr(amount: number) {
  if (!amount) return "Custom";
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function PlanCards({ plans, highlight }: { plans: PublicPlan[]; highlight?: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {plans.map((plan) => (
        <article
          key={plan.id}
          className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm ${
            highlight && plan.id === highlight ? "border-green-500 ring-2 ring-green-200" : "border-green-100"
          }`}
        >
          <div className="relative h-40 bg-green-50">
            <SiteImage src={planPhoto(plan)} alt={plan.name} fill className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-600">{plan.billingFrequency}</p>
            <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
            <p className="mt-3 text-3xl font-extrabold text-green-800">{formatInr(plan.charges)}</p>
            <p className="text-sm text-slate-500">{plan.durationDays} day{plan.durationDays === 1 ? "" : "s"} · {SITE.city}</p>
            {plan.eligibility ? <p className="mt-3 text-sm text-slate-600">{plan.eligibility}</p> : null}
            {plan.terms ? <p className="mt-2 text-sm text-slate-500">{plan.terms}</p> : null}
            <Link href={`/book?plan=${encodeURIComponent(plan.id)}`} className="btn-green mt-6 justify-center">
              {plan.charges ? "Book & Pay" : "Get a quote"}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export async function PlansSection() {
  const plans = await fetchPublicPlans();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Available plans</p>
      <h2 className="mt-2 text-4xl font-bold">Daily, weekly and monthly rentals</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        Bike photos, price list and plans for Bengaluru from {SITE.origin}. Fleet pricing is quoted by helloeveez.
      </p>
      <div className="mt-10">
        <PlanCards plans={plans} />
      </div>
    </section>
  );
}
