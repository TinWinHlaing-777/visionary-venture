"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NavigationLink } from "@/components/layout/NavigationLink";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { businessCta, navigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function MobileNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            className="[&_svg]:size-5"
          >
            <Menu aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Explore Visionary Venture</SheetDescription>
          <nav aria-label="Mobile navigation">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <SheetClose asChild>
                    <NavigationLink
                      href={item.href}
                      className="flex w-fit text-lg"
                    >
                      {item.label}
                    </NavigationLink>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>
          <SheetClose asChild>
            <Link
              href={businessCta.href}
              className={cn(
                buttonVariants(),
                "mt-auto min-h-12 rounded-[2px] bg-charcoal text-white hover:bg-dark-gray",
              )}
            >
              {businessCta.label}
            </Link>
          </SheetClose>
        </SheetContent>
      </Sheet>
    </div>
  );
}
