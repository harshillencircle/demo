import type { SbReactComponentsMap } from "@storyblok/react/rsc";

import { HeroBlock } from "@/components/storyblok/blocks/hero-block";
import { MissingBlock } from "@/components/storyblok/blocks/missing-block";
import { PageBlock } from "@/components/storyblok/blocks/page-block";

export const storyblokComponents = {
  page: PageBlock,
  hero: HeroBlock,
} satisfies SbReactComponentsMap;

export { MissingBlock };
