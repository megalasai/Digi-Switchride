import { SiteImage } from "@/components/SiteImage";

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <SiteImage src={src} alt={alt} fill className="object-cover" priority={priority} />
    </div>
  );
}

export function PageBanner({ title, subtitle, crumb }: { title: string; subtitle: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden py-12 text-white sm:py-20">
      <SiteImage src="/images/earth.jpg" alt="" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-green-950/70" />
      <div className="relative mx-auto max-w-6xl px-4">
        <p className="text-sm text-white/70">Home / {crumb}</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
