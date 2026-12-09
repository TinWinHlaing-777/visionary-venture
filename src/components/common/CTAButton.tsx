import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Actions compose Button directly; navigation CTAs retain native link semantics. */
export function CTAButton({
  href,
  children,
  className,
  variant,
  size,
}: { href: string; children: ReactNode; className?: string } & VariantProps<
  typeof buttonVariants
>) {
  return (
    <Link
      data-interactive-action
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </Link>
  );
}
