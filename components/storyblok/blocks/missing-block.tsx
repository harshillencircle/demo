import type { StoryblokBaseBlok } from "@/types/storyblok";

type MissingBlockProps = {
  blok: StoryblokBaseBlok<string>;
};

export function MissingBlock({ blok }: MissingBlockProps) {
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div className="border border-border bg-muted p-small text-small text-muted-foreground">
      Missing Storyblok component: {blok.component}
    </div>
  );
}
