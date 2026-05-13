import type { ISbStoryData, SbBlokData } from "@storyblok/react/rsc";

export type StoryblokVersion = "draft" | "published";

export type StoryblokLink = {
  cached_url?: string;
  linktype?: "story" | "url" | "asset" | "email";
  url?: string;
};

export type StoryblokButton = {
  label?: string;
  link?: StoryblokLink;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
};

export type StoryblokAsset = {
  alt?: string;
  filename?: string;
  name?: string;
};

export type StoryblokBaseBlok<TComponent extends string> = SbBlokData & {
  _uid: string;
  component: TComponent;
};

export type PageBlok = StoryblokBaseBlok<"page"> & {
  body?: StoryblokBlok[];
  canonical_url?: string;
  meta_description?: string;
  meta_title?: string;
  no_index?: boolean;
  og_description?: string;
  og_image?: StoryblokAsset;
  og_title?: string;
  seo_description?: string;
  seo_title?: string;
  title?: string;
};

export type HeroBlok = StoryblokBaseBlok<"hero"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  subtitle?: string;
  buttons?: StoryblokButton[];
  button_label?: string;
  button_link?: StoryblokLink;
  image?: StoryblokAsset;
  theme?: "dark" | "light";
};

export type CTABlok = StoryblokBaseBlok<"cta"> & {
  title?: string;
  description?: string;
  buttons?: StoryblokButton[];
};

export type FeatureItemBlok = StoryblokBaseBlok<"feature_item"> & {
  title?: string;
  description?: string;
};

export type FeatureGridBlok = StoryblokBaseBlok<"feature_grid"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: FeatureItemBlok[];
};

export type RichTextBlok = StoryblokBaseBlok<"rich_text"> & {
  content?: unknown;
};

export type CardItemBlok = StoryblokBaseBlok<"card_item"> & {
  title?: string;
  description?: string;
  image?: StoryblokAsset;
  link?: StoryblokLink;
};

export type CardsBlok = StoryblokBaseBlok<"cards"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  cards?: CardItemBlok[];
};

export type TestimonialItemBlok = StoryblokBaseBlok<"testimonial_item"> & {
  quote?: string;
  name?: string;
  role?: string;
  avatar?: StoryblokAsset;
};

export type TestimonialsBlok = StoryblokBaseBlok<"testimonials"> & {
  eyebrow?: string;
  title?: string;
  testimonials?: TestimonialItemBlok[];
};

export type FAQItemBlok = StoryblokBaseBlok<"faq_item"> & {
  question?: string;
  answer?: string;
};

export type FAQBlok = StoryblokBaseBlok<"faq"> & {
  eyebrow?: string;
  title?: string;
  items?: FAQItemBlok[];
};

export type StatItemBlok = StoryblokBaseBlok<"stat_item"> & {
  value?: string;
  label?: string;
  description?: string;
};

export type StatsBlok = StoryblokBaseBlok<"stats"> & {
  eyebrow?: string;
  title?: string;
  stats?: StatItemBlok[];
};

export type MediaSectionBlok = StoryblokBaseBlok<"media_section"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: StoryblokAsset;
  image_position?: "left" | "right";
  buttons?: StoryblokButton[];
};

export type StoryblokBlok =
  | PageBlok
  | HeroBlok
  | CTABlok
  | FeatureGridBlok
  | RichTextBlok
  | CardsBlok
  | TestimonialsBlok
  | FAQBlok
  | StatsBlok
  | MediaSectionBlok
  | StoryblokBaseBlok<string>;

export type StoryblokStory = ISbStoryData<PageBlok>;
