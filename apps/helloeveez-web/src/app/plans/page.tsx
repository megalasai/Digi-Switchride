import type { Metadata } from "next";
import { PageBanner } from "@/components/Photo";
import { PlansSection } from "@/components/PlansGrid";

export const metadata: Metadata = { title: "Plans" };

export default function PlansPage() {
  return (
    <div>
      <PageBanner
        title="helloeveez plans"
        subtitle="Choose daily, weekly, monthly or fleet rental. Booking sends the selected plan into MoventraX."
        crumb="Plans"
      />
      <PlansSection />
    </div>
  );
}
