import { draftMode } from "next/headers";
import type { ISbStoriesParams } from "@storyblok/react/rsc";

import { getStoryblokApi, hasStoryblokToken } from "@/lib/storyblok/client";
import { STORYBLOK_HOME_SLUG } from "@/lib/storyblok/preview";
import type { StoryblokStory, StoryblokVersion } from "@/types/storyblok";

export function normalizeStoryblokSlug(slug?: string[] | string) {
  if (!slug || slug.length === 0) {
    return STORYBLOK_HOME_SLUG;
  }

  if (Array.isArray(slug)) {
    return slug.join("/");
  }

  return slug;
}

export async function getStoryblokVersion(): Promise<StoryblokVersion> {
  const { isEnabled } = await draftMode();

  return isEnabled || process.env.NODE_ENV === "development"
    ? "draft"
    : "published";
}

export async function getStoryblokStory(
  slug?: string[] | string,
  params: ISbStoriesParams = {},
) {
  if (!hasStoryblokToken()) {
    return null;
  }

  const storyblokApi = getStoryblokApi();
  const version = await getStoryblokVersion();
  const normalizedSlug = normalizeStoryblokSlug(slug);

  try {
    const response = await storyblokApi.get(`cdn/stories/${normalizedSlug}`, {
      resolve_links: "url",
      version,
      ...params,
    });

    return response.data.story as StoryblokStory;
  } catch (error) {
    console.error("Failed to fetch Storyblok story", error);
    return null;
  }
}

export async function getStoryblokLinks(
  version: StoryblokVersion = "published",
) {
  if (!hasStoryblokToken()) {
    return [];
  }

  const storyblokApi = getStoryblokApi();
  try {
    const response = await storyblokApi.get("cdn/links", { version });

    return Object.values(response.data.links ?? {}) as Array<{
      is_folder: boolean;
      slug: string;
    }>;
  } catch (error) {
    console.error("Failed to fetch Storyblok links", error);
    return [];
  }
}
