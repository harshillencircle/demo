import { storyblokEditable } from "@storyblok/react/rsc";

import { BlockHeader } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { FAQProps } from "./FAQ.types";

export default function FAQ({ blok }: FAQProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="grid gap-grid lg:grid-cols-[0.8fr_1.2fr]">
        <BlockHeader eyebrow={blok.eyebrow} title={blok.title} />

        {Boolean(blok.items?.length) && (
          <div className="space-y-small">
            {blok.items?.map((item) => (
              <details
                className="group rounded-xl border border-border bg-secondary/50 p-card"
                key={item._uid}
              >
                <summary className="cursor-pointer list-none font-semibold text-foreground">
                  {item.question}
                </summary>

                {item.answer && (
                  <p className="mt-small text-body text-muted-foreground">
                    {item.answer}
                  </p>
                )}
              </details>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
