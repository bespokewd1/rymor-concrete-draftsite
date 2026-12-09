import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { MobileContactBar, SiteFooter } from "@/components/site-footer";
import { business, serviceAreas } from "@/lib/site-data";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-background px-4 pb-20 pt-36">
      <div className="max-w-xl text-center">
        <p className="eyebrow text-orange">Error 404</p>
        <h1 className="mt-5 font-display text-6xl font-semibold tracking-tight text-ink sm:text-7xl">Page not found</h1>
        <p className="mt-5 text-base leading-7 text-concrete-dark">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="button-dark">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-background px-4 pb-20 pt-36">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">This page didn’t load</h1>
        <p className="mt-4 text-sm leading-6 text-concrete-dark">
          Something went wrong. You can try refreshing or head back home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="button-dark">Try again</button>
          <a href="/" className="button-outline-light !border-ink !text-ink">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rymor Concrete Co. | Edmonton Concrete Contractor" },
      { name: "description", content: "Residential and commercial concrete services in Edmonton and surrounding Alberta communities." },
      { name: "author", content: "Rymor Concrete Co." },
      { property: "og:title", content: "Rymor Concrete Co." },
      { property: "og:description", content: "Quality concrete work backed by over 20 years of industry experience." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Rymor Concrete Co." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          name: business.name,
          description: "Residential and commercial concrete contractor serving Edmonton and surrounding Alberta communities.",
          telephone: "+1-780-263-4949",
          email: business.email,
          foundingDate: "2024",
          sameAs: [business.facebook],
          areaServed: serviceAreas.map((area) => ({ "@type": "City", name: `${area}, Alberta` })),
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ScrollToTop() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTop />
      <SiteHeader />
      <main><Outlet /></main>
      <SiteFooter />
      <MobileContactBar />
    </QueryClientProvider>
  );
}
