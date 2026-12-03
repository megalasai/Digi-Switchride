import type { Metadata } from "next";
import { PageBanner } from "@/components/Photo";
import { StoreCatalog } from "@/components/StoreCatalog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "EV Store" };

export default function StorePage() {
  return (
    <div>
      <PageBanner
        title="helloeveez online EV store"
        subtitle={`Electric scooters, spare parts, chargers, batteries and helmets for ${SITE.city}. Prices and specifications from ${SITE.origin}.`}
        crumb="Store"
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <StoreCatalog />
      </section>
    </div>
  );
}
