import { createFileRoute } from "@tanstack/react-router";

const paths = [
  "/",
  "/services",
  "/residential-concrete",
  "/commercial-concrete",
  "/projects",
  "/about",
  "/contact",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((path) => `  <url><loc>${origin}${path === "/" ? "/" : path}</loc></url>`)
          .join("\n")}\n</urlset>`;
        return new Response(body, {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
