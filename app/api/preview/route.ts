import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { getStoryblokStory } from "@/lib/storyblok/api";
import { normalizePreviewPath } from "@/lib/storyblok/preview";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug");
  const expectedSecret = process.env.STORYBLOK_PREVIEW_SECRET;

  if (!slug) {
    return new Response("Missing slug", { status: 400 });
  }

  if (expectedSecret && secret !== expectedSecret) {
    return new Response("Invalid token", { status: 401 });
  }

  const story = await getStoryblokStory(slug, { version: "draft" });

  if (!story) {
    return new Response("Invalid slug", { status: 401 });
  }

  const draft = await draftMode();
  draft.enable();

  redirect(normalizePreviewPath(slug));
}
