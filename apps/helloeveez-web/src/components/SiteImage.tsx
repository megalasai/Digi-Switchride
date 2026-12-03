import { asset } from "@/lib/site";

type Props = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
};

export function SiteImage({ src, alt, className = "", fill, width, height, priority }: Props) {
  return (
    <img
      src={asset(src)}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={fill ? `absolute inset-0 h-full w-full object-cover ${className}` : className}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
