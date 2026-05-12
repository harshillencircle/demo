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
};

export type HeroBlok = StoryblokBaseBlok<"hero"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttons?: StoryblokButton[];
  image?: StoryblokAsset;
};

export type StoryblokBlok = PageBlok | HeroBlok | StoryblokBaseBlok<string>;

export type StoryblokStory = ISbStoryData<PageBlok>;
