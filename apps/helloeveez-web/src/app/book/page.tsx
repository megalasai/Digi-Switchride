import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";

export const metadata: Metadata = { title: "Book an EV" };

export default function BookPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm text-white/70">Home / Book</p>
          <h1 className="mt-3 text-4xl font-semibold">Book your EV</h1>
          <p className="mt-2 max-w-2xl text-white/75">
            This form creates a booking request in the MoventraX / DigiSwitchride operations console for Hello EV.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-16">
        <BookForm />
      </section>
    </div>
  );
}
