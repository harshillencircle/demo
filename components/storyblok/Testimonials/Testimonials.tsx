import Image from "next/image";
import { storyblokEditable } from "@storyblok/react/rsc";

import { BlockHeader } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { TestimonialsProps } from "./Testimonials.types";

export default function Testimonials({ blok }: TestimonialsProps) {
  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="space-y-grid">
        <BlockHeader align="center" eyebrow={blok.eyebrow} title={blok.title} />

        {Boolean(blok.testimonials?.length) && (
          <div className="grid gap-grid lg:grid-cols-3">
            {blok.testimonials?.map((testimonial) => (
              <figure
                className="space-y-card rounded-xl border border-border bg-secondary/50 p-card"
                key={testimonial._uid}
              >
                {testimonial.quote && (
                  <blockquote className="text-body-large text-foreground">
                    “{testimonial.quote}”
                  </blockquote>
                )}

                <figcaption className="flex items-center gap-small">
                  {testimonial.avatar?.filename && (
                    <div className="relative size-12 overflow-hidden rounded-full bg-muted">
                      <Image
                        alt={testimonial.avatar.alt || testimonial.name || ""}
                        className="object-cover"
                        fill
                        sizes="48px"
                        src={testimonial.avatar.filename}
                      />
                    </div>
                  )}

                  <div>
                    {testimonial.name && (
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                    )}
                    {testimonial.role && (
                      <p className="text-small text-muted-foreground">
                        {testimonial.role}
                      </p>
                    )}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
