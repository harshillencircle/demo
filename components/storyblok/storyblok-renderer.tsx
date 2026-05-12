import {
  StoryblokLiveEditing,
  StoryblokServerStory,
} from "@storyblok/react/rsc";

import type { StoryblokStory } from "@/types/storyblok";

type StoryblokRendererProps = {
  story: StoryblokStory;
};

export function StoryblokRenderer({ story }: StoryblokRendererProps) {
  return (
    <>
      <StoryblokServerStory story={story} />
      <StoryblokLiveEditing story={story} />
    </>
  );
}
