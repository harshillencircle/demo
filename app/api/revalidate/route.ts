import { revalidateStoryblokContent } from "@/lib/storyblok/cache";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug") || undefined;
  const expectedSecret = process.env.STORYBLOK_REVALIDATE_SECRET;

  if (expectedSecret && secret !== expectedSecret) {
    return Response.json({ message: "Invalid token" }, { status: 401 });
  }

  const path = revalidateStoryblokContent(slug);

  return Response.json({ revalidated: true, path });
}

export async function POST(request: Request) {
  const secret = request.headers.get("x-storyblok-signature");
  const expectedSecret = process.env.STORYBLOK_REVALIDATE_SECRET;

  if (expectedSecret && secret !== expectedSecret) {
    return Response.json({ message: "Invalid token" }, { status: 401 });
  }

  const payload = (await request.json().catch(() => ({}))) as {
    full_slug?: string;
    story?: {
      full_slug?: string;
      slug?: string;
    };
  };
  const path = revalidateStoryblokContent(
    payload.full_slug || payload.story?.full_slug || payload.story?.slug,
  );

  return Response.json({ revalidated: true, path });
}
