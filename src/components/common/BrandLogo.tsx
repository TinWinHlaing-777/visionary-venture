import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  tone?: "default" | "inverse";
}

export function BrandLogo({ className, tone = "default" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex w-fit items-center gap-[clamp(0.75rem,0.8vw,1.5rem)] text-lg font-semibold tracking-[-0.045em] whitespace-nowrap sm:text-xl 2xl:text-[clamp(1.25rem,1.2vw,2.125rem)]",
        tone === "inverse" && "text-white",
        className,
      )}
    >
      <span
        className={cn(
          "relative flex size-10 shrink-0 items-center justify-center overflow-hidden border border-charcoal bg-white 2xl:size-[clamp(2.5rem,2.55vw,4.5rem)]",
          tone === "inverse" && "border-white/70 bg-black",
        )}
      >
        <Image
          src="/images/brand/visionary-venture-logo-on-white.png"
          alt=""
          width={500}
          height={500}
          sizes="(min-width: 1536px) 130px, 72px"
          preload
          className={cn(
            "absolute size-[220%] max-w-none translate-x-[3%] translate-y-[0.5%] object-cover",
            tone === "inverse" && "invert",
          )}
        />
      </span>
      <span>{siteConfig.name}</span>
    </Link>
  );
}
