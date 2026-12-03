import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";
import { pagePath } from "@/lib/site";

type Props = LinkProps & {
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
};

export function AppLink({ href, ...rest }: Props) {
  const mapped = typeof href === "string" ? pagePath(href) : href;
  return <Link href={mapped} {...rest} />;
}
