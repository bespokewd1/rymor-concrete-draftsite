const previewOrigin = "https://id-preview--93f149a8-ea13-4752-87b6-ddd3b9796e58.lovable.app";

type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  shareImage: string;
  breadcrumbName?: string;
};

export function createPageHead({
  title,
  description,
  path,
  shareImage,
  breadcrumbName,
}: PageHeadOptions) {
  const absoluteShareImage = `${previewOrigin}${shareImage}`;
  const scripts = breadcrumbName
    ? [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: breadcrumbName, item: path },
            ],
          }),
        },
      ]
    : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { property: "og:image", content: absoluteShareImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteShareImage },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts,
  };
}
