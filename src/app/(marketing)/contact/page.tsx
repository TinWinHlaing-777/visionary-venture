import { ContactSection } from "@/features/contact/components/ContactSection";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Contact", "/contact");

export default function ContactPage() {
  return <ContactSection />;
}
