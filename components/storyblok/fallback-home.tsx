import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export function FallbackHome() {
  return (
    <Section>
      <Container className="flex min-h-screen flex-col items-center justify-center gap-section">
        <div className="space-y-card text-center">
          <Heading as="h1" variant="hero" className="text-primary">
            Tailwind v4 Theme
          </Heading>
          <p className="text-body-large text-muted">
            Add your Storyblok token to render CMS content from the `home`
            story.
          </p>
        </div>

        <div className="grid w-full max-w-content grid-cols-1 gap-grid md:grid-cols-2">
          <div className="space-y-small rounded-xl border border-border bg-secondary/50 p-card">
            <Heading as="h2" className="text-foreground">
              CMS Architecture
            </Heading>
            <p className="text-body text-muted">
              Storyblok blocks stay thin and compose reusable UI components.
            </p>
          </div>

          <div className="space-y-small rounded-xl border border-border bg-secondary/50 p-card">
            <Heading as="h3" className="text-foreground">
              Design Tokens
            </Heading>
            <p className="text-body text-muted">
              Layout, spacing, typography, and buttons remain reusable across
              projects.
            </p>
          </div>
        </div>

        <div className="flex gap-small">
          <Button size="lg">Primary Button</Button>
          <Button variant="secondary" size="lg">
            Secondary Button
          </Button>
        </div>
      </Container>
    </Section>
  );
}
