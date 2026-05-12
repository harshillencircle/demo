import Image from "next/image";
import { storyblokEditable } from "@storyblok/react/rsc";

import { StoryblokButtons } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils/cn";

import type { MediaSectionProps } from "./MediaSection.types";

export default function MediaSection({ blok }: MediaSectionProps) {
  const mediaFirst = blok.image_position === "left";

  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="grid items-center gap-grid lg:grid-cols-2">
        {blok.image?.filename && (
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary",
              !mediaFirst && "lg:order-2",
            )}
          >
            <Image
              alt={blok.image.alt || blok.image.name || ""}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={blok.image.filename}
            />
          </div>
        )}

        <div className="space-y-card">
          {blok.eyebrow && (
            <p className="text-small font-semibold uppercase tracking-wide text-primary">
              {blok.eyebrow}
            </p>
          )}

          {blok.title && <Heading as="h2">{blok.title}</Heading>}

          {blok.description && (
            <p className="text-body-large text-muted-foreground">
              {blok.description}
            </p>
          )}

          <StoryblokButtons buttons={blok.buttons} />
        </div>
      </Container>
    </Section>
  );
}
