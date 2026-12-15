// Keep the pages.dev deployment out of search indexes so it never competes
// with the canonical production domain, dazzlit.com. Production hostnames
// pass through untouched and remain indexable.
export async function onRequest(context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> {
  const response = await context.next();
  const host = new URL(context.request.url).hostname;
  if (host === "dazzlit.pages.dev" || host.endsWith(".dazzlit.pages.dev")) {
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
}
