import {
  Children,
  cloneElement,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg" | "icon";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:ring-primary/40",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-muted focus-visible:ring-muted-foreground/30",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-muted focus-visible:ring-muted-foreground/30",
  ghost:
    "bg-transparent text-foreground hover:bg-muted focus-visible:ring-muted-foreground/30",
  link: "h-auto rounded-none p-0 text-primary underline-offset-4 hover:underline focus-visible:ring-primary/30",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 gap-2 px-3 text-sm",
  md: "h-11 gap-2.5 px-5 text-base",
  lg: "h-12 gap-3 px-6 text-lg",
  icon: "size-10 p-0",
};

type ButtonProps = {
  asChild?: boolean;
  children?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  asChild = false,
  children,
  className,
  disabled,
  iconLeft,
  iconRight,
  isLoading = false,
  loadingText,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const buttonClassName = cn(
    "inline-flex shrink-0 items-center justify-center rounded-lg font-semibold transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55",
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );
  const renderContent = (contentChildren: ReactNode) => {
    const hasVisibleContent = Boolean(contentChildren || loadingText);

    return (
      <>
        {isLoading ? (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        ) : (
          iconLeft && (
            <span aria-hidden="true" className="inline-flex shrink-0">
              {iconLeft}
            </span>
          )
        )}

        {hasVisibleContent && (
          <span>
            {isLoading ? loadingText || contentChildren : contentChildren}
          </span>
        )}

        {!isLoading && iconRight && (
          <span aria-hidden="true" className="inline-flex shrink-0">
            {iconRight}
          </span>
        )}
      </>
    );
  };

  if (asChild) {
    const child = Children.only(children);

    if (!isValidElement(child)) {
      return null;
    }

    const childElement = child as ReactElement<{
      "aria-disabled"?: boolean;
      "aria-busy"?: boolean;
      children?: ReactNode;
      className?: string;
      tabIndex?: number;
    }>;

    return cloneElement(childElement, {
      "aria-busy": isLoading || undefined,
      "aria-disabled": isDisabled || undefined,
      className: cn(buttonClassName, childElement.props.className),
      tabIndex: isDisabled ? -1 : childElement.props.tabIndex,
      children: renderContent(childElement.props.children),
    });
  }

  return (
    <button
      aria-busy={isLoading || undefined}
      className={buttonClassName}
      disabled={isDisabled}
      type={type}
      {...props}
    >
      {renderContent(children)}
    </button>
  );
}
