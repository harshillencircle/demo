import Image from "next/image";
import Link from "next/link";
import { storyblokEditable } from "@storyblok/react/rsc";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { resolveStoryblokLink } from "@/lib/storyblok/links";
import type { HeroBlok } from "@/types/storyblok";

type HeroBlockProps = {
  blok: HeroBlok;
};

export function HeroBlock({ blok }: HeroBlockProps) {
  const hasImage = Boolean(blok.image?.filename);

  return (
    <Section {...storyblokEditable(blok)}>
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

          {blok.description && (
            <p className="text-body-large text-muted-foreground">
              {blok.description}
            </p>
          )}

          {Boolean(blok.buttons?.length) && (
            <div className="flex flex-wrap gap-small">
              {blok.buttons?.map((button) => {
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
          )}
        </div>

        {hasImage && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary">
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
