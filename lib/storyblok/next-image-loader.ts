import type { ImageLoaderProps } from "next/image";

import { getStoryblokImageUrl } from "@/lib/storyblok/image";

export default function storyblokNextImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (src.startsWith("/")) {
    return src;
  }

  return getStoryblokImageUrl(src, {
    width,
    quality,
  });
}
