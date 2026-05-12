import Link from "next/link";

import { Button } from "@/components/ui/button";
import { resolveStoryblokLink } from "@/lib/storyblok/links";
import type { StoryblokButton } from "@/types/storyblok";

type StoryblokButtonsProps = {
  buttons?: StoryblokButton[];
};

export function StoryblokButtons({ buttons }: StoryblokButtonsProps) {
  const validButtons = buttons?.filter(
    (button) => button.label && resolveStoryblokLink(button.link),
  );

  if (!validButtons?.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-small">
      {validButtons.map((button) => {
        const href = resolveStoryblokLink(button.link);

        if (!href || !button.label) {
          return null;
        }

        return (
          <Button
            asChild
            key={`${button.label}-${href}`}
            size="lg"
            variant={button.variant ?? "primary"}
          >
            <Link href={href}>{button.label}</Link>
          </Button>
        );
      })}
    </div>
  );
}
