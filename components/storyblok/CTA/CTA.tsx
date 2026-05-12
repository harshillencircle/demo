import { storyblokEditable } from "@storyblok/react/rsc";

import { StoryblokButtons } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

import type { CTAProps } from "./CTA.types";

export default function CTA({ blok }: CTAProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container>
        <div className="rounded-xl border border-border bg-secondary/50 p-card">
          <div className="mx-auto max-w-content space-y-card text-center">
            {blok.title && <Heading as="h2">{blok.title}</Heading>}

            {blok.description && (
              <p className="text-body-large text-muted-foreground">
                {blok.description}
              </p>
            )}

            <div className="flex justify-center">
              <StoryblokButtons buttons={blok.buttons} />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
