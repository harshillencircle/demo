import Image, { type ImageProps } from "next/image";

import { getStoryblokImageDimensions } from "@/lib/storyblok/image";
import { getAssetAlt } from "@/lib/a11y";
import type { StoryblokAsset } from "@/types/storyblok";

type StoryblokImageProps = Omit<ImageProps, "alt" | "src"> & {
  asset?: StoryblokAsset;
  alt?: string;
  decorative?: boolean;
};

export function StoryblokImage({
  asset,
  alt,
  decorative,
  sizes = "100vw",
  ...props
}: StoryblokImageProps) {
  if (!asset?.filename) {
    return null;
  }

  const dimensions = getStoryblokImageDimensions(asset);
  const resolvedDimensions = props.fill ? {} : dimensions;

  return (
    <Image
      alt={getAssetAlt(alt || asset.alt, asset.name, decorative)}
      sizes={sizes}
      src={asset.filename}
      {...resolvedDimensions}
      {...props}
    />
  );
}
