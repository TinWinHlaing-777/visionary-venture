import { ContactForm } from "@/features/contact/components/ContactForm";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { contactContent } from "@/content/contact";

export function ContactSection() {
  return (
    <SectionContainer>
      <h1 className="text-display font-medium tracking-tight">
        {contactContent.title}
      </h1>
      <p
        id="contact-status"
        role="status"
        className="mt-6 mb-10 max-w-prose text-muted-foreground"
      >
        {contactContent.notice}
      </p>
      <ContactForm />
    </SectionContainer>
  );
}
