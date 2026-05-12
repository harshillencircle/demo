import type { SbReactComponentsMap } from "@storyblok/react/rsc";

import Cards from "@/components/storyblok/Cards";
import CTA from "@/components/storyblok/CTA";
import FAQ from "@/components/storyblok/FAQ";
import FeatureGrid from "@/components/storyblok/FeatureGrid";
import Hero from "@/components/storyblok/Hero";
import MediaSection from "@/components/storyblok/MediaSection";
import { MissingBlock } from "@/components/storyblok/blocks/missing-block";
import Page from "@/components/storyblok/Page";
import RichText from "@/components/storyblok/RichText";
import Stats from "@/components/storyblok/Stats";
import Testimonials from "@/components/storyblok/Testimonials";

export const storyblokComponents = {
  page: Page,
  hero: Hero,
  cta: CTA,
  feature_grid: FeatureGrid,
  rich_text: RichText,
  cards: Cards,
  testimonials: Testimonials,
  faq: FAQ,
  stats: Stats,
  media_section: MediaSection,
} satisfies SbReactComponentsMap;

export { MissingBlock };
