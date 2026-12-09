import { AppLink as Link } from "@/components/AppLink";
import { SITE } from "@/lib/site";

export function SupportLinks({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-slate-600 ${className}`}>
      Questions?{" "}
      <a className="font-semibold text-green-800" href={SITE.whatsapp} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
      {" · "}
      <a className="font-semibold text-green-800" href={`tel:${SITE.phoneTel}`}>
        Call {SITE.phoneDisplay}
      </a>
      {" · "}
      <Link className="font-semibold text-green-800" href="/enquire">
        Enquiry
      </Link>
      {" · "}
      <Link className="font-semibold text-green-800" href="/contact">
        Contact us
      </Link>
    </p>
  );
}
