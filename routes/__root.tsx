import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Starfield } from "../components/Starfield";
import { CommandSidebar } from "../components/CommandSidebar";
import { TopHud } from "../components/TopHud";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="holo-panel corner-brackets relative max-w-md p-8 text-center">
        <h1 className="font-display text-7xl font-bold text-accent text-glow">404</h1>
        <h2 className="mt-4 font-display text-lg uppercase tracking-[0.3em] text-foreground">
          Signal Lost
        </h2>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          The requested transmission could not be acquired on any ground station.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-command inline-flex">Return to Command</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="holo-panel corner-brackets relative max-w-md p-8 text-center">
        <h1 className="font-display text-lg uppercase tracking-[0.3em] text-destructive text-glow">
          MISSION FAULT
        </h1>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Console subsystem encountered an unrecoverable exception.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-command">
            Retry Uplink
          </button>
          <a href="/" className="btn-command" data-variant="gold">Return Home</a>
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
      { title: "NRSC Mission Control · Workflow Recovery" },
      { name: "description", content: "NRSC satellite workflow monitoring, recovery, and telemetry command center." },
      { name: "author", content: "NRSC" },
      { property: "og:title", content: "NRSC Workflow Recovery Command Center" },
      { property: "og:description", content: "Mission control interface for satellite workflow monitoring and recovery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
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
      <Starfield />
      <div className="flex min-h-screen w-full text-foreground">
        <CommandSidebar />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <TopHud />
          <main className="relative flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}
