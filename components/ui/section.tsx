import { cn } from "@/lib/utils/cn";

export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-section", className)}>
      {children}
    </section>
  );
}
