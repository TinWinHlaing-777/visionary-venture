import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** Requires explicit intrinsic dimensions; use a dedicated sized wrapper for fill. */
type ResponsiveImageProps = Omit<
  ImageProps,
  "fill" | "width" | "height" | "sizes"
> & { width: number; height: number; sizes: string };

export function ResponsiveImage({
  className,
  alt,
  ...props
}: ResponsiveImageProps) {
  return (
    <Image alt={alt} className={cn("h-auto w-full", className)} {...props} />
  );
}
