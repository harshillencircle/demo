import { revalidatePath, revalidateTag } from "next/cache";

import {
  STORYBLOK_HOME_SLUG,
  normalizePreviewPath,
} from "@/lib/storyblok/preview";

export const STORYBLOK_CACHE_TAG = "storyblok";
export const STORYBLOK_LINKS_CACHE_TAG = "storyblok:links";
export const STORYBLOK_REVALIDATE_SECONDS = Number(
  process.env.STORYBLOK_REVALIDATE_SECONDS ?? 60,
);

export function getStoryblokStoryCacheTag(slug: string) {
  return `storyblok:story:${slug}`;
}

export function getStoryblokPath(slug?: string) {
  return normalizePreviewPath(slug || STORYBLOK_HOME_SLUG);
}

export function revalidateStoryblokContent(slug?: string) {
  const normalizedSlug = slug || STORYBLOK_HOME_SLUG;
  const path = getStoryblokPath(normalizedSlug);

  revalidateTag(STORYBLOK_CACHE_TAG, "max");
  revalidateTag(STORYBLOK_LINKS_CACHE_TAG, "max");
  revalidateTag(getStoryblokStoryCacheTag(normalizedSlug), "max");
  revalidatePath(path);

  if (path !== "/") {
    revalidatePath("/[...slug]", "page");
  }

  return path;
}
