"use client";

import { useEffect } from "react";
import { loadStoryblokBridge } from "@storyblok/react";

export function useStoryblokBridgeLoader() {
  useEffect(() => {
    if (!window.location.search.includes("_storyblok")) {
      return;
    }

    void loadStoryblokBridge();
  }, []);
}
