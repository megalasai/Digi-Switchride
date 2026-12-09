"use client";

import { FormEvent, useState } from "react";
import { submitWebsiteKyc } from "@/lib/api";

const DOCS = [
  { type: "Aadhaar", label: "Aadhaar", number: true, required: true },
  { type: "PAN", label: "PAN", number: true, required: true },
  { type: "DrivingLicence", label: "Driving licence", number: true, required: true },
  { type: "Selfie", label: "Selfie", number: false, required: false },
] as const;

async function fileToDataUrl(file: File) {
  if (file.size > 1_500_000) {
    throw new Error(`${file.name} is too large. Use a file under 1.5 MB.`);
  }
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

export function WebsiteKycForm({ bookingId, phone }: { bookingId: string; phone: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setDone("");
    const form = event.currentTarget;
    setLoading(true);
    try {
      const documents: { documentType: string; documentNumber?: string; blobUrl: string }[] = [];
      for (const doc of DOCS) {
        const fileInput = form.elements.namedItem(`${doc.type}File`) as HTMLInputElement | null;
        const file = fileInput?.files?.[0];
        if (!file) {
          if (doc.required) throw new Error(`Upload ${doc.label}`);
          continue;
        }
        const blobUrl = await fileToDataUrl(file);
        const numberInput = form.elements.namedItem(`${doc.type}Number`) as HTMLInputElement | null;
        documents.push({
          documentType: doc.type,
          documentNumber: numberInput?.value.trim() || undefined,
          blobUrl,
        });
      }
      const result = await submitWebsiteKyc(bookingId, phone, documents);
      setDone(result.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit KYC");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-green-100 bg-white p-6 text-left shadow-sm">
        <p className="text-sm font-semibold text-green-800">{done}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-green-100 bg-white p-6 text-left shadow-sm">
      <div>
        <p className="text-sm font-semibold text-green-950">Upload KYC and submit request</p>
        <p className="mt-1 text-xs text-slate-500">
          After payment, upload Aadhaar, PAN and driving licence. Selfie is optional. Then submit the booking request.
        </p>
      </div>
      {DOCS.map((doc) => (
        <div key={doc.type} className="grid gap-2 sm:grid-cols-2">
          {doc.number ? (
            <label className="grid gap-1 text-sm">
              {doc.label} number
              <input
                name={`${doc.type}Number`}
                required={doc.required}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
            </label>
          ) : (
            <div />
          )}
          <label className="grid gap-1 text-sm">
            {doc.label} photo
            <input
              name={`${doc.type}File`}
              type="file"
              accept="image/*,.pdf"
              required={doc.required}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
        </div>
      ))}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button disabled={loading} className="btn-green justify-center disabled:opacity-60">
        {loading ? "Submitting request…" : "Submit booking request"}
      </button>
    </form>
  );
}
