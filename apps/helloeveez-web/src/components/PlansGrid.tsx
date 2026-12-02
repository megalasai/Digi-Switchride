import Link from "next/link";
import { fetchPublicPlans } from "@/lib/api";
import { PublicPlan } from "@/lib/site";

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
          className={`flex flex-col rounded-3xl border bg-white p-6 shadow-sm ${
            highlight && plan.id === highlight ? "border-green-500 ring-2 ring-green-200" : "border-green-100"
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-green-600">{plan.billingFrequency}</p>
          <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
          <p className="mt-3 text-3xl font-extrabold text-green-800">{formatInr(plan.charges)}</p>
          <p className="text-sm text-slate-500">{plan.durationDays} day{plan.durationDays === 1 ? "" : "s"}</p>
          {plan.eligibility ? <p className="mt-3 text-sm text-slate-600">{plan.eligibility}</p> : null}
          {plan.terms ? <p className="mt-2 text-sm text-slate-500">{plan.terms}</p> : null}
          <Link href={`/book?plan=${encodeURIComponent(plan.id)}`} className="btn-green mt-6 justify-center">
            Choose this plan
          </Link>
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
      <h2 className="mt-2 text-4xl font-bold">Pick a helloeveez rental plan</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        Daily, weekly, monthly and fleet options. Live prices come from MoventraX when the helloeveez tenant has published plans.
      </p>
      <div className="mt-10">
        <PlanCards plans={plans} />
      </div>
    </section>
  );
}
