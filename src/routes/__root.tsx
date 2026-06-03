import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">404</p>
        <h1 className="font-display text-6xl text-foreground">Page not found</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-full border border-foreground px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-foreground hover:bg-foreground hover:text-ivory transition-all duration-500"
          >
            Return home <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl text-foreground">Something went wrong</h1>
        <p className="mt-4 text-muted-foreground">An unexpected error occurred. Please try again.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center gap-3 rounded-full bg-foreground text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.35em] transition-colors hover:bg-foreground/80"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center gap-3 rounded-full border border-foreground px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-foreground transition-colors hover:bg-card">
            Go home
          </a>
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
      { title: "R Studio — Architecture & Interior Design" },
      { name: "description", content: "R Studio is an architecture and interior design practice in Gjilan, Kosovo, led by Riola Musliu — minimal, warm, enduring spaces." },
      { name: "author", content: "Riola Musliu — R Studio" },
      { property: "og:title", content: "R Studio — Architecture & Interior Design" },
      { property: "og:description", content: "Minimal, warm and enduring spaces. Architecture, interior design and 3D visualization by Riola Musliu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap" },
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
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
