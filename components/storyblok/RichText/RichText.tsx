import Link from "next/link";
import type { ElementType, ReactNode } from "react";
import {
  StoryblokServerComponent,
  storyblokEditable,
} from "@storyblok/react/rsc";
import {
  MARK_ANCHOR,
  MARK_BOLD,
  MARK_CODE,
  MARK_ITALIC,
  MARK_LINK,
  NODE_CODEBLOCK,
  NODE_HEADING,
  NODE_HR,
  NODE_IMAGE,
  NODE_LI,
  NODE_OL,
  NODE_PARAGRAPH,
  NODE_QUOTE,
  NODE_TABLE,
  NODE_TABLE_CELL,
  NODE_TABLE_HEADER,
  NODE_TABLE_ROW,
  NODE_UL,
  render,
  type StoryblokRichtext,
} from "storyblok-rich-text-react-renderer";

import { StoryblokImage } from "@/components/storyblok/shared";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getExternalLinkProps, slugifyId } from "@/lib/a11y";
import { resolveStoryblokLink } from "@/lib/storyblok/links";
import type { StoryblokBlok } from "@/types/storyblok";

import type { RichTextProps } from "./RichText.types";

const headingVariants = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h4",
  6: "h4",
} as const;

function getTextContent(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }

  if (Array.isArray(children)) {
    return children.map(getTextContent).join(" ");
  }

  return "";
}

function RichTextContent({ content }: { content: unknown }) {
  return render(content as StoryblokRichtext, {
    defaultBlokResolver: (_component, props) => (
      <StoryblokServerComponent blok={props as StoryblokBlok} />
    ),
    markResolvers: {
      [MARK_ANCHOR]: (children, props) => (
        <span id={slugifyId(props.id)}>{children}</span>
      ),
      [MARK_BOLD]: (children) => <strong>{children}</strong>,
      [MARK_CODE]: (children) => (
        <code className="rounded bg-muted px-1.5 py-0.5 text-small text-foreground">
          {children}
        </code>
      ),
      [MARK_ITALIC]: (children) => <em>{children}</em>,
      [MARK_LINK]: (children, props) => {
        const href = resolveStoryblokLink({
          cached_url: props.href,
          linktype: props.linktype as never,
          url: props.href,
        });

        if (!href) {
          return <>{children}</>;
        }

        return (
          <Link
            className="font-medium text-primary underline underline-offset-4"
            href={href}
            {...getExternalLinkProps(href)}
          >
            {children}
          </Link>
        );
      },
    },
    nodeResolvers: {
      [NODE_CODEBLOCK]: (children, props) => (
        <pre className="overflow-x-auto rounded-lg border border-border bg-secondary p-card text-small">
          <code className={props.class}>{children}</code>
        </pre>
      ),
      [NODE_HEADING]: (children, props) => {
        const level = props.level || 2;
        const Tag = `h${level}` as ElementType;

        return (
          <Heading
            as={Tag}
            id={slugifyId(getTextContent(children))}
            variant={headingVariants[level]}
          >
            {children}
          </Heading>
        );
      },
      [NODE_HR]: () => <hr className="border-border" />,
      [NODE_IMAGE]: (_children, props) => (
        <span className="relative block aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted">
          <StoryblokImage
            asset={{
              alt: props.alt,
              filename: props.src,
              name: props.title,
            }}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 768px, 100vw"
          />
        </span>
      ),
      [NODE_LI]: (children) => <li className="pl-1">{children}</li>,
      [NODE_OL]: (children) => (
        <ol className="list-decimal space-y-small pl-card">{children}</ol>
      ),
      [NODE_PARAGRAPH]: (children) =>
        children ? (
          <p className="text-body leading-relaxed text-muted-foreground">
            {children}
          </p>
        ) : null,
      [NODE_QUOTE]: (children) => (
        <blockquote className="border-l-4 border-primary pl-card text-body-large text-foreground">
          {children}
        </blockquote>
      ),
      [NODE_TABLE]: (children) => (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-body">
            {children}
          </table>
        </div>
      ),
      [NODE_TABLE_CELL]: (children, props) => (
        <td
          className="border border-border p-small align-top"
          colSpan={props.colspan}
          rowSpan={props.rowspan}
        >
          {children}
        </td>
      ),
      [NODE_TABLE_HEADER]: (children, props) => (
        <th
          className="border border-border bg-secondary p-small align-top font-semibold"
          colSpan={props.colspan}
          rowSpan={props.rowspan}
        >
          {children}
        </th>
      ),
      [NODE_TABLE_ROW]: (children) => <tr>{children}</tr>,
      [NODE_UL]: (children) => (
        <ul className="list-disc space-y-small pl-card">{children}</ul>
      ),
    },
  });
}

export default function RichText({ blok }: RichTextProps) {
  if (!blok.content) {
    return null;
  }

  return (
    <Section {...storyblokEditable(blok)}>
      <Container className="max-w-content">
        <div className="space-y-card">
          <RichTextContent content={blok.content} />
        </div>
      </Container>
    </Section>
  );
}
