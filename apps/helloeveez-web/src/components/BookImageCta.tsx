import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";

export function BookImageCta({
  href = "/book",
  label = "Book EV",
  className = "",
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-[1.5rem] shadow-lg shadow-green-950/20 ${className}`}
    >
      <SiteImage
        src="/images/scooter.png"
        alt={label}
        width={640}
        height={360}
        className="h-40 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-48"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/25 to-transparent" />
      <span className="absolute inset-x-4 bottom-4 inline-flex items-center justify-center rounded-full bg-green-500 px-5 py-3 text-center text-sm font-bold text-green-950 shadow-md sm:text-base">
        {label}
      </span>
    </Link>
  );
}
