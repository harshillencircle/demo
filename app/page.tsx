import type { Metadata } from "next";
import { StoryblokRenderer } from "@/components/storyblok/storyblok-renderer";
import { getStoryblokStory } from "@/lib/storyblok/api";
import { buildStoryblokMetadata } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const story = await getStoryblokStory();

  return buildStoryblokMetadata(story ?? undefined);
}

export default async function Home() {
  const story = await getStoryblokStory();

  if (!story) {
    notFound();
  }

  return <StoryblokRenderer story={story} />;
}
