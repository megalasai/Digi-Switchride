import type { Metadata } from "next";
import { PageBanner } from "@/components/Photo";
import { PlansSection } from "@/components/PlansGrid";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Plans" };

export default function PlansPage() {
  return (
    <div>
      <PageBanner
        title="helloeveez plans"
        subtitle={`Daily, weekly, monthly and fleet rental in ${SITE.city}. Book and pay with PayU on helloeveez.com.`}
        crumb="Plans"
      />
      <PlansSection />
    </div>
  );
}
