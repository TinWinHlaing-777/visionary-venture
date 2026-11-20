"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactInput,
} from "@/features/contact/schemas/contact.schema";
import { contactContent } from "@/content/contact";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const { register } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });
  return (
    <form
      aria-label="Contact form preview"
      aria-describedby="contact-status"
      onSubmit={(event) => event.preventDefault()}
      className="max-w-xl"
    >
      <fieldset disabled className="space-y-6">
        <legend className="sr-only">
          Provisional contact fields, submission disabled
        </legend>
        <div className="space-y-2">
          <Label htmlFor="contact-name">{contactContent.fields.name}</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            maxLength={100}
            {...register("name")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">{contactContent.fields.email}</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            {...register("email")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-subject">
            {contactContent.fields.subject}
          </Label>
          <Input
            id="contact-subject"
            maxLength={150}
            {...register("subject")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-message">
            {contactContent.fields.message}
          </Label>
          <Textarea
            id="contact-message"
            rows={6}
            maxLength={5000}
            {...register("message")}
          />
        </div>
        <Button type="submit" disabled>
          {contactContent.submitLabel}
        </Button>
      </fieldset>
    </form>
  );
}
