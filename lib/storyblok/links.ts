import type { StoryblokLink } from "@/types/storyblok";

export function resolveStoryblokLink(link?: StoryblokLink) {
  if (!link) {
    return undefined;
  }

  if (link.linktype === "url") {
    return link.url;
  }

  if (link.linktype === "email" && link.url) {
    return `mailto:${link.url}`;
  }

  if (link.cached_url) {
    return link.cached_url.startsWith("/")
      ? link.cached_url
      : `/${link.cached_url}`;
  }

  return link.url;
}
