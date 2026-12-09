import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";
import { PageBanner, Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Book an EV" };

export default function BookPage() {
  return (
    <div>
      <PageBanner
        title="Book your EV"
        subtitle="Book on this page or in the Helloeveez Android and iOS apps. For questions use WhatsApp, call, or Contact us."
        crumb="Book"
      />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 lg:grid-cols-2">
        <Photo src="/images/charging.png" alt="Book an electric scooter" className="h-[420px] rounded-[2rem]" />
        <BookForm />
      </section>
    </div>
  );
}
