import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function MainContainer({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-content px-gutter", className)}
      {...props}
    />
  );
}
