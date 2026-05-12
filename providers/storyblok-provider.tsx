"use client";

import type { ReactNode } from "react";

import { getStoryblokApi } from "@/lib/storyblok/client";
import { useStoryblokBridgeLoader } from "@/lib/storyblok/bridge";

type StoryblokProviderProps = {
  children: ReactNode;
};

export function StoryblokProvider({ children }: StoryblokProviderProps) {
  getStoryblokApi();
  useStoryblokBridgeLoader();

  return children;
}
