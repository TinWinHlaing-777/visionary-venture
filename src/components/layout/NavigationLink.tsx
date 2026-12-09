"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import styles from "@/components/layout/NavigationLink.module.css";

type NavigationLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function NavigationLink({
  href,
  className,
  children,
  ...props
}: NavigationLinkProps) {
  const pathname = usePathname();
  const current =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      {...props}
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "relative inline-flex min-h-11 items-center text-base text-charcoal transition-colors hover:text-black focus-visible:text-black aria-[current=page]:text-black",
        styles.link,
        className,
      )}
    >
      {children}
    </Link>
  );
}
