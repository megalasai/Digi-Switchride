import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";
import { BookImageCta } from "@/components/BookImageCta";
import { PageBanner, Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Book an EV" };

export default function BookPage() {
  return (
    <div>
      <PageBanner
        title="Book your EV"
        subtitle="Book on this page: pay with UPI, upload KYC, then submit the request. For questions with no payment, use Enquiry."
        crumb="Book"
      />
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 sm:py-16 lg:grid-cols-2">
        <div className="grid gap-4">
          <Photo src="/images/charging.png" alt="Book an electric scooter" className="h-56 rounded-[2rem] sm:h-[420px]" />
          <BookImageCta href="#book-form" label="Book this EV" />
        </div>
        <div id="book-form">
          <BookForm />
        </div>
      </section>
    </div>
  );
}
