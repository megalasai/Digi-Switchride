import Image from "next/image";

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
      <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" priority={priority} />
    </div>
  );
}

export function PageBanner({ title, subtitle, crumb }: { title: string; subtitle: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden py-20 text-white">
      <Image src="/images/earth.jpg" alt="" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-green-950/70" />
      <div className="relative mx-auto max-w-6xl px-4">
        <p className="text-sm text-white/70">Home / {crumb}</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/85">{subtitle}</p>
      </div>
    </section>
  );
}
