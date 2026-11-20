import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  alignment?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  description,
  alignment = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        alignment === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-sm font-medium tracking-widest uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-heading font-medium tracking-tight">{title}</h2>
      {description && (
        <p className="max-w-prose text-lg text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
