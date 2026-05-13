import type { ImageLoaderProps } from "next/image";

import type { StoryblokAsset } from "@/types/storyblok";

type StoryblokImageFormat = "webp" | "avif" | "jpeg" | "png";

export type StoryblokImageOptions = {
  width?: number;
  height?: number;
  quality?: number;
  format?: StoryblokImageFormat;
  focus?: string;
  fitIn?: boolean;
};

const STORYBLOK_ASSET_HOST_PATTERN = /a\d?\.storyblok\.com|s3\.amazonaws\.com/;
const MAX_STORYBLOK_IMAGE_SIZE = 4000;

function clampDimension(value?: number) {
  if (!value) {
    return 0;
  }

  return Math.min(Math.max(Math.round(value), 0), MAX_STORYBLOK_IMAGE_SIZE);
}

function clampQuality(value?: number) {
  if (!value) {
    return 80;
  }

  return Math.min(Math.max(Math.round(value), 1), 100);
}

export function isStoryblokImageUrl(src?: string) {
  return Boolean(src && STORYBLOK_ASSET_HOST_PATTERN.test(src));
}

export function getStoryblokImageDimensions(asset?: StoryblokAsset) {
  const filename = asset?.filename;

  if (!filename) {
    return {};
  }

  const dimensions = filename.match(/\/(\d+)x(\d+)\//);

  return {
    height: dimensions?.[2] ? Number(dimensions[2]) : undefined,
    width: dimensions?.[1] ? Number(dimensions[1]) : undefined,
  };
}

export function storyblokImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  return getStoryblokImageUrl(src, {
    width,
    quality,
  });
}

export function getStoryblokImageUrl(
  src?: string,
  {
    width,
    height,
    quality = 80,
    format,
    focus,
    fitIn = true,
  }: StoryblokImageOptions = {},
) {
  if (!src || !isStoryblokImageUrl(src)) {
    return src || "";
  }

  const imageUrl = new URL(src);
  const resizeMode = fitIn ? "fit-in/" : "";
  const dimensions = `${clampDimension(width)}x${clampDimension(height)}`;
  const filters = [`quality(${clampQuality(quality)})`, "no_upscale()"];

  if (format) {
    filters.push(`format(${format})`);
  }

  if (focus) {
    filters.push(`focal(${focus})`);
  }

  imageUrl.pathname = `${imageUrl.pathname}/m/${resizeMode}${dimensions}/filters:${filters.join(
    ":",
  )}`;

  return imageUrl.toString();
}
