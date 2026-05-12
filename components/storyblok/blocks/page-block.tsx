import {
  storyblokEditable,
  StoryblokServerComponent,
} from "@storyblok/react/rsc";

import type { PageBlok } from "@/types/storyblok";

type PageBlockProps = {
  blok: PageBlok;
};

export function PageBlock({ blok }: PageBlockProps) {
  return (
    <main {...storyblokEditable(blok)}>
      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </main>
  );
}
