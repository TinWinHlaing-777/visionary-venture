"use client";

import type { ComponentProps } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  children,
  className,
  ...props
}: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fade-surface fixed inset-0 z-50 bg-black/50" />
      <Dialog.Content
        data-slot="sheet-content"
        className={cn(
          "fade-surface fixed inset-y-0 right-0 z-50 flex h-full w-[min(22rem,90vw)] flex-col gap-6 border-l bg-background p-6 shadow-lg",
          className,
        )}
        {...props}
      >
        {children}
        <Dialog.Close
          aria-label="Close navigation"
          className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-md"
        >
          <X className="size-5" aria-hidden="true" />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export function SheetTitle({
  className,
  ...props
}: ComponentProps<typeof Dialog.Title>) {
  return (
    <Dialog.Title
      className={cn("pr-12 text-lg font-semibold", className)}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof Dialog.Description>) {
  return (
    <Dialog.Description
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
