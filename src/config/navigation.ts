import type { NavigationItem } from "@/types/navigation";

/** Requested route architecture; labels/order await source verification. */
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];
