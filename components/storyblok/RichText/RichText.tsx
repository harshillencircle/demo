import {
  StoryblokServerRichText,
  storyblokEditable,
} from "@storyblok/react/rsc";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { RichTextProps } from "./RichText.types";

export default function RichText({ blok }: RichTextProps) {
  if (!blok.content) {
    return null;
  }

  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="max-w-content">
        <div className="space-y-card text-body leading-relaxed text-muted-foreground [&_a]:text-primary [&_h2]:text-h2 [&_h2]:font-bold [&_h3]:text-h3 [&_h3]:font-semibold [&_p]:text-body">
          <StoryblokServerRichText doc={blok.content as never} />
        </div>
      </Container>
    </Section>
  );
}
