import Image from "next/image";
import { storyblokEditable } from "@storyblok/react/rsc";

import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { StoryblokButtons } from "@/components/storyblok/shared";
import type { StoryblokButton } from "@/types/storyblok";
import { cn } from "@/lib/utils/cn";

import type { HeroProps } from "./Hero.types";

export default function Hero({ blok }: HeroProps) {
  const hasImage = Boolean(blok.image?.filename);
  const description = blok.description || blok.subtitle;
  const buttons: StoryblokButton[] =
    blok.buttons?.length || !blok.button_label
      ? (blok.buttons ?? [])
      : [
          {
            label: blok.button_label,
            link: blok.button_link,
            variant: "primary",
          },
        ];
  const isLight = blok.theme === "light";

  return (
    <Section
      className={cn(
        "overflow-hidden",
        isLight ? "bg-foreground text-background" : "bg-background",
      )}
      {...storyblokEditable(blok)}
    >
      <Container className="grid items-center gap-grid lg:grid-cols-2">
        <div className="max-w-content space-y-card">
          {blok.eyebrow && (
            <p className="text-small font-semibold uppercase tracking-wide text-primary">
              {blok.eyebrow}
            </p>
          )}

          {blok.title && (
            <Heading as="h1" variant="hero">
              {blok.title}
            </Heading>
          )}

          {description && (
            <p
              className={cn(
                "text-body-large",
                isLight ? "text-background/70" : "text-muted-foreground",
              )}
            >
              {description}
            </p>
          )}

          <StoryblokButtons buttons={buttons} />
        </div>

        {hasImage && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary shadow-2xl">
            <Image
              alt={blok.image?.alt || blok.image?.name || ""}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={blok.image?.filename ?? ""}
            />
          </div>
        )}
      </Container>
    </Section>
  );
}
