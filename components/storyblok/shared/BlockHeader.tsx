import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils/cn";

type BlockHeaderProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function BlockHeader({
  align = "left",
  className,
  description,
  eyebrow,
  title,
}: BlockHeaderProps) {
  if (!eyebrow && !title && !description) {
    return null;
  }

  return (
    <div
      className={cn(
        "max-w-content space-y-small",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-small font-semibold uppercase tracking-wide text-primary">
          {eyebrow}
        </p>
      )}

      {title && <Heading as="h2">{title}</Heading>}

      {description && (
        <p className="text-body-large text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
