import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StoryblokRenderer } from "@/components/storyblok/storyblok-renderer";
import { getStoryblokLinks, getStoryblokStory } from "@/lib/storyblok/api";
import { buildStoryblokMetadata } from "@/lib/seo/metadata";

type StoryblokPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  const links = await getStoryblokLinks();

  return links
    .filter((link) => !link.is_folder && link.slug !== "home")
    .map((link) => ({
      slug: link.slug.split("/"),
    }));
}

export async function generateMetadata({
  params,
}: StoryblokPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryblokStory(slug);

  if (!story) {
    return {};
  }

  return buildStoryblokMetadata(story);
}

export default async function StoryblokPage({ params }: StoryblokPageProps) {
  const { slug } = await params;
  const story = await getStoryblokStory(slug);

  if (!story) {
    notFound();
  }

  return <StoryblokRenderer story={story} />;
}
