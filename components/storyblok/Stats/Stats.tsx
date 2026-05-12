import { storyblokEditable } from "@storyblok/react/rsc";

import { BlockHeader } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

import type { StatsProps } from "./Stats.types";

export default function Stats({ blok }: StatsProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="space-y-grid">
        <BlockHeader align="center" eyebrow={blok.eyebrow} title={blok.title} />

        {Boolean(blok.stats?.length) && (
          <div className="grid gap-grid md:grid-cols-2 lg:grid-cols-4">
            {blok.stats?.map((stat) => (
              <div
                className="space-y-small rounded-xl border border-border bg-secondary/50 p-card text-center"
                key={stat._uid}
              >
                {stat.value && (
                  <Heading as="p" variant="h2" className="text-primary">
                    {stat.value}
                  </Heading>
                )}

                {stat.label && (
                  <p className="font-semibold text-foreground">{stat.label}</p>
                )}

                {stat.description && (
                  <p className="text-small text-muted-foreground">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
