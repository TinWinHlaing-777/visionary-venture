/** Only an optional public origin is currently consumed. */
export function parseSiteUrl(value: string | undefined): URL | undefined {
  if (!value?.trim()) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path, query or credentials.",
    );
  }
  return url;
}

export const siteUrl = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
