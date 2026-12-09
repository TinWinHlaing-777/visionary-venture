import type { NavigationItem } from "@/types/navigation";

/** Header labels and order match the supplied navigation reference. */
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

export const businessCta = {
  label: "Discuss Your Business",
  href: "/contact",
} as const;
