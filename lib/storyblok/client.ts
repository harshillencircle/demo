import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";

import { MissingBlock, storyblokComponents } from "@/lib/storyblok/components";

const accessToken =
  process.env.STORYBLOK_ACCESS_TOKEN ||
  process.env.NEXT_PUBLIC_SB_PREVIEW_ACCESS_TOKEN ||
  process.env.NEXT_PUBLIC_SB_PUBLIC_TOKEN;

export const getStoryblokApi = storyblokInit({
  accessToken,
  apiOptions: {
    region: process.env.STORYBLOK_REGION || "eu",
  },
  components: storyblokComponents,
  customFallbackComponent: MissingBlock,
  enableFallbackComponent: true,
  use: [apiPlugin],
});

export function hasStoryblokToken() {
  return Boolean(accessToken);
}
