import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { getStoryblokImageUrl } from "@/lib/storyblok/image";
import { getStoryblokPath } from "@/lib/storyblok/cache";
import type { StoryblokAsset, StoryblokStory } from "@/types/storyblok";

type SeoFields = {
  canonical_url?: string;
  description?: string;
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

function getStorySeo(story?: StoryblokStory): SeoFields {
  return (story?.content ?? {}) as SeoFields;
}

function absoluteUrl(pathOrUrl?: string) {
  if (!pathOrUrl) {
    return siteConfig.url;
  }

  if (/^https?:\/\//.test(pathOrUrl)) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, siteConfig.url).toString();
}

export function buildStoryblokMetadata(story?: StoryblokStory): Metadata {
  const seo = getStorySeo(story);
  const path = getStoryblokPath(story?.full_slug || story?.slug);
  const title = seo.seo_title || seo.meta_title || seo.title || siteConfig.name;
  const description =
    seo.seo_description ||
    seo.meta_description ||
    seo.og_description ||
    seo.description ||
    siteConfig.description;
  const canonical = seo.canonical_url || absoluteUrl(path);
  const ogImage = seo.og_image?.filename
    ? getStoryblokImageUrl(seo.og_image.filename, {
        width: 1200,
        height: 630,
        quality: 85,
      })
    : undefined;

  return {
    alternates: {
      canonical,
    },
    description,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      description,
      images: ogImage
        ? [
            {
              alt: seo.og_image?.alt || title,
              height: 630,
              url: ogImage,
              width: 1200,
            },
          ]
        : undefined,
      siteName: siteConfig.name,
      title: seo.og_title || title,
      type: "website",
      url: canonical,
    },
    robots: seo.no_index
      ? {
          follow: false,
          index: false,
        }
      : undefined,
    title,
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      description,
      images: ogImage ? [ogImage] : undefined,
      title,
    },
  };
}
