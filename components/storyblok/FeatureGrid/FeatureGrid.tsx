import { storyblokEditable } from "@storyblok/react/rsc";

import { BlockHeader } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

import type { FeatureGridProps } from "./FeatureGrid.types";

export default function FeatureGrid({ blok }: FeatureGridProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="space-y-grid">
        <BlockHeader
          align="center"
          description={blok.description}
          eyebrow={blok.eyebrow}
          title={blok.title}
        />

        {Boolean(blok.features?.length) && (
          <div className="grid gap-grid md:grid-cols-2 lg:grid-cols-3">
            {blok.features?.map((feature) => (
              <article
                className="space-y-small rounded-xl border border-border bg-secondary/50 p-card"
                key={feature._uid}
              >
                {feature.title && (
                  <Heading as="h3" variant="h4">
                    {feature.title}
                  </Heading>
                )}

                {feature.description && (
                  <p className="text-body text-muted-foreground">
                    {feature.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
