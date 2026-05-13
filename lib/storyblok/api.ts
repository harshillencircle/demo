import { draftMode } from "next/headers";
import type { ISbStoriesParams } from "@storyblok/react/rsc";
import type { ISbCustomFetch } from "storyblok-js-client";

import { getStoryblokApi, hasStoryblokToken } from "@/lib/storyblok/client";
import {
  STORYBLOK_CACHE_TAG,
  STORYBLOK_LINKS_CACHE_TAG,
  getStoryblokStoryCacheTag,
} from "@/lib/storyblok/cache";
import { STORYBLOK_HOME_SLUG } from "@/lib/storyblok/preview";
import type { StoryblokStory, StoryblokVersion } from "@/types/storyblok";

type StoryblokFetchOptions = ISbCustomFetch & {
  next?: {
    revalidate?: number;
    tags?: string[];
  };
};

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
  const fetchOptions: StoryblokFetchOptions =
    version === "published"
      ? {
          next: {
            revalidate: 3600,
            tags: [
              STORYBLOK_CACHE_TAG,
              getStoryblokStoryCacheTag(normalizedSlug),
            ],
          },
        }
      : {
          cache: "no-store",
        };

  try {
    const response = await storyblokApi.get(
      `cdn/stories/${normalizedSlug}`,
      {
        cv: version === "draft" ? Date.now() : undefined,
        resolve_links: "url",
        version,
        ...params,
      },
      fetchOptions,
    );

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
    const fetchOptions: StoryblokFetchOptions =
      version === "published"
        ? {
            next: {
              revalidate: 3600,
              tags: [STORYBLOK_CACHE_TAG, STORYBLOK_LINKS_CACHE_TAG],
            },
          }
        : {
            cache: "no-store",
          };
    const response = await storyblokApi.get(
      "cdn/links",
      { version },
      fetchOptions,
    );

    return Object.values(response.data.links ?? {}) as Array<{
      is_folder: boolean;
      slug: string;
    }>;
  } catch (error) {
    console.error("Failed to fetch Storyblok links", error);
    return [];
  }
}
