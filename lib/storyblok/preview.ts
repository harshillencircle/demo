import { draftMode } from "next/headers";

export const STORYBLOK_HOME_SLUG = "home";

export function normalizePreviewPath(slug: string) {
  const cleanSlug = slug.replace(/^\/+/, "");

  if (!cleanSlug || cleanSlug === STORYBLOK_HOME_SLUG) {
    return "/";
  }

  return `/${cleanSlug}`;
}

export async function isStoryblokPreview() {
  const { isEnabled } = await draftMode();

  return isEnabled;
}
