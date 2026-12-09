import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageBanner } from "@/components/Photo";

export const metadata: Metadata = { title: "Enquiry" };

export default function EnquirePage() {
  return (
    <div>
      <PageBanner
        title="Enquiry"
        subtitle="Ask about Helloeveez rentals, fleets or plans. No payment is required for an enquiry."
        crumb="Enquiry"
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <EnquiryForm />
      </section>
    </div>
  );
}
