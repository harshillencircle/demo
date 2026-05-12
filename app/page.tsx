import { FallbackHome } from "@/components/storyblok/fallback-home";
import { StoryblokRenderer } from "@/components/storyblok/storyblok-renderer";
import { getStoryblokStory } from "@/lib/storyblok/api";

export default async function Home() {
  const story = await getStoryblokStory();

  if (!story) {
    return <FallbackHome />;
  }

  return <StoryblokRenderer story={story} />;
}
