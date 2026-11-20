import type { ComponentPropsWithoutRef } from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { cn } from "@/lib/utils";

interface SectionContainerProps extends ComponentPropsWithoutRef<"section"> {
  surface?: "default" | "inverse";
  spacing?: "default" | "compact";
}

export function SectionContainer({
  children,
  className,
  surface = "default",
  spacing = "default",
  ...props
}: SectionContainerProps) {
  return (
    <section
      className={cn(
        surface === "inverse" && "surface-inverse",
        spacing === "default" ? "py-section" : "py-12",
        className,
      )}
      {...props}
    >
      <MainContainer>{children}</MainContainer>
    </section>
  );
}
