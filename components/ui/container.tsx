import { cn } from "@/lib/utils/cn";
import { DESIGN } from "@/constants/design";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-container lg:px-container-lg",
        className,
      )}
      style={{ maxWidth: DESIGN.container.max }}
    >
      {children}
    </div>
  );
}
