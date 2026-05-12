import Image from "next/image";
import Link from "next/link";
import { storyblokEditable } from "@storyblok/react/rsc";

import { BlockHeader } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { resolveStoryblokLink } from "@/lib/storyblok/links";

import type { CardsProps } from "./Cards.types";

export default function Cards({ blok }: CardsProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="space-y-grid">
        <BlockHeader
          description={blok.description}
          eyebrow={blok.eyebrow}
          title={blok.title}
        />

        {Boolean(blok.cards?.length) && (
          <div className="grid gap-grid md:grid-cols-2 lg:grid-cols-3">
            {blok.cards?.map((card) => {
              const href = resolveStoryblokLink(card.link);
              const content = (
                <article className="h-full overflow-hidden rounded-xl border border-border bg-secondary/50">
                  {card.image?.filename && (
                    <div className="relative aspect-[16/10] bg-muted">
                      <Image
                        alt={card.image.alt || card.image.name || ""}
                        className="object-cover"
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        src={card.image.filename}
                      />
                    </div>
                  )}

                  <div className="space-y-small p-card">
                    {card.title && (
                      <Heading as="h3" variant="h4">
                        {card.title}
                      </Heading>
                    )}

                    {card.description && (
                      <p className="text-body text-muted-foreground">
                        {card.description}
                      </p>
                    )}
                  </div>
                </article>
              );

              return href ? (
                <Link className="block" href={href} key={card._uid}>
                  {content}
                </Link>
              ) : (
                <div key={card._uid}>{content}</div>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
