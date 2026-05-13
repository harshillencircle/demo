export function slugifyId(value?: string) {
  return (
    value
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || undefined
  );
}

export function getExternalLinkProps(href?: string) {
  if (!href || href.startsWith("/") || href.startsWith("#")) {
    return {};
  }

  return {
    rel: "noopener noreferrer",
    target: "_blank",
  };
}

export function getAssetAlt(
  alt?: string,
  fallback?: string,
  decorative = false,
) {
  if (decorative) {
    return "";
  }

  return alt || fallback || "";
}
